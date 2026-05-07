'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';

const SCREEN_EMISSIVE = '#4ADE80';

function TypewriterScene({ isTransmitting }: { isTransmitting: boolean }) {
  const { scene, animations } = useGLTF('/steampunk_typewriter.glb');
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, gl } = useThree();
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  
  // Drag state
  const isDragging  = useRef(false);
  const prevPointer = useRef({ x: 0, y: 0 });
  const velocity    = useRef({ x: 0, y: 0 });
  const baseRot     = useRef({ x: 0, y: 0 });

  // Particle system state
  const [particlesActive, setParticlesActive] = useState(false);
  
  // 30 particles
  const particleMeshes = useRef<(THREE.Mesh | null)[]>([]);
  const particleData = useRef(Array.from({ length: 30 }).map(() => ({
    velocity: new THREE.Vector3(),
    life: 0,
    maxLife: 60
  })));

  useEffect(() => {
    if (animations?.length) {
      const mixer = new THREE.AnimationMixer(scene);
      mixerRef.current = mixer;
      animations.forEach((clip) => mixer.clipAction(clip).play());
    }

    const canvas = gl.domElement;

    const onDown = (e: PointerEvent) => {
      isDragging.current  = true;
      prevPointer.current = { x: e.clientX, y: e.clientY };
      velocity.current    = { x: 0, y: 0 };
      canvas.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging.current || !groupRef.current) return;
      const dx = e.clientX - prevPointer.current.x;
      const dy = e.clientY - prevPointer.current.y;
      prevPointer.current = { x: e.clientX, y: e.clientY };

      velocity.current.x = dx * 0.012;
      velocity.current.y = dy * 0.008;

      baseRot.current.y += velocity.current.x;
      baseRot.current.x += velocity.current.y;
      
      baseRot.current.x = Math.max(-0.5, Math.min(0.5, baseRot.current.x));

      groupRef.current.rotation.y = baseRot.current.y;
      groupRef.current.rotation.x = baseRot.current.x;
    };

    const onDragUp = () => { isDragging.current = false; };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup',   onDragUp);
    canvas.addEventListener('pointerleave', onDragUp);

    return () => {
      mixerRef.current?.stopAllAction();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup',   onDragUp);
      canvas.removeEventListener('pointerleave', onDragUp);
    };
  }, [scene, animations, gl]);

  // Particle Trigger
  useEffect(() => {
    if (isTransmitting) {
      setParticlesActive(true);
      
      particleData.current.forEach((p, i) => {
        p.life = p.maxLife + Math.random() * 20;
        p.velocity.set(
          Math.random() * 0.15 + 0.05,
          Math.random() * 0.1 - 0.02,
          Math.random() * 0.1
        );
        
        const mesh = particleMeshes.current[i];
        if (mesh) {
          // Spawn slightly above the typewriter center
          mesh.position.set(0, 0.5, 0); 
          mesh.visible = true;
          (mesh.material as THREE.MeshBasicMaterial).opacity = 1;
        }
      });
    }
  }, [isTransmitting]);

  useFrame((state, delta) => {
    mixerRef.current?.update(delta);
    if (!groupRef.current) return;
    
    if (!isDragging.current) {
      velocity.current.x *= 0.94;
      velocity.current.y *= 0.94;
      baseRot.current.y += velocity.current.x;
      baseRot.current.x += velocity.current.y;
      baseRot.current.x = Math.max(-0.5, Math.min(0.5, baseRot.current.x));

      groupRef.current.rotation.y = baseRot.current.y;
      groupRef.current.rotation.x = baseRot.current.x + 0.04 * (pointer.y * -0.12 - baseRot.current.x);
    }

    // Update Particles
    if (particlesActive) {
      let activeCount = 0;
      particleData.current.forEach((p, i) => {
        if (p.life > 0) {
          p.life--;
          activeCount++;
          const mesh = particleMeshes.current[i];
          if (mesh) {
            mesh.position.add(p.velocity);
            p.velocity.y -= 0.002; // Gravity arc
            const mat = mesh.material as THREE.MeshBasicMaterial;
            mat.opacity = Math.max(0, p.life / p.maxLife);
          }
        } else {
          const mesh = particleMeshes.current[i];
          if (mesh) mesh.visible = false;
        }
      });
      if (activeCount === 0) {
        setParticlesActive(false);
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={[1.2, 1.2, 1.2]}>
      <primitive object={scene} />

      {/* Particles */}
      <group>
        {Array.from({ length: 30 }).map((_, i) => (
          <mesh 
            key={`p-${i}`} 
            ref={(el) => { particleMeshes.current[i] = el; }}
            visible={false}
          >
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial color={SCREEN_EMISSIVE} transparent opacity={0} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function RetroComputer3D({ isTransmitting }: { isTransmitting?: boolean }) {
  return (
    <div className="relative w-full h-[400px] lg:h-[500px]" style={{ cursor: 'grab' }}>
      <Canvas
        camera={{ position: [0, 0.5, 5.5], fov: 45 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
        shadows
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[-3, 5, 3]} intensity={1.5} color="#FFF5E4" castShadow />
        <directionalLight position={[3, 2, -2]} intensity={0.5} color="#C4B2D4" />
        <pointLight       position={[0, 1, 2]}  intensity={0.6} color={SCREEN_EMISSIVE} />
        <Environment preset="city" />
        <TypewriterScene isTransmitting={!!isTransmitting} />
      </Canvas>

      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[0.6rem] tracking-widest uppercase text-muted pointer-events-none select-none opacity-60">
        drag to rotate ✦
      </p>
    </div>
  );
}

useGLTF.preload('/steampunk_typewriter.glb');
