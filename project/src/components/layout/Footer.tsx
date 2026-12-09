import { useEffect, useRef, useState } from 'react';
import { Leaf, Settings } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';

function ReturnToSurfaceOrb() {
  const [active, setActive] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    if (!active) return undefined;
    let step = 0;
    const totalSteps = 45;
    const start = window.scrollY;

    const tick = () => {
      step += 1;
      const eased = 1 - Math.pow(1 - step / totalSteps, 3);
      window.scrollTo(0, start * (1 - eased));
      if (step < totalSteps) {
        frame.current = window.requestAnimationFrame(tick);
      }
    };

    frame.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame.current);
  }, [active]);

  return (
    <button
      type="button"
      aria-label="Rise back to the surface"
      className="group focus-ring relative flex h-28 w-28 flex-col items-center justify-center gap-2"
      onClick={() => {
        setActive(true);
        window.setTimeout(() => setActive(false), 1200);
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-line/60 bg-gradient-to-t from-midnight/80 to-layer/40 backdrop-blur-sm transition-all duration-700 group-hover:scale-110 group-hover:border-mist/70"
      />
      <span
        aria-hidden="true"
        className={`absolute inset-2 rounded-full border border-gold/40 opacity-0 transition-opacity duration-700 ${active ? 'animate-ping opacity-60' : ''}`}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 h-1.5 w-1.5 rounded-full bg-gold/80 transition-transform duration-700 group-hover:-translate-y-8 group-hover:opacity-0"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-6 h-1 w-1 rounded-full bg-mist/70 transition-transform delay-100 duration-700 group-hover:-translate-y-10 group-hover:opacity-0"
      />
      <span className="relative text-[0.6rem] font-medium uppercase tracking-[0.3em] text-lavender transition-colors duration-300 group-hover:text-ivory">
        Surface
      </span>
    </button>
  );
}

export function Footer() {
  const { content } = useSiteContent();
  const { brand, contact } = content;

  return (
    <footer className="relative px-6 pb-12 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl border-t border-line pt-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-medium tracking-wide text-ivory">{brand.name.toUpperCase()}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-lavender">CEO &amp; Founder — NavyDev Solutions</p>
            <p className="mt-3 text-sm text-muted">{brand.tagline}</p>
          </div>
          <ul className="flex flex-wrap gap-4">
            {contact.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-ivory"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 text-sm text-muted sm:flex-row sm:items-center">
          <p className="flex items-center gap-3">
            <Leaf size={14} strokeWidth={1.5} className="text-clover" aria-hidden="true" />
            &copy; {new Date().getFullYear()} Saher Nawaz — NavyDev Solutions
          </p>
          <ReturnToSurfaceOrb />
          <a
            href="#/admin"
            aria-label="Site admin"
            className="focus-ring rounded-full p-2 text-muted/40 transition-colors duration-300 hover:text-muted"
          >
            <Settings size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
