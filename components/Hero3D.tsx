"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

function ArmillarySphere() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      // Slow auto-rotation only
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x += 0.002;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* Central Sphere */}
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial 
          color="#7A1A3E" // --deep
          metalness={1}
          roughness={0.05}
        />
      </mesh>

      {/* Orbiting Rings */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 16, 100]} />
        <meshStandardMaterial color="#C9A96E" metalness={1} roughness={0.1} />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[1.9, 0.02, 16, 100]} />
        <meshStandardMaterial color="#C9A96E" metalness={1} roughness={0.1} />
      </mesh>

      <mesh rotation={[0, -Math.PI / 3, -Math.PI / 4]}>
        <torusGeometry args={[2.0, 0.02, 16, 100]} />
        <meshStandardMaterial color="#C9A96E" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas 
      camera={{ position: [0, 0, 6], fov: 45 }} 
      gl={{ alpha: true, antialias: true }}
      className="w-full h-full pointer-events-none"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} />
      <Environment preset="city" />
      <ArmillarySphere />
    </Canvas>
  );
}
