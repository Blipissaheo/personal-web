import { Leaf, Settings } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';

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
