'use client';

import { useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// ─── Particle System (unchanged, performant typed arrays) ────────────────────

const PARTICLE_COUNT = 200;
const MIST_COUNT = 6;
const LIFETIME = 90;
const FADE_START = 60;
const MIST_LIFETIME = 150;

function createParticleSystem() {
  return {
    positions:  new Float32Array(PARTICLE_COUNT * 3),
    velocities: new Float32Array(PARTICLE_COUNT * 3),
    ages:       new Int32Array(PARTICLE_COUNT).fill(LIFETIME),
    active:     false,
  };
}

function createMistSystem() {
  return {
    positions:  new Float32Array(MIST_COUNT * 3),
    velocities: new Float32Array(MIST_COUNT * 3),
    ages:       new Int32Array(MIST_COUNT).fill(MIST_LIFETIME),
    active:     false,
  };
}

type ParticleSystem = ReturnType<typeof createParticleSystem>;
type MistSystem = ReturnType<typeof createMistSystem>;

function spawnParticles(ps: ParticleSystem, sx: number, sy: number, sz: number) {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3;
    ps.positions[i3]     = sx + (Math.random() - 0.5) * 0.03;
    ps.positions[i3 + 1] = sy;
    ps.positions[i3 + 2] = sz + (Math.random() - 0.5) * 0.03;
    // Narrow upward + slightly forward cone
    ps.velocities[i3]     = (Math.random() - 0.5) * 0.04;  // slight X spread
    ps.velocities[i3 + 1] = Math.random() * 0.08 + 0.04;   // upward
    ps.velocities[i3 + 2] = Math.random() * 0.03;           // slight forward
    ps.ages[i] = 0;
  }
  ps.active = true;
}

function spawnMist(ms: MistSystem, sx: number, sy: number, sz: number) {
  for (let i = 0; i < MIST_COUNT; i++) {
    const i3 = i * 3;
    ms.positions[i3]     = sx + (Math.random() - 0.5) * 0.2;
    ms.positions[i3 + 1] = sy + Math.random() * 0.1;
    ms.positions[i3 + 2] = sz + (Math.random() - 0.5) * 0.2;
    ms.velocities[i3]     = (Math.random() - 0.5) * 0.003;
    ms.velocities[i3 + 1] = 0.005 + Math.random() * 0.005;
    ms.velocities[i3 + 2] = (Math.random() - 0.5) * 0.003;
    ms.ages[i] = 0;
  }
  ms.active = true;
}

// ─── Particle Meshes ─────────────────────────────────────────────────────────

