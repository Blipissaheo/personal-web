import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MOON_POSITION } from '@/scene/sceneKeyframes';
import type { SceneQuality } from '@/scene/SceneCanvas';

const vertexShader = /* glsl */ `
#include <fog_pars_vertex>
uniform float uTime;
uniform float uAmplitude;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vCrest;

void waveSum(vec2 p, float t, out float h, out vec2 g) {
  vec2 d1 = vec2(0.92, 0.39);
  float p1 = dot(d1, p) * 0.35 + t * 0.9;
  vec2 d2 = vec2(-0.5, 0.87);
  float p2 = dot(d2, p) * 0.6 + t * 1.3;
  vec2 d3 = vec2(0.2, -0.98);
  float p3 = dot(d3, p) * 1.3 + t * 1.9;
  vec2 d4 = vec2(0.7, 0.7);
  float p4 = dot(d4, p) * 2.4 + t * 2.6;
  h = 0.9 * sin(p1) + 0.45 * sin(p2) + 0.18 * sin(p3) + 0.06 * sin(p4);
  g = d1 * (0.9 * 0.35 * cos(p1))
    + d2 * (0.45 * 0.6 * cos(p2))
    + d3 * (0.18 * 1.3 * cos(p3))
    + d4 * (0.06 * 2.4 * cos(p4));
}

void main() {
  vec3 p = position;
  float h;
  vec2 g;
  waveSum(p.xz, uTime, h, g);
  p.y += h * uAmplitude;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normalize(vec3(-g.x * uAmplitude, 1.0, -g.y * uAmplitude)));
  vCrest = h;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;

const fragmentShader = /* glsl */ `
#include <fog_pars_fragment>
uniform vec3 uDeep;
uniform vec3 uMist;
uniform vec3 uFoam;
uniform vec3 uMoonColor;
uniform vec3 uMoonDir;
uniform float uMoonIntensity;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vCrest;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uMoonDir);
  float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
  float rl = max(dot(reflect(-V, N), L), 0.0);
  float glint = pow(rl, 220.0) * 2.2 + pow(rl, 36.0) * 0.18;
  vec3 col = mix(uDeep, uMist, fresnel * 0.55);
  col += uMoonColor * glint * uMoonIntensity;
  float foam = smoothstep(0.62, 1.0, vCrest / 1.2) * 0.4;
  col = mix(col, uFoam, foam);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}
`;

export function Ocean({ quality, reducedMotion }: { quality: SceneQuality; reducedMotion: boolean }) {
  const segments = quality === 'high' ? 200 : 90;

  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(900, 900, segments, segments);
    plane.rotateX(-Math.PI / 2);
    return plane;
  }, [segments]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        fog: true,
        side: THREE.DoubleSide,
        vertexShader,
        fragmentShader,
        uniforms: THREE.UniformsUtils.merge([
          THREE.UniformsLib.fog,
          {
            uTime: { value: 0 },
            uAmplitude: { value: quality === 'high' ? 1.0 : 0.8 },
            uDeep: { value: new THREE.Color('#0a1830') },
            uMist: { value: new THREE.Color('#a8c7e8') },
            uFoam: { value: new THREE.Color('#e8e7f2') },
            uMoonColor: { value: new THREE.Color('#f1f0f8') },
            uMoonDir: { value: new THREE.Vector3(...MOON_POSITION).normalize() },
            uMoonIntensity: { value: 1.0 },
          },
        ]),
      }),
    [quality],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime * (reducedMotion ? 0.25 : 1);
  });

  return <mesh geometry={geometry} material={material} />;
}
