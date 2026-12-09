import { useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import type { PointerState } from '@/hooks/usePointerRef';
import { GARDEN_CENTER } from '@/scene/sceneKeyframes';
import { seeded } from '@/scene/seeded';
import { Fireflies } from '@/scene/Fireflies';
import type { SceneQuality } from '@/scene/SceneCanvas';

interface GardenProps {
  quality: SceneQuality;
  pointerRef: MutableRefObject<PointerState>;
  reducedMotion: boolean;
}

function createRoseGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 16;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const radius = 0.5 * Math.sin(Math.PI * (0.15 + 0.75 * t)) * (1 - 0.2 * t);
    points.push(new THREE.Vector2(Math.max(radius, 0.001), 0.45 * Math.pow(t, 1.2)));
  }
  return new THREE.LatheGeometry(points, 22);
}

function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(168, 199, 232, 0.6)');
    gradient.addColorStop(1, 'rgba(168, 199, 232, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

interface RoseProps {
  position: [number, number, number];
  scale: number;
  seed: number;
  geometry: THREE.LatheGeometry;
  petalMaterial: THREE.Material;
  stemMaterial: THREE.Material;
  leafMaterial: THREE.Material;
  pointerRef: MutableRefObject<PointerState>;
  reducedMotion: boolean;
}

function Rose({ position, scale, seed, geometry, petalMaterial, stemMaterial, leafMaterial, pointerRef, reducedMotion }: RoseProps) {
  const groupRef = useRef<THREE.Group>(null);
  const stemGeometry = useMemo(() => new THREE.CylinderGeometry(0.035, 0.05, 1.4, 6), []);
  const leafGeometry = useMemo(() => new THREE.SphereGeometry(0.5, 12, 6), []);

  useEffect(() => () => {
    stemGeometry.dispose();
    leafGeometry.dispose();
  }, [stemGeometry, leafGeometry]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    const pointer = pointerRef.current;
    const breeze = reducedMotion ? 0 : Math.sin(t * 0.9 + seed) * 0.035;
    group.rotation.z = breeze - pointer.x * 0.12;
    group.rotation.x = pointer.y * 0.1;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh geometry={stemGeometry} material={stemMaterial} position={[0, -0.7, 0]} />
      {[0, 1, 2].map((layer) => (
        <mesh
          key={layer}
          geometry={geometry}
          material={petalMaterial}
          position={[0, 0.7 + layer * 0.1, 0]}
          rotation={[0, layer * 0.9 + seed, 0]}
          scale={1 - layer * 0.22}
        />
      ))}
      <mesh geometry={leafGeometry} material={leafMaterial} position={[0.45, -0.9, 0]} scale={[1.1, 0.12, 0.45]} rotation={[0, 0, -0.5]} />
      <mesh geometry={leafGeometry} material={leafMaterial} position={[-0.45, -1.1, 0.1]} scale={[1.1, 0.12, 0.45]} rotation={[0, 0.6, 0.5]} />
    </group>
  );
}

function StaticInstances({
  matrices,
  geometry,
  material,
}: {
  matrices: THREE.Matrix4[];
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  return <instancedMesh ref={meshRef} args={[geometry, material, matrices.length]} frustumCulled={false} />;
}

function FallingPetals({ count, material }: { count: number; material: THREE.Material }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.SphereGeometry(0.1, 6, 4), []);
  const seeds = useMemo(() => {
    const random = seeded(88);
    return Array.from({ length: count }, () => ({
      x: (random() - 0.5) * 18,
      z: (random() - 0.5) * 18,
      speed: 0.25 + random() * 0.35,
      offset: random() * 10,
      spin: random() * Math.PI,
    }));
  }, [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    seeds.forEach((seed, index) => {
      const fall = (seed.offset + t * seed.speed) % 10;
      dummy.position.set(
        GARDEN_CENTER[0] + seed.x + Math.sin(t * 0.6 + seed.offset) * 0.8,
        GARDEN_CENTER[1] + 6 - fall,
        GARDEN_CENTER[2] + seed.z,
      );
      dummy.rotation.set(t * 0.8 + seed.spin, t * 0.5, 0);
      dummy.scale.set(1.4, 0.35, 1.8);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />;
}

export function Garden({ quality, pointerRef, reducedMotion }: GardenProps) {
  const roseCount = quality === 'high' ? 7 : 4;
  const flowerCount = quality === 'high' ? 36 : 16;
  const petalCount = quality === 'high' ? 40 : 16;

  const roseGeometry = useMemo(createRoseGeometry, []);
  const glowTexture = useMemo(createGlowTexture, []);

  const petalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#3f72c0',
        emissive: '#16305e',
        emissiveIntensity: 0.5,
        roughness: 0.45,
        side: THREE.DoubleSide,
      }),
    [],
  );
  const stemMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#244a3c', roughness: 0.8 }), []);
  const leafMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2f5c45', roughness: 0.7 }), []);
  const flowerMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#6e98d8', emissive: '#1d3a6a', emissiveIntensity: 0.4, roughness: 0.5 }),
    [],
  );
  const petalDriftMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#8fb3e6',
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        fog: false,
      }),
    [],
  );
  const groundMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0a1620', roughness: 1 }), []);
  const poolMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: glowTexture,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    [glowTexture],
  );

  useEffect(() => {
    return () => {
      roseGeometry.dispose();
      glowTexture.dispose();
      petalMaterial.dispose();
      stemMaterial.dispose();
      leafMaterial.dispose();
      flowerMaterial.dispose();
      petalDriftMaterial.dispose();
      groundMaterial.dispose();
      poolMaterial.dispose();
    };
  }, [roseGeometry, glowTexture, petalMaterial, stemMaterial, leafMaterial, flowerMaterial, petalDriftMaterial, groundMaterial, poolMaterial]);

  const roses = useMemo(
    () =>
      Array.from({ length: roseCount }, (_, index) => {
        const random = seeded(101 + index * 13);
        const angle = (index / roseCount) * Math.PI * 1.6 - 0.8 + (random() - 0.5) * 0.3;
        const radius = 4 + random() * 5;
        return {
          position: [
            GARDEN_CENTER[0] + Math.sin(angle) * radius,
            GARDEN_CENTER[1] + 0.2,
            GARDEN_CENTER[2] - Math.cos(angle) * radius * 0.6,
          ] as [number, number, number],
          scale: 2.1 + random() * 0.6,
          seed: index * 1.7,
        };
      }),
    [roseCount],
  );

  const flowerMatrices = useMemo(() => {
    const random = seeded(211);
    return Array.from({ length: flowerCount }, () => {
      const matrix = new THREE.Matrix4();
      const scale = 0.25 + random() * 0.2;
      matrix.compose(
        new THREE.Vector3(
          GARDEN_CENTER[0] + (random() - 0.5) * 22,
          GARDEN_CENTER[1] + 0.25 + random() * 0.3,
          GARDEN_CENTER[2] - random() * 16,
        ),
        new THREE.Quaternion(),
        new THREE.Vector3(scale, scale, scale),
      );
      return matrix;
    });
  }, [flowerCount]);

  const leafMatrices = useMemo(() => {
    const random = seeded(307);
    return Array.from({ length: flowerCount }, () => {
      const matrix = new THREE.Matrix4();
      matrix.compose(
        new THREE.Vector3(
          GARDEN_CENTER[0] + (random() - 0.5) * 24,
          GARDEN_CENTER[1] + 0.05,
          GARDEN_CENTER[2] - random() * 18,
        ),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, random() * Math.PI, 0)),
        new THREE.Vector3(0.6, 0.08, 0.35),
      );
      return matrix;
    });
  }, [flowerCount]);

  const flowerGeometry = useMemo(() => new THREE.OctahedronGeometry(0.6, 0), []);
  const leafInstanceGeometry = useMemo(() => new THREE.SphereGeometry(1, 8, 5), []);
  const leafInstanceMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7faf72', roughness: 0.6 }), []);

  useEffect(() => {
    return () => {
      flowerGeometry.dispose();
      leafInstanceGeometry.dispose();
      leafInstanceMaterial.dispose();
    };
  }, [flowerGeometry, leafInstanceGeometry, leafInstanceMaterial]);

  return (
    <group>
      <mesh position={[GARDEN_CENTER[0], GARDEN_CENTER[1] - 0.05, GARDEN_CENTER[2]]} rotation={[-Math.PI / 2, 0, 0]} material={groundMaterial}>
        <circleGeometry args={[40, 64]} />
      </mesh>
      <mesh position={[GARDEN_CENTER[0], GARDEN_CENTER[1] + 0.02, GARDEN_CENTER[2]]} rotation={[-Math.PI / 2, 0, 0]} material={poolMaterial}>
        <circleGeometry args={[9, 48]} />
      </mesh>
      <pointLight position={[GARDEN_CENTER[0], GARDEN_CENTER[1] + 10, GARDEN_CENTER[2] + 4]} intensity={180} distance={70} color="#b9c7e8" />
      {roses.map((rose, index) => (
        <Rose
          key={index}
          position={rose.position}
          scale={rose.scale}
          seed={rose.seed}
          geometry={roseGeometry}
          petalMaterial={petalMaterial}
          stemMaterial={stemMaterial}
          leafMaterial={leafMaterial}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />
      ))}
      <StaticInstances matrices={flowerMatrices} geometry={flowerGeometry} material={flowerMaterial} />
      <StaticInstances matrices={leafMatrices} geometry={leafInstanceGeometry} material={leafInstanceMaterial} />
      <FallingPetals count={petalCount} material={petalDriftMaterial} />
      <Fireflies quality={quality} pointerRef={pointerRef} reducedMotion={reducedMotion} />
      <Sparkles
        count={quality === 'high' ? 70 : 28}
        scale={[30, 14, 30]}
        position={[GARDEN_CENTER[0], GARDEN_CENTER[1] + 6, GARDEN_CENTER[2]]}
        size={3}
        speed={0.3}
        color="#c9c4f0"
        opacity={0.7}
      />
    </group>
  );
}
