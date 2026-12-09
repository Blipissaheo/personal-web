import { Download, ExternalLink } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function Portfolio() {
  const { content } = useSiteContent();
  const { portfolio } = content;
  return (
    <section id="portfolio" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{portfolio.label}</p></Reveal>
        <Reveal delay={100}><h2 className="mt-6 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">{portfolio.heading}</h2></Reveal>
        <Reveal delay={180}><p className="mt-6 max-w-2xl leading-[1.5] text-muted">{portfolio.description}</p></Reveal>
        <Reveal delay={260}><div className="mt-12 flex flex-wrap items-center gap-4"><MagneticButton href={portfolio.exploreUrl} external variant="solid" ariaLabel={`${portfolio.exploreLabel} (opens in a new tab)`}><ExternalLink size={16} strokeWidth={1.5} />{portfolio.exploreLabel}</MagneticButton><MagneticButton href={portfolio.downloadUrl} external variant="ghost" ariaLabel={portfolio.downloadLabel}><Download size={16} strokeWidth={1.5} />{portfolio.downloadLabel}</MagneticButton></div></Reveal>
        <Reveal delay={320}><p className="mt-6 text-xs leading-[1.5] text-muted">{portfolio.note}</p></Reveal>
      </div>
    </section>
  );
}
