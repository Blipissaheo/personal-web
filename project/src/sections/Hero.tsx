import { useSiteContent } from '@/context/SiteContentContext';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MagneticHeadline } from '@/components/ui/MagneticHeadline';
import { Reveal } from '@/components/ui/Reveal';

export function Hero() {
  const { content } = useSiteContent();
  const { hero } = content;

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-24 pt-32 md:px-12 lg:px-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.36em] text-gold">
              <span className="h-px w-10 bg-gold" />
              {hero.label}
            </p>
          </Reveal>
          <MagneticHeadline text={hero.heading} className="mt-8 max-w-4xl text-5xl leading-[1.08] sm:text-5xl lg:text-6xl" />
          <Reveal delay={450}>
            <p className="mt-8 max-w-xl text-lg leading-[1.5] text-muted">{hero.description}</p>
          </Reveal>
          <Reveal delay={550}>
            <p className="mt-4 text-sm uppercase tracking-[0.24em] text-lavender">{hero.tagline}</p>
          </Reveal>
          <Reveal delay={600}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <MagneticButton href={hero.primaryHref} variant="solid">{hero.primaryCta}</MagneticButton>
              <MagneticButton href={hero.secondaryHref} variant="ghost">{hero.secondaryCta}</MagneticButton>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <figure className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" aria-hidden="true" />
            <img src={hero.imageUrl} alt={hero.imageAlt} width="768" height="1152" loading="eager" className="relative aspect-[2/3] w-full rounded-[1.75rem] border border-line object-cover object-center shadow-2xl" />
          </figure>
        </Reveal>
      </div>
      <a href="#about" aria-label="Scroll to about section" className="focus-ring absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-ivory">
        <span className="flex h-11 w-7 justify-center rounded-full border border-line pt-2"><span className="scroll-cue h-2 w-1 rounded-full bg-mist" /></span>
        Scroll to descend
      </a>
    </section>
  );
}
