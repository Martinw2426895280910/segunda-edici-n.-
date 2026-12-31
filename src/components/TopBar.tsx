import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

const NAV_ITEMS = [
  { label: 'Vista previa', href: '#vista-previa' },
  { label: 'Contenido', href: '#contenido' },
  { label: 'Regalos', href: '#regalos' },
  { label: 'Bono 3D', href: '#bono-3d' },
  { label: 'Preguntas', href: '#preguntas' },
];

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#050914]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#050914]/65 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="font-display text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#f5c451] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
        >
          Futura Biotech
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#d8d3c8] hover:text-[#f5c451] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <WhatsAppButton href={WA_LINKS.general} size="sm">
              Pedir PDF
            </WhatsAppButton>
          </div>
          <div className="sm:hidden">
            <WhatsAppButton href={WA_LINKS.general} size="sm" showBlinkDot={false}>
              Pedir PDF
            </WhatsAppButton>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors shrink-0"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-white/10 bg-[#050914] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#e7e2d7] hover:bg-white/5 hover:text-[#f5c451] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
