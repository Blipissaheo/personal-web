import { useSiteContent } from '@/context/SiteContentContext';
import { Reveal } from '@/components/ui/Reveal';

export function FAQ() {
  const { content } = useSiteContent();
  const { faq } = content;
  return (
    <section id="faq" className="relative px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <Reveal><p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{faq.label}</p></Reveal>
        <Reveal delay={100}><h2 className="mt-6 max-w-3xl text-4xl leading-[1.15] sm:text-5xl">{faq.heading}</h2></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">{faq.items.map((item, index) => <Reveal key={item.id} delay={index * 70}><article className="h-full rounded-3xl border border-line bg-deep p-7 transition-colors duration-500 hover:border-mist"><h3 className="text-xl leading-[1.25] text-ivory">{item.question}</h3><p className="mt-4 leading-[1.5] text-muted">{item.answer}</p></article></Reveal>)}</div>
      </div>
    </section>
  );
}
