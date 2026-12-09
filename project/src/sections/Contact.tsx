import { Instagram, Mail, MessageCircle, Music2, Facebook } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { ContactForm } from '@/components/contact/ContactForm';
import { useSiteContent } from '@/context/SiteContentContext';
import type { LucideIcon } from 'lucide-react';
import type { SocialLinkContent } from '@/content/siteContent';

const ICONS: Record<string, LucideIcon> = {
  MessageCircle,
  Instagram,
  Music2,
  Facebook,
  Mail,
};

function iconFor(name: string): LucideIcon {
  return ICONS[name] ?? Instagram;
}

function SocialRow({ social }: { social: SocialLinkContent }) {
  const Icon = iconFor(social.icon);
  return (
    <li>
      <a
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring group flex items-center gap-4 rounded-2xl border border-line px-5 py-4 transition-colors duration-300 hover:border-mist"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mist transition-transform duration-500 group-hover:scale-110">
          <Icon size={18} strokeWidth={1.5} />
        </span>
        <span className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">{social.label}</span>
          <span className="text-lg text-ivory">{social.handle}</span>
        </span>
      </a>
    </li>
  );
}

export function Contact() {
  const { content } = useSiteContent();
  const { contact } = content;

  return (
    <section id="contact" className="relative px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.36em] text-gold">{contact.label}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-4xl leading-[1.15] sm:text-5xl">
              Have a creative idea? <em className="italic text-mist">Let&apos;s talk.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-lg leading-[1.5] text-muted">{contact.description}</p>
          </Reveal>

          <Reveal delay={300}>
            <ul className="mt-12 flex flex-col gap-4">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="focus-ring group flex items-center gap-4 rounded-2xl border border-line px-5 py-4 transition-colors duration-300 hover:border-mist"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mist transition-transform duration-500 group-hover:scale-110">
                    <Mail size={18} strokeWidth={1.5} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted">Email</span>
                    <span className="text-lg text-ivory">{contact.email}</span>
                  </span>
                </a>
              </li>
              {contact.socials.map((social) => (
                <SocialRow key={social.id} social={social} />
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
