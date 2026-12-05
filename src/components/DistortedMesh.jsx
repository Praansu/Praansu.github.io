import React, { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function DistortedMesh() {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        shadows
        className="w-full h-screen"
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#c9a227" />
        <pointLight position={[-10, -10, 10]} intensity={0.3} color="#141412" />
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
          <mesh ref={meshRef} scale={2.2}>
            <icosahedronGeometry args={[1.2, 0]} />
            <MeshDistortMaterial
              color="#141412"
              emissive="#c9a227"
              emissiveIntensity={0.15}
              metalness={0.85}
              roughness={0.08}
              distort={0.35}
              speed={1.6}
            />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
}