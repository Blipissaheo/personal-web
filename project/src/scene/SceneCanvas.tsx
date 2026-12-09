import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { MutableRefObject } from 'react';
import type { Theme } from '@/context/ThemeContext';
import type { PointerState } from '@/hooks/usePointerRef';
import { MoonSky } from '@/scene/MoonSky';
import { Ocean } from '@/scene/Ocean';
import { DeepSea } from '@/scene/DeepSea';
import { Garden } from '@/scene/Garden';
import { MOON_POSITION, createSceneSample, sampleScene, type SceneSample } from '@/scene/sceneKeyframes';

export type SceneQuality = 'high' | 'low';

interface SceneCanvasProps {
  progressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<PointerState>;
  theme: Theme;
  quality: SceneQuality;
  reducedMotion: boolean;
}

function World({ progressRef, pointerRef, theme, quality, reducedMotion }: SceneCanvasProps) {
  const { scene, camera } = useThree();
  const sample = useMemo<SceneSample>(createSceneSample, []);
  const fog = useMemo(() => new THREE.Fog('#0b1020', 60, 240), []);
  const background = useMemo(() => new THREE.Color('#0b1020'), []);
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    scene.fog = fog;
    scene.background = background;
    return () => {
      scene.fog = null;
      scene.background = null;
    };
  }, [scene, fog, background]);

  useFrame((_, delta) => {
    sampleScene(progressRef.current, theme, sample);
    const pointer = pointerRef.current;
    const parallax = reducedMotion ? 0 : 1;
    const follow = 1 - Math.exp(-delta * 2.2);

    cameraTarget.set(pointer.x * 2.2 * parallax, sample.camY + pointer.y * 1.1 * parallax, 0);
    camera.position.lerp(cameraTarget, follow);
    lookTarget.set(-pointer.x * 1.5 * parallax, sample.lookY, -60);
    camera.lookAt(lookTarget);

    fog.color.copy(sample.fogColor);
    fog.near = sample.fogNear;
    fog.far = sample.fogFar;
    background.copy(sample.fogColor);

    if (lightRef.current) {
      lightRef.current.intensity = sample.light * 1.6;
      lightRef.current.color.copy(sample.lightColor);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = 0.25 + sample.light * 0.3;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.4} color="#b8c6e6" />
      <hemisphereLight args={['#a8c7e8', '#06141f', 0.35]} />
      <directionalLight
        ref={lightRef}
        position={MOON_POSITION}
        intensity={1.6}
        color="#e8e7f2"
      />
      <MoonSky quality={quality} />
      <Ocean quality={quality} reducedMotion={reducedMotion} />
      <DeepSea quality={quality} pointerRef={pointerRef} reducedMotion={reducedMotion} />
      <Garden quality={quality} pointerRef={pointerRef} reducedMotion={reducedMotion} />
    </>
  );
}

export function SceneCanvas(props: SceneCanvasProps) {
  const dpr: [number, number] = props.quality === 'high' ? [1, 1.6] : [1, 1];
  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 50, near: 0.1, far: 600, position: [0, 9, 0] }}
      gl={{ antialias: props.quality === 'high', powerPreference: 'high-performance' }}
    >
      <World {...props} />
    </Canvas>
  );
}
