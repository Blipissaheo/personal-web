import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { useCoarsePointer, useReducedMotion } from '@/hooks/useMediaFlags';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'ghost';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const BASE_CLASSES =
  'focus-ring group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-60';

const VARIANT_CLASSES = {
  solid: 'bg-ivory text-midnight hover:bg-mist',
  ghost: 'border border-line text-ivory hover:border-mist hover:text-mist',
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'solid',
  type = 'button',
  disabled,
  className = '',
  external,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const magnetic = !reduced && !coarse;

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;
    if (!magnetic || !element || event.pointerType !== 'mouse') return;
    const rect = element.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    element.style.transform = `translate3d(${dx * 0.22}px, ${dy * 0.3}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  const handleDown = (event: MouseEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element || reduced) return;
    const rect = element.getBoundingClientRect();
    const ripple = { id: Date.now(), x: event.clientX - rect.left, y: event.clientY - rect.top };
    setRipples((current) => [...current, ripple]);
    window.setTimeout(() => setRipples((current) => current.filter((item) => item.id !== ripple.id)), 800);
  };

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;
  const content = (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="ripple-dot pointer-events-none absolute h-10 w-10 rounded-full bg-mist"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-3 transition-transform duration-300 ease-out">
        {children}
      </span>
    </>
  );

  const motionProps = {
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    onMouseDown: handleDown,
    style: { transition: 'transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1)' },
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
      {...motionProps}
    >
      {content}
    </button>
  );
}
