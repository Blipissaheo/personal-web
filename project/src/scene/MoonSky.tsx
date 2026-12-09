import { useMemo } from 'react';
import * as THREE from 'three';
import { Cloud, Stars } from '@react-three/drei';
import { MOON_POSITION } from '@/scene/sceneKeyframes';
import type { SceneQuality } from '@/scene/SceneCanvas';

function createCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createMoonSurface(): THREE.CanvasTexture {
  return createCanvasTexture(1024, 512, (ctx) => {
    ctx.fillStyle = '#d9d8e6';
    ctx.fillRect(0, 0, 1024, 512);
    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 260; i += 1) {
      const x = random() * 1024;
      const y = random() * 512;
      const r = 4 + random() * 36;
      const shade = 150 + Math.floor(random() * 50);
      ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade + 16}, ${0.12 + random() * 0.18})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function createHaloTexture(): THREE.CanvasTexture {
  return createCanvasTexture(256, 256, (ctx) => {
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(232, 231, 242, 0.55)');
    gradient.addColorStop(0.25, 'rgba(168, 199, 232, 0.2)');
    gradient.addColorStop(1, 'rgba(168, 199, 232, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  });
}

export function MoonSky({ quality }: { quality: SceneQuality }) {
  const surface = useMemo(createMoonSurface, []);
  const halo = useMemo(createHaloTexture, []);

  return (
    <group>
      <mesh position={MOON_POSITION}>
        <sphereGeometry args={[9, 64, 64]} />
        <meshStandardMaterial
          map={surface}
          color="#f1f0f8"
          emissive="#d8dcef"
          emissiveIntensity={0.35}
          roughness={1}
          metalness={0}
          fog={false}
        />
      </mesh>
      <sprite position={MOON_POSITION} scale={[70, 70, 1]}>
        <spriteMaterial
          map={halo}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog={false}
        />
      </sprite>
      <Stars
        radius={200}
        depth={60}
        count={quality === 'high' ? 3500 : 1200}
        factor={3}
        saturation={0}
        fade
        speed={0.4}
      />
      <Cloud position={[-40, 24, -110]} speed={0.08} opacity={0.35} bounds={[34, 4, 8]} volume={9} segments={quality === 'high' ? 24 : 10} color="#c9cde6" />
      {quality === 'high' ? (
        <Cloud position={[55, 18, -120]} speed={0.05} opacity={0.25} bounds={[30, 3, 6]} volume={7} segments={20} color="#b7c3dd" />
      ) : null}
    </group>
  );
}
