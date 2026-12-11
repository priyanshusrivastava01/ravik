import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  Float,
  Sparkles,
  ContactShadows,
  Environment,
} from '@react-three/drei';
import type { Mesh } from 'three';

export type ShapeType = 'torusKnot' | 'icosahedron' | 'octahedron' | 'torus';

interface SceneProps {
  shape: ShapeType;
  color: string;
  wireframe: boolean;
  autoRotate: boolean;
}

function InteractiveMesh({ shape, color, wireframe, autoRotate }: SceneProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current && autoRotate) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} castShadow receiveShadow>
        {shape === 'torusKnot' && <torusKnotGeometry args={[1, 0.32, 160, 32]} />}
        {shape === 'icosahedron' && <icosahedronGeometry args={[1.35, 1]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[1.4, 0]} />}
        {shape === 'torus' && <torusGeometry args={[1.1, 0.42, 32, 100]} />}
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.75}
          wireframe={wireframe}
        />
      </mesh>
    </Float>
  );
}

export function Scene3D(props: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 5], fov: 45 }}
      dpr={[1, 2]}
      className="h-full w-full"
    >
      <color attach="background" args={['#09090b']} />
      <fog attach="fog" args={['#09090b', 8, 20]} />

      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#818cf8" />

      <Environment preset="city" />

      <InteractiveMesh {...props} />

      <Sparkles
        count={60}
        scale={7}
        size={2}
        speed={0.4}
        opacity={0.5}
        color={props.color}
      />

      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.5}
        scale={10}
        blur={2.5}
        far={4}
      />

      <OrbitControls
        enablePan={false}
        minDistance={2.5}
        maxDistance={10}
        autoRotate={false}
      />
    </Canvas>
  );
}
