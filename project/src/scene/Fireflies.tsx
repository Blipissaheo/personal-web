import { useLayoutEffect, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { PointerState } from '@/hooks/usePointerRef';
import { GARDEN_CENTER } from '@/scene/sceneKeyframes';
import { seeded } from '@/scene/seeded';
import type { SceneQuality } from '@/scene/SceneCanvas';

interface FirefliesProps {
  quality: SceneQuality;
  pointerRef: MutableRefObject<PointerState>;
  reducedMotion: boolean;
}

interface Firefly {
  home: THREE.Vector3;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  phase: number;
  speed: number;
}

const GLOW_COLORS = ['#ffe3a0', '#ffd27a', '#d7e6ff', '#f4f0c8'];
const ATTRACT_RADIUS = 9;
const ATTRACT_STRENGTH = 0.55;
const BURST_SPEED_MIN = 5;
const BURST_SPEED_RANGE = 6;
const BURST_DAMPING = 2.4;
const WANDER_SPEED = 0.35;
const FOLLOW_RATE = 1.4;

export function Fireflies({ quality, pointerRef, reducedMotion }: FirefliesProps) {
  const count = quality === 'high' ? 90 : 36;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const handledPresses = useRef(0);
  const attractor = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const rng = useMemo(() => seeded(577), []);

  const fireflies = useMemo<Firefly[]>(() => {
    const random = seeded(913);
    return Array.from({ length: count }, () => {
      const home = new THREE.Vector3(
        GARDEN_CENTER[0] + (random() - 0.5) * 26,
        GARDEN_CENTER[1] + 1.5 + random() * 7,
        GARDEN_CENTER[2] + (random() - 0.5) * 16 - 4,
      );
      return {
        home,
        pos: home.clone(),
        vel: new THREE.Vector3(),
        phase: random() * Math.PI * 2,
        speed: 0.6 + random() * 0.9,
      };
    });
  }, [count]);

  const geometry = useMemo(() => new THREE.SphereGeometry(0.22, 8, 6), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    [],
  );

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const color = new THREE.Color();
    for (let index = 0; index < count; index += 1) {
      color.set(GLOW_COLORS[index % GLOW_COLORS.length]);
      mesh.setColorAt(index, color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const motion = reducedMotion ? 0.3 : 1;
    const pointer = pointerRef.current;
    const hasPointer = pointer.clientX >= 0;

    attractor.set(
      GARDEN_CENTER[0] + pointer.x * 10,
      GARDEN_CENTER[1] + 3 + pointer.y * 4,
      GARDEN_CENTER[2] + 4,
    );

    const burst = pointer.pressCount !== handledPresses.current;
    handledPresses.current = pointer.pressCount;
    const damping = Math.exp(-dt * BURST_DAMPING);
    const follow = 1 - Math.exp(-dt * FOLLOW_RATE);

    fireflies.forEach((firefly, index) => {
      if (burst) {
        firefly.vel
          .subVectors(firefly.pos, attractor)
          .normalize()
          .multiplyScalar(BURST_SPEED_MIN + rng() * BURST_SPEED_RANGE);
        firefly.vel.y += 2;
      }

      firefly.pos.addScaledVector(firefly.vel, dt);
      firefly.vel.multiplyScalar(damping);

      const drift = firefly.phase;
      target.set(
        firefly.home.x + Math.sin(t * WANDER_SPEED * motion * firefly.speed + drift) * 1.6,
        firefly.home.y + Math.sin(t * 0.5 * motion * firefly.speed + drift * 1.7) * 1.0,
        firefly.home.z + Math.cos(t * 0.28 * motion * firefly.speed + drift * 0.6) * 1.6,
      );

      if (hasPointer) {
        const distance = target.distanceTo(attractor);
        const pull = ATTRACT_STRENGTH * Math.exp(-distance / ATTRACT_RADIUS);
        target.lerp(attractor, pull);
      }

      firefly.pos.lerp(target, follow);

      const flicker = 0.7 + 0.3 * Math.sin(t * firefly.speed * 4 + drift);
      dummy.position.copy(firefly.pos);
      dummy.scale.setScalar(flicker);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />;
}
