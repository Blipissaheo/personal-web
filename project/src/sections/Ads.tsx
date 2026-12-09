import { Play } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';
import type { AdConcept } from '@/content/siteContent';

function AdCard({ concept }: { concept: AdConcept }) {
  return (
    <figure className="group flex aspect-[9/16] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border border-line bg-deep transition-all duration-500 hover:-translate-y-2 hover:border-mist" aria-label={`${concept.label}: AI advertising concept`}>
      {concept.mediaUrl && concept.mediaType === 'video' ? <video src={concept.mediaUrl} controls playsInline className="h-full w-full object-cover" aria-label={concept.label} /> : null}
      {concept.mediaUrl && concept.mediaType === 'image' ? <img src={concept.mediaUrl} alt={concept.label} className="h-full w-full object-cover" /> : null}
      {!concept.mediaUrl ? <><span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-mist transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:text-gold"><Play size={22} strokeWidth={1.5} className="ml-1" aria-hidden="true" /></span><figcaption className="text-center"><p className="text-xs font-medium uppercase tracking-[0.28em] text-muted transition-colors duration-500 group-hover:text-ivory">{concept.label}</p><p className="mt-2 max-w-[13rem] text-xs leading-[1.5] text-muted">{concept.description}</p></figcaption></> : null}
    </figure>
  );
}

export function Ads() {
  const { content } = useSiteContent();
  const { ads } = content;
  return (
    <section id="ads" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{ads.label}</p></Reveal>
        <Reveal delay={100}><h2 className="mt-6 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">{ads.heading}</h2></Reveal>
        <Reveal delay={180}><p className="mt-6 max-w-2xl leading-[1.5] text-muted">{ads.description}</p></Reveal>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{ads.concepts.map((concept, index) => <Reveal key={concept.id} delay={index * 120}><AdCard concept={concept} /></Reveal>)}</div>
      </div>
    </section>
  );
}
