import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useCoarsePointer, useReducedMotion } from '@/hooks/useMediaFlags';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || reduced || coarse || event.pointerType !== 'mouse') return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg) translate3d(0, -4px, 0)`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, var(--color-accent-2), transparent 60%)`;
      glareRef.current.style.opacity = '0.16';
    }
  };

  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative overflow-hidden rounded-3xl border border-line bg-deep transition-[transform,border-color,box-shadow] duration-500 ease-out hover:border-mist ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{ opacity: 0 }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
