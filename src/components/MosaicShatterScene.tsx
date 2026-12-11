import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, Sparkles, Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import {
  generateIrregularMosaic,
  type MosaicFragment,
} from '../utils/mosaicGenerator';

interface MosaicShatterSceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Builds a PlaneGeometry whose UVs map exactly to [u0, v0] -> [u1, v1]
 * of the source photograph.
 */
function createFragmentGeometry(
  frag: MosaicFragment,
  planeWidth: number,
  planeHeight: number
) {
  const w = frag.w * planeWidth;
  const h = frag.h * planeHeight;
  const geo = new THREE.PlaneGeometry(w, h, 1, 1);
  const uv = geo.attributes.uv;
  // PlaneGeometry default UVs: (0,1), (1,1), (0,0), (1,0)
  uv.setXY(0, frag.u0, frag.v1);
  uv.setXY(1, frag.u1, frag.v1);
  uv.setXY(2, frag.u0, frag.v0);
  uv.setXY(3, frag.u1, frag.v0);
  uv.needsUpdate = true;
  return geo;
}

interface ParticleData {
  positions: Float32Array;
  basePositions: Float32Array;
  velocities: Float32Array;
  textTargets: Float32Array;
  isResidual: Uint8Array;
  uvs: Float32Array;
  sizes: Float32Array;
  seeds: Float32Array;
  count: number;
}

/**
 * Samples 3D target coordinates for "RAVI KISHAN" from an offscreen 2D canvas
 * so the photograph's particles physically converge into the letterforms.
 */
function sampleTextTargets(
  text: string,
  count: number,
  targetWorldWidth: number
): Float32Array {
  const targets = new Float32Array(count * 3);
  const canvas = document.createElement('canvas');
  const cw = 1024;
  const ch = 256;
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return targets;

  ctx.clearRect(0, 0, cw, ch);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 108px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cw / 2, ch / 2);

  const imgData = ctx.getImageData(0, 0, cw, ch).data;
  const validPixels: [number, number][] = [];
  // Step by 2px for fast, even sampling
  for (let y = 0; y < ch; y += 2) {
    for (let x = 0; x < cw; x += 2) {
      const alpha = imgData[(y * cw + x) * 4 + 3];
      if (alpha > 128) {
        validPixels.push([x, y]);
      }
    }
  }

  let s = 4242;
  const rng = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  if (validPixels.length === 0) return targets;

  const worldHeight = targetWorldWidth * (ch / cw);

  for (let i = 0; i < count; i++) {
    const [px, py] = validPixels[Math.floor(rng() * validPixels.length)];
    const nx = px / cw - 0.5;
    const ny = 0.5 - py / ch;
    targets[i * 3] = nx * targetWorldWidth;
    targets[i * 3 + 1] = ny * worldHeight;
    targets[i * 3 + 2] = (rng() - 0.5) * 0.08;
  }

  return targets;
}

