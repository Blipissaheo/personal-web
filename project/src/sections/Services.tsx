import { Clapperboard, Film, LayoutGrid, Share2, Sparkles, type LucideIcon } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';

const SERVICE_ICONS: Record<string, LucideIcon> = { Clapperboard, Film, LayoutGrid, Share2, Sparkles };

export function Services() {
  const { content } = useSiteContent();
  const { services } = content;

  return (
    <section id="services" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{services.label}</p></Reveal>
        <Reveal delay={100}><h2 className="mt-6 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">{services.heading}</h2></Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] ?? Sparkles;
            return (
              <Reveal key={service.id} delay={index * 90}>
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-layer text-mist transition-transform duration-500 group-hover:scale-110"><Icon size={24} strokeWidth={1.4} /></span>
                      <span className="font-display text-2xl text-muted">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-8 text-2xl leading-[1.2]">{service.title}</h3>
                    <p className="mt-4 leading-[1.5] text-muted">{service.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
