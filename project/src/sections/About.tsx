import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';

export function About() {
  const { content } = useSiteContent();
  const { about } = content;

  return (
    <section id="about" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div>
          <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{about.label}</p></Reveal>
          <Reveal delay={100}><h2 className="mt-6 text-4xl leading-[1.15] sm:text-5xl">{about.heading}</h2></Reveal>
          <Reveal delay={200}>
            <div className="mt-10 space-y-5 text-lg leading-[1.5] text-muted">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Reveal>
        </div>
        <div className="flex flex-col justify-center gap-6 lg:pt-24">
          {about.info.map((item, index) => (
            <Reveal key={`${item.label}-${index}`} delay={300 + index * 120}>
              <div className="group rounded-3xl border border-line bg-deep p-8 transition-colors duration-500 hover:border-mist">
                <p className="text-xs uppercase tracking-[0.28em] text-lavender">{item.label}</p>
                <p className="mt-3 text-2xl leading-[1.3] text-ivory">{item.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
