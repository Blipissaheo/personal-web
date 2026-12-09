import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import type { PointerState } from '@/hooks/usePointerRef';
import { SEABED_Y } from '@/scene/sceneKeyframes';
import { seeded } from '@/scene/seeded';
import type { SceneQuality } from '@/scene/SceneCanvas';

interface DeepSeaProps {
  quality: SceneQuality;
  pointerRef: MutableRefObject<PointerState>;
  reducedMotion: boolean;
}

function createRayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, 'rgba(168, 199, 232, 0.9)');
    gradient.addColorStop(1, 'rgba(168, 199, 232, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function LightRays({ count }: { count: number }) {
  const texture = useMemo(createRayTexture, []);
  const rays = useMemo(() => {
    const random = seeded(42);
    return Array.from({ length: count }, () => ({
      x: (random() - 0.5) * 50,
      z: -15 - random() * 30,
      scale: 0.8 + random() * 1.2,
      rotation: (random() - 0.5) * 0.25,
    }));
  }, [count]);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -6, 0]}>
      {rays.map((ray, index) => (
        <mesh
          key={index}
          position={[ray.x, 0, ray.z]}
          rotation={[0, 0, ray.rotation]}
          scale={[ray.scale, 1, 1]}
        >
          <planeGeometry args={[4, 52]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0.1}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            fog={false}
          />
        </mesh>
      ))}
    </group>
  );
}

interface BubbleSeed {
  x: number;
  z: number;
  speed: number;
  offset: number;
  scale: number;
}

function Bubbles({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo<BubbleSeed[]>(() => {
    const random = seeded(7);
    return Array.from({ length: count }, () => ({
      x: (random() - 0.5) * 36,
      z: -6 - random() * 36,
      speed: 0.6 + random() * 1.2,
      offset: random() * 40,
      scale: 0.5 + random() * 0.9,
    }));
  }, [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    seeds.forEach((seed, index) => {
      const rise = (seed.offset + t * seed.speed) % 38;
      dummy.position.set(
        seed.x + Math.sin(t * 0.7 + seed.offset) * 0.4,
        SEABED_Y + 2 + rise,
        seed.z,
      );
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.12, 8, 6]} />
      <meshBasicMaterial color="#e8e7f2" transparent opacity={0.35} depthWrite={false} fog={false} />
    </instancedMesh>
  );
}

function Kelp({
  x,
  z,
  height,
  phase,
  geometry,
  material,
  pointerRef,
  reducedMotion,
}: {
  x: number;
  z: number;
  height: number;
  phase: number;
  geometry: THREE.TubeGeometry;
  material: THREE.Material;
  pointerRef: MutableRefObject<PointerState>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const sway = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.7 + phase) * 0.08;
    group.rotation.z = sway + pointerRef.current.x * 0.04;
    group.rotation.x = pointerRef.current.y * 0.02;
  });

  return (
    <group ref={groupRef} position={[x, SEABED_Y, z]} scale={[1, height / 14, 1]}>
      <mesh geometry={geometry} material={material} />
    </group>
  );
}

function Jellyfish({
  x,
  y,
  z,
  phase,
  bell,
  tentacle,
  material,
  reducedMotion,
}: {
  x: number;
  y: number;
  z: number;
  phase: number;
  bell: THREE.BufferGeometry;
  tentacle: THREE.BufferGeometry;
  material: THREE.Material;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    const bob = reducedMotion ? 0 : Math.sin(t * 0.5 + phase);
    group.position.y = y + bob * 1.2;
    group.position.x = x + (reducedMotion ? 0 : Math.sin(t * 0.25 + phase) * 1.5);
    group.scale.y = 1 + Math.sin(t * 1.6 + phase) * 0.06;
  });

  return (
    <group ref={groupRef} position={[x, y, z]}>
      <mesh geometry={bell} material={material} />
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const angle = (index / 6) * Math.PI * 2;
        return (
          <mesh
            key={index}
            geometry={tentacle}
            material={material}
            position={[Math.cos(angle) * 0.5, -1.6, Math.sin(angle) * 0.5]}
          />
        );
      })}
    </group>
  );
}

export function DeepSea({ quality, pointerRef, reducedMotion }: DeepSeaProps) {
  const kelpCount = quality === 'high' ? 14 : 7;
  const jellyCount = quality === 'high' ? 3 : 2;

  const kelpGeometries = useMemo(() => {
    const random = seeded(19);
    return Array.from({ length: kelpCount }, () => {
      const points = Array.from({ length: 7 }, (_, index) => {
        const y = (index / 6) * 14;
        return new THREE.Vector3(Math.sin(index * 0.9 + random()) * 0.7, y, 0);
      });
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.1, 6, false);
    });
  }, [kelpCount]);

  const kelpSeeds = useMemo(() => {
    const random = seeded(23);
    return kelpGeometries.map((_, index) => ({
      x: (random() - 0.5) * 40,
      z: -12 - random() * 28,
      height: 12 + random() * 9,
      phase: index * 1.3,
    }));
  }, [kelpGeometries]);

  const kelpMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1f4f4a',
        emissive: '#0d2a2a',
        roughness: 0.7,
      }),
    [],
  );

  const jellyBell = useMemo(
    () => new THREE.SphereGeometry(1.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    [],
  );
  const jellyTentacle = useMemo(() => new THREE.CylinderGeometry(0.03, 0.01, 3, 4), []);
  const jellyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#a8c7e8',
        emissive: '#a8c7e8',
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    [],
  );

  const seabedMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0b1c2e', roughness: 1 }), []);

  useEffect(() => {
    return () => {
      kelpGeometries.forEach((geometry) => geometry.dispose());
      kelpMaterial.dispose();
      jellyBell.dispose();
      jellyTentacle.dispose();
      jellyMaterial.dispose();
      seabedMaterial.dispose();
    };
  }, [kelpGeometries, kelpMaterial, jellyBell, jellyTentacle, jellyMaterial, seabedMaterial]);

  return (
    <group>
      <mesh position={[0, SEABED_Y, -40]} rotation={[-Math.PI / 2, 0, 0]} material={seabedMaterial}>
        <planeGeometry args={[400, 400, 1, 1]} />
      </mesh>
      <LightRays count={quality === 'high' ? 9 : 5} />
      <Bubbles count={quality === 'high' ? 70 : 30} />
      {kelpSeeds.map((seed, index) => (
        <Kelp
          key={index}
          x={seed.x}
          z={seed.z}
          height={seed.height}
          phase={seed.phase}
          geometry={kelpGeometries[index]}
          material={kelpMaterial}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />
      ))}
      {Array.from({ length: jellyCount }, (_, index) => (
        <Jellyfish
          key={index}
          x={-10 + index * 10}
          y={-24 + index * 4}
          z={-22 - index * 6}
          phase={index * 2.1}
          bell={jellyBell}
          tentacle={jellyTentacle}
          material={jellyMaterial}
          reducedMotion={reducedMotion}
        />
      ))}
      <Sparkles
        count={quality === 'high' ? 140 : 50}
        scale={[70, 36, 50]}
        position={[0, -22, -25]}
        size={2.2}
        speed={0.2}
        color="#a8c7e8"
        opacity={0.6}
      />
    </group>
  );
}
