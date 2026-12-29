import { Check, Eye, ZoomIn } from 'lucide-react';
import heroCoronaImg from '../assets/images/hero_solar_corona_1798562274156.jpg';
import {
  BOOK_COVER,
  STATS,
  WA_LINKS,
} from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroSectionProps {
  onOpenLightbox: (id: string) => void;
}

export function HeroSection({ onOpenLightbox }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 bg-[#050914]"
    >
      <div className="absolute inset-0">
        <img
          src={heroCoronaImg}
          alt="Corona solar dorada en el espacio profundo"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050914] via-[#050914]/90 to-[#050914]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/50"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-14 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
              Edición Corregida · 30 Páginas en PDF
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.8vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[#faf7f0]">
              Entendé el Sol por dentro y por fuera con{' '}
              <span className="text-[#f5c451]">láminas científicas</span> listas
              para estudiar o enseñar
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#d7d2c6]">
              <strong className="font-semibold text-[#faf7f0]">
                Anatomía Solar:
              </strong>{' '}
              Un viaje al corazón ardiente de nuestra estrella. Guía visual en
              fondo negro de alto contraste con texto blanco legible, datos
              clave y preguntas de repaso.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <WhatsAppButton href={WA_LINKS.general} size="lg" fullWidth>
                Solicitar el PDF por WhatsApp
              </WhatsAppButton>

              <a
                href="#vista-previa"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-4 text-sm sm:text-base font-semibold text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors whitespace-nowrap"
              >
                <Eye className="h-4 w-4 shrink-0" />
                <span>Ver láminas por dentro</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[#c7c1b4]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                Entrega directa en PDF
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                Bono 3D incluido
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                Atención por WhatsApp:{' '}
                <a
                  href={WA_LINKS.inquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f5c451] underline underline-offset-4 hover:text-[#ffd875] transition-colors"
                >
                  presiona aquí
                </a>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenLightbox(BOOK_COVER.id)}
              aria-label="Ampliar portada del libro Anatomía Solar"
              className="group relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-[#f5c451]/35 bg-[#091022] shadow-[0_28px_70px_-18px_rgba(245,196,81,0.28)] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
            >
              <div className="aspect-[2/3] w-full overflow-hidden bg-[#091022]">
                <img
                  src={BOOK_COVER.src}
                  alt={BOOK_COVER.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#070d1b]/95 px-4 py-3 text-left">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5c451]">
                    Bioq. Dr. Martin White
                  </p>
                  <p className="text-xs text-[#cfc9bc]">
                    Tocá para ampliar la portada
                  </p>
                </div>
                <ZoomIn className="h-4 w-4 shrink-0 text-[#f5c451] transition-transform group-hover:scale-110" />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-[#070d1b]/90">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-white/10 lg:divide-y-0 lg:divide-x">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-4 py-6 sm:px-6 lg:py-7 text-center sm:text-left"
              >
                <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#f5c451]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-snug text-[#cbc5b8]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
