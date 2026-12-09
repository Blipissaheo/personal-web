import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useMediaFlags';

interface Bubble {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
}

const SHOW_AFTER = 480;

export function SurfaceButton() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [bursting, setBursting] = useState(false);
  const nextBubbleId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const releaseBubbles = useCallback(() => {
    const count = reducedMotion ? 0 : 6;
    if (count === 0) return;
    const fresh: Bubble[] = Array.from({ length: count }, () => ({
      id: nextBubbleId.current++,
      left: 12 + Math.random() * 56,
      size: 4 + Math.random() * 6,
      delay: Math.random() * 180,
      duration: 700 + Math.random() * 500,
    }));
    setBubbles((current) => [...current, ...fresh]);
    setBursting(true);
    const cleanup = window.setTimeout(() => {
      const ids = new Set(fresh.map((bubble) => bubble.id));
      setBubbles((current) => current.filter((bubble) => !ids.has(bubble.id)));
      setBursting(false);
    }, 1400);
    timers.current.push(cleanup);
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 md:bottom-8 md:right-8">
      <div className="pointer-events-auto relative">
        {bubbles.map((bubble) => (
          <span
            key={bubble.id}
            aria-hidden="true"
            className="bubble-rise absolute bottom-full rounded-full border border-mist/50 bg-mist/20"
            style={{
              left: `${bubble.left}%`,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              animationDelay: `${bubble.delay}ms`,
              animationDuration: `${bubble.duration}ms`,
            }}
          />
        ))}
        <button
          type="button"
          aria-label="Return to the surface"
          title="Return to the surface"
          onClick={() => {
            releaseBubbles();
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          }}
          className={`focus-ring group relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-[var(--color-scrim)] text-lavender shadow-[0_6px_24px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-colors duration-300 hover:border-mist/70 hover:text-ivory md:h-12 md:w-12 ${
            bursting ? 'bubble-wiggle' : ''
          } ${reducedMotion ? '' : 'float-bob'}`}
        >
          <ArrowUp
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-gold/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </button>
      </div>
    </div>
  );
}
