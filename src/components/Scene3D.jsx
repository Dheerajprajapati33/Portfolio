import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';

function FloatingGeometry() {
  const groupRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = state.pointer.y * 0.25;
      groupRef.current.rotation.z = -state.pointer.x * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.35;
      ringRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
        {/* Inner glowing distorted core */}
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#FCE205"
            emissive="#FCE205"
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.8}
            distort={0.25}
            speed={2}
            wireframe
          />
        </mesh>

        {/* Outer orbital ring */}
        <mesh ref={ringRef} scale={2.1}>
          <torusGeometry args={[1, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#FCE205"
            emissive="#FCE205"
            emissiveIntensity={0.6}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      <Sparkles
        count={80}
        scale={8}
        size={2.2}
        speed={0.4}
        opacity={0.65}
        color="#FCE205"
      />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-80">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#FCE205" />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#38bdf8" />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