function createParticleData(
  fragments: MosaicFragment[],
  planeWidth: number,
  planeHeight: number,
  textWorldWidth: number,
  particlesPerFragment = 26
): ParticleData {
  const count = fragments.length * particlesPerFragment;
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const textTargets = sampleTextTargets('RAVI KISHAN', count, textWorldWidth);
  const isResidual = new Uint8Array(count);
  const uvs = new Float32Array(count * 2);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);

  let s = 9001;
  const rng = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  let idx = 0;
  for (let f = 0; f < fragments.length; f++) {
    const frag = fragments[f];
    for (let p = 0; p < particlesPerFragment; p++) {
      // Bias particles toward the edges of each fragment so edges appear to crack
      const onEdge = rng() > 0.35;
      let lx = rng() - 0.5;
      let ly = rng() - 0.5;
      if (onEdge) {
        if (rng() > 0.5) {
          lx = rng() > 0.5 ? 0.48 - rng() * 0.12 : -0.48 + rng() * 0.12;
        } else {
          ly = rng() > 0.5 ? 0.48 - rng() * 0.12 : -0.48 + rng() * 0.12;
        }
      }

      const wx = (frag.cx + lx * frag.w) * planeWidth;
      const wy = (frag.cy + ly * frag.h) * planeHeight;
      const wz = (rng() - 0.5) * 0.04;

      basePositions[idx * 3] = wx;
      basePositions[idx * 3 + 1] = wy;
      basePositions[idx * 3 + 2] = wz;

      positions[idx * 3] = wx;
      positions[idx * 3 + 1] = wy;
      positions[idx * 3 + 2] = wz;

      // Some particles drift up, others drift down, with distinct Z-depths & speeds
      const upDown = (f + p) % 2 === 0 ? 1 : -1;
      const depthDir = (f + p) % 3 === 0 ? 1 : -1;
      velocities[idx * 3] = frag.dirX * (0.6 + rng() * 0.8) + (rng() - 0.5) * 0.5;
      velocities[idx * 3 + 1] =
        upDown * (0.5 + rng() * 1.1) + frag.dirY * 0.35;
      velocities[idx * 3 + 2] =
        frag.dirZ * 0.75 + depthDir * (0.6 + rng() * 1.6);

      // Sample exact UV from the photograph
      uvs[idx * 2] = frag.u0 + (lx + 0.5) * frag.w;
      uvs[idx * 2 + 1] = frag.v0 + (ly + 0.5) * frag.h;

      sizes[idx] = 0.6 + rng() * 1.8;
      seeds[idx] = rng();
      // Keep ~15% of particles as residual floating dust around the final typography
      isResidual[idx] = rng() < 0.15 ? 1 : 0;
      idx++;
    }
  }

  return {
    positions,
    basePositions,
    velocities,
    textTargets,
    isResidual,
    uvs,
    sizes,
    seeds,
    count,
  };
}

