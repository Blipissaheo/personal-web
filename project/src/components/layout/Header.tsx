import { useEffect, useState } from 'react';
import { MoonStar, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useSiteContent } from '@/context/SiteContentContext';
import { MagneticButton } from '@/components/ui/MagneticButton';

interface HeaderProps {
  activeId: string;
  soundOn: boolean;
  onToggleSound: () => void;
}

const ICON_BUTTON =
  'focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line text-ivory transition-colors duration-300 hover:border-mist hover:text-mist';

export function Header({ activeId, soundOn, onToggleSound }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { content } = useSiteContent();
  const { brand, navigation } = content;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const NAV_ITEMS = [
    { id: 'about', label: navigation.about },
    { id: 'services', label: navigation.services },
    { id: 'ads', label: navigation.ads },
    { id: 'skills', label: navigation.skills },
    { id: 'portfolio', label: navigation.portfolio },
    { id: 'contact', label: navigation.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-[var(--color-scrim)] shadow-[0_8px_30px_rgba(0,0,0,0.12)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
        <a href="#home" className="focus-ring group flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold text-gold transition-transform duration-500 group-hover:rotate-12">
            <MoonStar size={16} strokeWidth={1.5} />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.32em] text-ivory">{brand.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                className={`focus-ring relative py-2 text-sm tracking-wide transition-colors duration-300 ${
                  active ? 'text-ivory' : 'text-muted hover:text-ivory'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-lavender transition-all duration-500 ${
                    active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
            title={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
            className={ICON_BUTTON}
          >
            {soundOn ? <Volume2 size={16} strokeWidth={1.5} /> : <VolumeX size={16} strokeWidth={1.5} />}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={ICON_BUTTON}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
          <div className="hidden xl:block">
            <MagneticButton href="#contact" variant="ghost" className="px-5 py-2.5">
              Let&apos;s connect
            </MagneticButton>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`${ICON_BUTTON} lg:hidden`}
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-[var(--color-scrim)] transition-[max-height,opacity] duration-500 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 pb-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className={`focus-ring border-b border-line py-4 font-display text-2xl ${
                activeId === item.id ? 'text-mist' : 'text-ivory'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
