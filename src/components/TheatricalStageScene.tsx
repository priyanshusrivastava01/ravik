import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TheatricalStageSceneProps {
  progress: number;
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Hash & 2D Value Noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Computes organic jagged wave mask for a given transition t in [0, 1]
  float waveMask(vec2 uv, float t, float seedOffset) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Multi-scale organic watercolor / torn-paper edge
    float largeWave = fbm(vec2(p.x * 2.2 + seedOffset, uTime * 0.12 + seedOffset));
    float fineEdge = fbm(vec2(p.x * 16.0 + seedOffset * 3.1, p.y * 12.0 - uTime * 0.08));
    float microBleed = noise(p * 55.0 + seedOffset) * 0.035;

    float displacement = (largeWave - 0.5) * 0.34 + (fineEdge - 0.5) * 0.12 + microBleed;
    float threshold = mix(-0.22, 1.22, t);
    return smoothstep(threshold - 0.008, threshold + 0.008, uv.y + displacement);
  }

  // Adds tactile paper grain & soft watercolor blotches to a base colour
  vec3 paintTexture(vec3 baseCol, vec2 uv, float seed) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Soft organic blotches
    float blotch = fbm(p * 3.5 + seed);
    vec3 col = mix(baseCol * 0.90, baseCol * 1.06, smoothstep(0.35, 0.72, blotch));

    // Fine paper/canvas grain
    float grain = (hash(uv * uResolution.xy * 0.75) - 0.5) * 0.045;
    return clamp(col + grain, 0.0, 1.0);
  }

  void main() {
    vec2 uv = vUv;

    // 5 rich editorial colours
    vec3 c1 = paintTexture(vec3(0.561, 0.427, 0.184), uv, 1.0); // Muted Antique Gold (#8f6d2f)
    vec3 c2 = paintTexture(vec3(0.165, 0.200, 0.282), uv, 2.7); // Cinematic Slate Navy (#2a3348)
    vec3 c3 = paintTexture(vec3(0.329, 0.267, 0.212), uv, 4.3); // Warm Sepia Umber (#544436)
    vec3 c4 = paintTexture(vec3(0.412, 0.188, 0.180), uv, 6.1); // Muted Velvet Burgundy (#69302e)
    vec3 c5 = paintTexture(vec3(0.110, 0.106, 0.125), uv, 8.9); // Soft Obsidian Charcoal (#1c1b20)

    // 4 sequential organic wave wipes across uProgress [0, 1]
    float t1 = clamp(uProgress / 0.25, 0.0, 1.0);
    float t2 = clamp((uProgress - 0.25) / 0.25, 0.0, 1.0);
    float t3 = clamp((uProgress - 0.50) / 0.25, 0.0, 1.0);
    float t4 = clamp((uProgress - 0.75) / 0.25, 0.0, 1.0);

    vec3 col = c1;
    col = mix(c2, col, waveMask(uv, t1, 1.5));
    col = mix(c3, col, waveMask(uv, t2, 4.2));
    col = mix(c4, col, waveMask(uv, t3, 7.8));
    col = mix(c5, col, waveMask(uv, t4, 11.4));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function WavePlane({ progress }: { progress: number }) {
  const smoothed = useRef(0);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uResolution: {
            value: new THREE.Vector2(window.innerWidth, window.innerHeight),
          },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        depthWrite: false,
        depthTest: false,
      }),
    []
  );

  useEffect(() => {
    const onResize = () => {
      material.uniforms.uResolution.value.set(
        window.innerWidth,
        window.innerHeight
      );
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      material.dispose();
    };
  }, [material]);

  useFrame((state, delta) => {
    smoothed.current = THREE.MathUtils.lerp(
      smoothed.current,
      progress,
      Math.min(1, delta * 8)
    );
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uProgress.value = smoothed.current;
  });

  return (
    <mesh frustumCulled={false} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

export function TheatricalStageScene({
  progress,
  className = '',
}: TheatricalStageSceneProps) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        className="h-full w-full"
      >
        <WavePlane progress={progress} />
      </Canvas>
    </div>
  );
}