function ParticleMeshes({ ps, ms }: { ps: ParticleSystem; ms: MistSystem }) {
  const pRefs = useRef<(THREE.Mesh | null)[]>([]);
  const mRefs = useRef<(THREE.Mesh | null)[]>([]);

  const particleGeo = useMemo(() => new THREE.SphereGeometry(0.015, 4, 4), []);
  const mistGeo     = useMemo(() => new THREE.SphereGeometry(0.07, 6, 6),  []);
  const blush    = useMemo(() => new THREE.Color('#EDCDD6'), []);
  const rose     = useMemo(() => new THREE.Color('#C4546E'), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    if (ps.active) {
      let allDead = true;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3  = i * 3;
        const age = ps.ages[i];
        const mesh = pRefs.current[i];
        if (!mesh) continue;
        if (age >= LIFETIME) { mesh.visible = false; continue; }
        allDead = false;

        ps.velocities[i3 + 1] -= 0.003;
        ps.velocities[i3]     += (Math.random() - 0.5) * 0.001;
        ps.velocities[i3 + 2] += (Math.random() - 0.5) * 0.001;
        ps.positions[i3]      += ps.velocities[i3];
        ps.positions[i3 + 1]  += ps.velocities[i3 + 1];
        ps.positions[i3 + 2]  += ps.velocities[i3 + 2];

        mesh.position.set(ps.positions[i3], ps.positions[i3 + 1], ps.positions[i3 + 2]);
        mesh.visible = true;

        const opacity = age < FADE_START ? 1 : 1 - (age - FADE_START) / (LIFETIME - FADE_START);
        tmpColor.lerpColors(blush, rose, age / LIFETIME);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.color.copy(tmpColor);
        mat.opacity     = opacity;
        mat.transparent = opacity < 1;
        ps.ages[i]++;
      }
      if (allDead) ps.active = false;
    } else {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const m = pRefs.current[i]; if (m) m.visible = false;
      }
    }

    if (ms.active) {
      let allDead = true;
      for (let i = 0; i < MIST_COUNT; i++) {
        const i3  = i * 3;
        const age = ms.ages[i];
        const mesh = mRefs.current[i];
        if (!mesh) continue;
        if (age >= MIST_LIFETIME) { mesh.visible = false; continue; }
        allDead = false;

        ms.positions[i3]     += ms.velocities[i3];
        ms.positions[i3 + 1] += ms.velocities[i3 + 1];
        ms.positions[i3 + 2] += ms.velocities[i3 + 2];
        mesh.position.set(ms.positions[i3], ms.positions[i3 + 1], ms.positions[i3 + 2]);
        mesh.visible = true;

        const mat   = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = Math.max(0, 0.15 * (1 - age / MIST_LIFETIME));
        mat.transparent = true;
        ms.ages[i]++;
      }
      if (allDead) ms.active = false;
    } else {
      for (let i = 0; i < MIST_COUNT; i++) {
        const m = mRefs.current[i]; if (m) m.visible = false;
      }
    }
  });

  return (
    <group>
      {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
        <mesh key={`p${i}`} ref={el => { pRefs.current[i] = el; }} geometry={particleGeo} visible={false}>
          <meshStandardMaterial color="#EDCDD6" transparent />
        </mesh>
      ))}
      {Array.from({ length: MIST_COUNT }, (_, i) => (
        <mesh key={`m${i}`} ref={el => { mRefs.current[i] = el; }} geometry={mistGeo} visible={false}>
          <meshStandardMaterial color="#EDCDD6" transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

// ─── GLB Bottle ──────────────────────────────────────────────────────────────

function GLBBottle({ onSpray }: { onSpray: (pos: THREE.Vector3) => void }) {
  const { scene } = useGLTF('/fancy-perfume-bottle.glb');
  const groupRef  = useRef<THREE.Group>(null);
  const { pointer, gl } = useThree();
  const nozzleLocal = useRef(new THREE.Vector3(0, 2, 0));

  // Drag state
  const isDragging   = useRef(false);
  const prevPointer  = useRef({ x: 0, y: 0 });
  const velocity     = useRef({ x: 0, y: 0 });

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      mesh.castShadow    = true;
      mesh.receiveShadow = true;

      const name = mesh.name.toLowerCase();
      const mat  = mesh.material as THREE.MeshStandardMaterial;
      if (!mat) return;

      const isMetal =
        name.includes('cap') ||
        name.includes('gold') ||
        name.includes('metal') ||
        name.includes('stopper') ||
        name.includes('collar') ||
        name.includes('crown') ||
        (mat.metalness !== undefined && mat.metalness > 0.5);

      if (isMetal) {
        mat.metalness       = 1.0;
        mat.roughness       = 0.08;
        mat.envMapIntensity = 3.5;
        mat.color.set('#C9A96E');
        mat.needsUpdate     = true;
        return;
      }

      mesh.material = new THREE.MeshPhysicalMaterial({
        color:               new THREE.Color('#6B0E1E'),
        transmission:        0,
        roughness:           0.03,
        thickness:           3.0,
        ior:                 1.55,
        reflectivity:        1.0,
        metalness:           0.0,
        transparent:         false,
        opacity:             1.0,
        envMapIntensity:     3.0,
        attenuationColor:    new THREE.Color('#C4546E'),
        attenuationDistance: 0.15,
        specularIntensity:   1.0,
        specularColor:       new THREE.Color('#ffffff'),
      });
    });

    // Compute bounding box to find nozzle (top-center) in scene local space
    const box = new THREE.Box3().setFromObject(scene);
    nozzleLocal.current.set(
      (box.min.x + box.max.x) * 0.5,
      box.max.y,
      (box.min.z + box.max.z) * 0.5,
    );
  }, [scene]);

  // Drag handlers on canvas
  useEffect(() => {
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
      groupRef.current.rotation.y += dx * 0.012;
      groupRef.current.rotation.x += dy * 0.008;
    };

    const onUp = () => { isDragging.current = false; };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup',   onUp);
    canvas.addEventListener('pointerleave', onUp);
    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup',   onUp);
      canvas.removeEventListener('pointerleave', onUp);
    };
  }, [gl]);

  useFrame(() => {
    if (!groupRef.current) return;
    if (isDragging.current) return;

    velocity.current.x *= 0.94;
    velocity.current.y *= 0.94;
    groupRef.current.rotation.y += velocity.current.x;
    groupRef.current.rotation.x += velocity.current.y;

    if (Math.abs(velocity.current.x) < 0.0005) groupRef.current.rotation.y += 0.004;
    if (Math.abs(velocity.current.y) < 0.0005) {
      groupRef.current.rotation.x +=
        0.02 * (pointer.y * -0.1 - groupRef.current.rotation.x);
    }
  });

  const handlePointerDown = useCallback((e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!groupRef.current) return;
    // Transform local nozzle position → world space
    const worldNozzle = nozzleLocal.current.clone();
    groupRef.current.localToWorld(worldNozzle);
    onSpray(worldNozzle);
  }, [onSpray]);

  return (
    <group
      ref={groupRef}
      position={[0, -0.4, 0]}
      scale={[1.1, 1.1, 1.1]}
      onPointerDown={handlePointerDown}
    >
      <primitive object={scene} />
    </group>
  );
}

