import * as THREE from 'three';
import type { Theme } from '@/context/ThemeContext';

interface SceneStop {
  at: number;
  camY: number;
  lookY: number;
  fog: string;
  fogNear: number;
  fogFar: number;
  light: number;
  lightColor: string;
}

const STOPS: SceneStop[] = [
  { at: 0, camY: 9, lookY: 12, fog: '#0b1020', fogNear: 60, fogFar: 240, light: 1.25, lightColor: '#e8e7f2' },
  { at: 0.2, camY: 1.4, lookY: 3, fog: '#111a33', fogNear: 50, fogFar: 260, light: 1.0, lightColor: '#d6dcf2' },
  { at: 0.34, camY: -2.5, lookY: -4, fog: '#0e2a44', fogNear: 10, fogFar: 110, light: 0.7, lightColor: '#a8c7e8' },
  { at: 0.55, camY: -18, lookY: -21, fog: '#0a2238', fogNear: 8, fogFar: 85, light: 0.45, lightColor: '#a8c7e8' },
  { at: 0.78, camY: -36, lookY: -40, fog: '#081c2c', fogNear: 6, fogFar: 70, light: 0.3, lightColor: '#9a93d9' },
  { at: 1, camY: -48, lookY: -55, fog: '#06141f', fogNear: 5, fogFar: 60, light: 0.6, lightColor: '#b9c7e8' },
];

const LIGHT_THEME_TINT = '#dbe4f2';
const LIGHT_THEME_MIX = 0.72;

export interface SceneSample {
  camY: number;
  lookY: number;
  fogNear: number;
  fogFar: number;
  light: number;
  fogColor: THREE.Color;
  lightColor: THREE.Color;
}

export function createSceneSample(): SceneSample {
  return {
    camY: 0,
    lookY: 0,
    fogNear: 0,
    fogFar: 0,
    light: 0,
    fogColor: new THREE.Color(),
    lightColor: new THREE.Color(),
  };
}

const tintTarget = new THREE.Color(LIGHT_THEME_TINT);

export function sampleScene(progress: number, theme: Theme, out: SceneSample): SceneSample {
  const p = Math.min(1, Math.max(0, progress));
  let index = 0;
  while (index < STOPS.length - 2 && p > STOPS[index + 1].at) index += 1;
  const a = STOPS[index];
  const b = STOPS[index + 1];
  const raw = (p - a.at) / (b.at - a.at);
  const t = raw * raw * (3 - 2 * raw);

  out.camY = THREE.MathUtils.lerp(a.camY, b.camY, t);
  out.lookY = THREE.MathUtils.lerp(a.lookY, b.lookY, t);
  out.fogNear = THREE.MathUtils.lerp(a.fogNear, b.fogNear, t);
  out.fogFar = THREE.MathUtils.lerp(a.fogFar, b.fogFar, t);
  out.light = THREE.MathUtils.lerp(a.light, b.light, t);
  out.fogColor.set(a.fog).lerp(new THREE.Color(b.fog), t);
  out.lightColor.set(a.lightColor).lerp(new THREE.Color(b.lightColor), t);

  if (theme === 'light') {
    out.fogColor.lerp(tintTarget, LIGHT_THEME_MIX);
  }
  return out;
}

export const MOON_POSITION: [number, number, number] = [22, 40, -150];
export const GARDEN_CENTER: [number, number, number] = [0, -56, -20];
export const SEABED_Y = -42;