function MosaicRig({ scrollProgress }: MosaicShatterSceneProps) {
  const texture = useTexture('/images/portrait.webp');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;

  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const materialRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const smoothedProgress = useRef(0);

  // Preserve original photograph aspect ratio
  const aspect = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined;
    if (img && img.width && img.height) {
      return img.width / img.height;
    }
    return 1;
  }, [texture]);

  // Full-screen cover sizing at 0% scroll (with extra margin for diagonal tilt)
  const { planeWidth, planeHeight } = useMemo(() => {
    const coverMargin = 1.18;
    const targetW = viewport.width * coverMargin;
    const targetH = viewport.height * coverMargin;
    let w = targetW;
    let h = w / aspect;
    if (h < targetH) {
      h = targetH;
      w = h * aspect;
    }
    return { planeWidth: w, planeHeight: h };
  }, [viewport.width, viewport.height, aspect]);

  const fragments = useMemo(() => generateIrregularMosaic(44, 1337), []);

  const geometries = useMemo(
    () =>
      fragments.map((frag) =>
        createFragmentGeometry(frag, planeWidth, planeHeight)
      ),
    [fragments, planeWidth, planeHeight]
  );

  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
    };
  }, [geometries]);

  const textWorldWidth = viewport.width * 0.94;

  // Secondary Particle System
  const particleData = useMemo(
    () =>
      createParticleData(
        fragments,
        planeWidth,
        planeHeight,
        textWorldWidth,
        26
      ),
    [fragments, planeWidth, planeHeight, textWorldWidth]
  );

  const particleMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute vec2 aUv;
        attribute float aSize;
        attribute float aSeed;
        uniform float uTime;
        uniform float uProgress;
        uniform float uPixelRatio;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;
        varying float vChampagneMix;

        void main() {
          vUv = aUv;
          vSeed = aSeed;

          // Particles emerge at 0.42, stay visible through convergence, and gently soften as solid text appears
          float emerge = smoothstep(0.40, 0.56, uProgress);
          float converge = smoothstep(0.65, 0.88, uProgress);
          vChampagneMix = converge * 0.85;
          vAlpha = emerge * (1.0 - smoothstep(0.88, 0.98, uProgress) * 0.55);

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float distScale = 18.0 / max(1.0, -mvPosition.z);
          gl_PointSize = aSize * uPixelRatio * distScale * (0.45 + 0.55 * emerge);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;
        varying float vChampagneMix;

        void main() {
          if (vAlpha <= 0.01) discard;

          // Soft irregular dust-like particle shape (no harsh square, no cartoon glow)
          vec2 c = gl_PointCoord - vec2(0.5);
          float dist = length(c);
          if (dist > 0.5) discard;

          float softEdge = smoothstep(0.5, 0.12, dist);
          vec4 texColor = texture2D(uTexture, vUv);
          vec3 champagne = vec3(0.839, 0.765, 0.647);
          vec3 finalColor = mix(texColor.rgb, champagne, vChampagneMix);

          gl_FragColor = vec4(finalColor, vAlpha * softEdge * 0.88);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
  }, [texture]);

  useEffect(() => {
    return () => {
      particleMaterial.dispose();
    };
  }, [particleMaterial]);

  const pointsRef = useRef<THREE.Points>(null);
  const textMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const textGroupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);

  // Procedural champagne-gold & silver-chrome metallic gradient map
  const metallicGradientMap = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 128);
      grad.addColorStop(0.0, '#e5d4b3'); // soft champagne
      grad.addColorStop(0.28, '#f5f2eb'); // silver-chrome highlight
      grad.addColorStop(0.52, '#c8a96e'); // rich champagne gold
      grad.addColorStop(0.76, '#eae6df'); // silver-chrome reflection
      grad.addColorStop(1.0, '#d4b47c'); // warm champagne
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      metallicGradientMap.dispose();
    };
  }, [metallicGradientMap]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Smoothly damp scroll progress for cinematic feel
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      scrollProgress.current,
      Math.min(1, delta * 8)
    );
    const p = smoothedProgress.current;

    // 1. Floating Diagonal Photograph (0 - 15% and base rig)
    // ~10 degrees diagonal rotation + subtle 3D perspective tilt
    if (groupRef.current) {
      const floatY = Math.sin(t * 1.1) * 0.06 * (1 - smoothstep(0.35, 0.75, p));
      const baseTiltZ = THREE.MathUtils.degToRad(-10);
      const baseTiltX = THREE.MathUtils.degToRad(4);
      const baseTiltY = THREE.MathUtils.degToRad(-6);

      // Shift down at 0% scroll so the face is clearly framed, easing toward center as it shatters
      const faceShiftY = -planeHeight * 0.14 * (1 - smoothstep(0.15, 0.6, p));
      groupRef.current.position.y = faceShiftY + floatY;
      groupRef.current.rotation.z = baseTiltZ + Math.sin(t * 0.6) * 0.008;
      groupRef.current.rotation.x = baseTiltX + Math.cos(t * 0.5) * 0.01;
      groupRef.current.rotation.y = baseTiltY + Math.sin(t * 0.4) * 0.012;

      // Pull back as fragments separate so everything stays visible on screen
      const pullBack = smoothstep(0.15, 0.75, p);
      groupRef.current.position.z = -pullBack * 2.2;
    }

    // Stage curves:
    // Stage 2 (12-25%): Mosaic divisions become visible (micro-gap & depth offset)
    const divisionFactor = smoothstep(0.12, 0.25, p);
    // Stage 3 (25-48%): Fragments separate in opposite directions
    const separateFactor = smoothstep(0.24, 0.50, p);
    // Stage 4 (45-65%): Fragments crack/shrink & release particles
    const crackFactor = smoothstep(0.45, 0.66, p);
    // Stage 5 (60-72%): Remaining fragments disperse & fade out
    const disperseFactor = smoothstep(0.60, 0.74, p);
    // Stage 6 (65-90%): Particles converge into RAVI KISHAN
    const convergeFactor = smoothstep(0.65, 0.88, p);
    // Stage 7 (84-96%): Solid 3D typography emerges from converged particles
    const textReveal = smoothstep(0.84, 0.96, p);

    for (let i = 0; i < fragments.length; i++) {
      const mesh = meshRefs.current[i];
      const mat = materialRefs.current[i];
      if (!mesh || !mat) continue;

      const frag = fragments[i];

      // Staggered organic progress per fragment
      const localSep = clamp01(
        (separateFactor - frag.delay * 0.45) * frag.speed
      );
      const easedSep = localSep * localSep * (3 - 2 * localSep);

      // Subtle micro-separation during Stage 2 so irregular divisions are visible
      const microGap = divisionFactor * 0.035;
      const baseX = frag.cx * planeWidth;
      const baseY = frag.cy * planeHeight;

      const offsetX =
        frag.cx * microGap +
        frag.dirX * easedSep * 0.65 +
        frag.dirX * disperseFactor * 0.35;
      const offsetY =
        frag.cy * microGap +
        frag.dirY * easedSep * 0.55 +
        frag.dirY * disperseFactor * 0.35;
      const offsetZ =
        ((i % 5) - 2) * 0.02 * divisionFactor +
        frag.dirZ * easedSep * 1.65 +
        frag.dirZ * disperseFactor * 1.25;

      mesh.position.set(baseX + offsetX, baseY + offsetY, offsetZ);

      // Subtle 3D rotations around X, Y, Z
      mesh.rotation.set(
        frag.rotX * easedSep * 1.2,
        frag.rotY * easedSep * 1.2,
        frag.rotZ * easedSep * 1.1
      );

      // Slight shrink as edges crack into particles
      const scale = Math.max(0.001, 1 - crackFactor * 0.38 - disperseFactor * 0.45);
      mesh.scale.setScalar(scale);

      // Fade out in Stage 5
      mat.opacity = Math.max(0, 1 - disperseFactor);
      mesh.visible = mat.opacity > 0.01;
    }

    // Update particle positions & shader uniforms
    if (pointsRef.current) {
      particleMaterial.uniforms.uTime.value = t;
      particleMaterial.uniforms.uProgress.value = p;

      const posAttr = pointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const { basePositions, velocities, textTargets, isResidual, seeds, count } =
        particleData;

      const particleDrift = smoothstep(0.42, 0.72, p);

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const seed = seeds[i];
        const drift = particleDrift * (0.7 + seed * 0.8);

        // Gentle organic swirl + directional drift
        const swirlX = Math.sin(t * 0.8 + seed * 12.0) * 0.1 * particleDrift;
        const swirlY = Math.cos(t * 0.7 + seed * 9.0) * 0.08 * particleDrift;

        const scatteredX =
          basePositions[i3] + velocities[i3] * drift * 0.85 + swirlX;
        const scatteredY =
          basePositions[i3 + 1] + velocities[i3 + 1] * drift * 0.85 + swirlY;
        const scatteredZ =
          basePositions[i3 + 2] + velocities[i3 + 2] * drift * 1.2;

        if (isResidual[i] === 1) {
          // Residual particles continue floating gently around & behind the typography
          posArr[i3] = scatteredX;
          posArr[i3 + 1] = scatteredY;
          posArr[i3 + 2] = scatteredZ - convergeFactor * 0.6;
        } else {
          // Converge particles smoothly into RAVI KISHAN letterforms
          const localConv = clamp01((convergeFactor - seed * 0.15) / 0.85);
          const easedConv = localConv * localConv * (3 - 2 * localConv);

          posArr[i3] = THREE.MathUtils.lerp(
            scatteredX,
            textTargets[i3],
            easedConv
          );
          posArr[i3 + 1] = THREE.MathUtils.lerp(
            scatteredY,
            textTargets[i3 + 1],
            easedConv
          );
          posArr[i3 + 2] = THREE.MathUtils.lerp(
            scatteredZ,
            textTargets[i3 + 2],
            easedConv
          );
        }
      }
      posAttr.needsUpdate = true;
    }

    // Update final 3D typography reveal & horizontal light sweep
    if (textMatRef.current && textGroupRef.current) {
      textMatRef.current.opacity = textReveal;
      textGroupRef.current.visible = textReveal > 0.01;
      textGroupRef.current.position.z = THREE.MathUtils.lerp(
        -0.35,
        0,
        textReveal
      );

      if (sweepLightRef.current) {
        // Gentle periodic horizontal light sweep across the name
        const sweepX = Math.sin(t * 0.75) * (textWorldWidth * 0.65);
        sweepLightRef.current.position.set(sweepX, 0.35, 1.4);
        sweepLightRef.current.intensity = textReveal * 3.2;
      }
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {fragments.map((frag, idx) => (
          <mesh
            key={frag.id}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            geometry={geometries[idx]}
            position={[frag.cx * planeWidth, frag.cy * planeHeight, 0]}
            castShadow
            receiveShadow
          >
            <meshBasicMaterial
              ref={(el) => {
                materialRefs.current[idx] = el;
              }}
              map={texture}
              toneMapped={false}
              side={THREE.DoubleSide}
              transparent
            />
          </mesh>
        ))}

        <points ref={pointsRef} material={particleMaterial}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particleData.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-aUv"
              args={[particleData.uvs, 2]}
            />
            <bufferAttribute
              attach="attributes-aSize"
              args={[particleData.sizes, 1]}
            />
            <bufferAttribute
              attach="attributes-aSeed"
              args={[particleData.seeds, 1]}
            />
          </bufferGeometry>
        </points>
      </group>

      {/* Final Straight Horizontal Champagne-Gold & Silver-Chrome Typography */}
      <group ref={textGroupRef} visible={false}>
        <pointLight
          ref={sweepLightRef}
          color="#fff4dc"
          intensity={0}
          distance={6}
          decay={2}
        />

        {/* Soft restrained halo behind letters */}
        <Text
          position={[0, 0, -0.04]}
          fontSize={textWorldWidth * 0.11}
          letterSpacing={0.1}
          whiteSpace="nowrap"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          fillOpacity={0}
          outlineWidth={0.022}
          outlineColor="#e6d2b5"
          outlineOpacity={0.18}
        >
          RAVI KISHAN
        </Text>

        {/* Main polished metallic champagne-gold & silver-chrome letters */}
        <Text
          fontSize={textWorldWidth * 0.11}
          letterSpacing={0.1}
          whiteSpace="nowrap"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
        >
          RAVI KISHAN
          <meshPhysicalMaterial
            ref={textMatRef}
            map={metallicGradientMap}
            color="#ffffff"
            metalness={0.94}
            roughness={0.15}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            envMapIntensity={1.85}
            transparent
            opacity={0}
          />
        </Text>

        {/* Subtle sparkling glints along the letters */}
        <Sparkles
          count={24}
          scale={[textWorldWidth * 0.9, textWorldWidth * 0.16, 0.3]}
          size={1.6}
          speed={0.35}
          opacity={0.55}
          color="#f5e6c8"
        />
      </group>
    </>
  );
}

export function MosaicShatterScene({
  scrollProgress,
}: MosaicShatterSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <color attach="background" args={['#070602']} />
      <fog attach="fog" args={['#070602', 6, 14]} />

      <ambientLight intensity={1.1} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={1.5}
        color="#ffe89e"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#ffb833" />
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#fff1b8"
            scale={[12, 2.5, 1]}
            position={[0, 4, 4]}
          />
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#ffcf40"
            scale={[14, 2, 1]}
            position={[0, -3, 3]}
          />
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#7a4400"
            scale={[8, 8, 1]}
            position={[-6, 0, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#9e5a00"
            scale={[8, 8, 1]}
            position={[6, 0, 2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      <MosaicRig scrollProgress={scrollProgress} />

      <ContactShadows
        position={[0, -2.25, 0]}
        opacity={0.45}
        scale={8}
        blur={2.8}
        far={4}
      />
    </Canvas>
  );
}