// ─── Full Scene ───────────────────────────────────────────────────────────────

function Scene({
  ps, ms, onFirstSpray,
}: { ps: ParticleSystem; ms: MistSystem; onFirstSpray: () => void }) {
  const handleSpray = useCallback((nozzlePos: THREE.Vector3) => {
    spawnParticles(ps, nozzlePos.x, nozzlePos.y, nozzlePos.z);
    spawnMist(ms, nozzlePos.x, nozzlePos.y + 0.05, nozzlePos.z);
    onFirstSpray();
  }, [ps, ms, onFirstSpray]);

  return (
    <>
      {/* Key light — warm top-left */}
      <directionalLight position={[-3, 6, 3]}  intensity={2.5} color="#FFF5E4" castShadow />
      {/* Fill light — cool right side */}
      <directionalLight position={[4, 2, -2]}  intensity={0.8} color="#C4B2D4" />
      {/* Rim light — strong rose from behind, makes glass edges glow red */}
      <directionalLight position={[0, -1, -5]} intensity={2.5} color="#C4546E" />
      {/* Warm gold underfill */}
      <pointLight position={[0, -2, 1]}        intensity={1.2} color="#C9A96E" />
      {/* Top accent */}
      <pointLight position={[0, 5, 1]}         intensity={0.8} color="#FFFFFF" />
      {/* Side fill — shows liquid depth and richness */}
      <pointLight position={[3, 1, 2]}         intensity={0.6} color="#FF5070" />

      {/* Neutral ambient so the dark bg doesn't crush shadows entirely */}
      <ambientLight intensity={0.15} />

      {/* HDRI environment for reflections */}
      <Environment preset="night" />

      {/* Soft shadow puddle under bottle */}
      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.5}
        scale={4}
        blur={2.5}
        far={3}
        color="#7A1A3E"
      />

      <GLBBottle onSpray={handleSpray} />
      <ParticleMeshes ps={ps} ms={ms} />
    </>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────

export default function PerfumeBottle3D() {
  const [hinted, setHinted] = useState(false);
  const ps = useMemo(() => createParticleSystem(), []);
  const ms = useMemo(() => createMistSystem(),     []);
  const handleFirstSpray = useCallback(() => setHinted(true), []);

  return (
    <div className="relative w-full h-full flex flex-col items-center">
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 40 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        className="w-full h-full"
        style={{ cursor: 'grab' }}
        shadows
      >
        <Scene ps={ps} ms={ms} onFirstSpray={handleFirstSpray} />
      </Canvas>

      <p
        className="absolute bottom-4 font-mono text-[0.6rem] tracking-widest uppercase text-muted transition-opacity duration-700 pointer-events-none select-none"
        style={{ opacity: hinted ? 0 : 0.65 }}
      >
        click to spray · drag to rotate ✦
      </p>
    </div>
  );
}

useGLTF.preload('/fancy-perfume-bottle.glb');
