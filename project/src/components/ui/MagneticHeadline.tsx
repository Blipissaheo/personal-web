import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useCoarsePointer, useReducedMotion } from '@/hooks/useMediaFlags';

interface MagneticHeadlineProps {
  text: string;
  className?: string;
}

const MAGNETIC_RADIUS = 180;

export function MagneticHeadline({ text, className = '' }: MagneticHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const shown = visible || reduced;

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const resetLetters = () => {
    letterRefs.current.forEach((letter) => {
      if (letter) letter.style.transform = '';
    });
  };

  const handleMove = (event: PointerEvent<HTMLHeadingElement>) => {
    if (reduced || coarse || event.pointerType !== 'mouse') return;
    letterRefs.current.forEach((letter) => {
      if (!letter) return;
      const rect = letter.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distance = Math.hypot(event.clientX - cx, event.clientY - cy);
      const strength = Math.max(0, 1 - distance / MAGNETIC_RADIUS);
      const dx = (event.clientX - cx) * 0.1 * strength;
      const dy = (event.clientY - cy) * 0.1 * strength;
      const skew = dx * 0.25;
      letter.style.transform = `translate3d(${dx}px, ${dy}px, 0) skewX(${-skew}deg)`;
    });
  };

  const words = text.split(' ');
  let letterIndex = 0;

  return (
    <h1
      ref={containerRef}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={resetLetters}
      aria-label={text}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap" aria-hidden="true">
          {word.split('').map((char) => {
            const index = letterIndex;
            letterIndex += 1;
            return (
              <span
                key={index}
                className={`inline-block transition-[opacity,transform,filter] duration-[1100ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                  shown ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-[0.6em] opacity-0 blur-sm'
                }`}
                style={{ transitionDelay: `${index * 24}ms` }}
              >
                <span
                  ref={(element) => {
                    letterRefs.current[index] = element;
                  }}
                  className="inline-block transition-transform duration-500 ease-out"
                >
                  {char}
                </span>
              </span>
            );
          })}
          {wordIndex < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </h1>
  );
}
