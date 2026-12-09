import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';

export function Skills() {
  const { content } = useSiteContent();
  const { skills } = content;
  return (
    <section id="skills" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{skills.label}</p></Reveal>
        <Reveal delay={100}><h2 className="mt-6 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">{skills.heading}</h2></Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {skills.groups.map((group, index) => <Reveal key={group.id} delay={index * 100}><div className="rounded-3xl border border-line bg-deep p-8 transition-colors duration-500 hover:border-mist sm:p-10"><h3 className="font-display text-3xl">{group.title}</h3><ul className="mt-8 flex flex-wrap gap-3">{group.items.map((item) => <li key={item} className="rounded-full border border-line bg-layer px-5 py-2.5 text-sm text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-mist hover:text-mist">{item}</li>)}</ul></div></Reveal>)}
        </div>
      </div>
    </section>
  );
}
