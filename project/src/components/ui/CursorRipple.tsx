import { useEffect, useRef } from 'react';
import { useCoarsePointer, useReducedMotion } from '@/hooks/useMediaFlags';

interface CursorRippleProps {
  color: string;
}

interface Ring {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  width: number;
}

const SPAWN_DISTANCE = 56;

export function CursorRipple({ color }: CursorRippleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const disabled = reduced || coarse;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (disabled || !canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const rings: Ring[] = [];
    let frame = 0;
    let lastX = -1000;
    let lastY = -1000;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x: number, y: number, maxRadius: number, width: number) => {
      rings.push({ x, y, radius: 0, maxRadius, width });
    };

    const onMove = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < SPAWN_DISTANCE) return;
      lastX = event.clientX;
      lastY = event.clientY;
      spawn(event.clientX, event.clientY, 70, 1);
    };

    const onDown = (event: PointerEvent) => {
      spawn(event.clientX, event.clientY, 230, 1.8);
      spawn(event.clientX, event.clientY, 150, 1);
    };

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let index = rings.length - 1; index >= 0; index -= 1) {
        const ring = rings[index];
        ring.radius += (ring.maxRadius - ring.radius) * 0.06 + 0.4;
        const progress = ring.radius / ring.maxRadius;
        if (progress >= 0.98) {
          rings.splice(index, 1);
          continue;
        }
        context.globalAlpha = (1 - progress) * 0.45;
        context.strokeStyle = color;
        context.lineWidth = ring.width * (1 - progress * 0.6);
        context.beginPath();
        context.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        context.stroke();
      }
      context.globalAlpha = 1;
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [color, disabled]);

  if (disabled) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[15] h-full w-full" />;
}
