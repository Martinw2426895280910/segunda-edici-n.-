import { Check, Eye, Orbit, ZoomIn } from 'lucide-react';
import heroCoronaImg from '../assets/images/hero_solar_corona_1798562274156.jpg';
import {
  BOOK_COVER,
  STATS,
  WA_LINKS,
} from '../data/bookData';
import { HotmartButton } from './HotmartButton';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroSectionProps {
  onOpenLightbox: (id: string) => void;
  onOpenPlatform3D: () => void;
}

export function HeroSection({
  onOpenLightbox,
  onOpenPlatform3D,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#050914]"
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
          className="absolute inset-0 bg-gradient-to-r from-[#050914] via-[#050914]/88 to-[#050914]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/55"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Edición Corregida · Bioq. Dr. Martin White
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,5vw,4.1rem)] font-bold leading-[1.04] tracking-tight text-[#faf7f0]">
              Un viaje visual al{' '}
              <span className="text-[#f5c451]">corazón del Sol</span>, listo
              para estudiar o enseñar
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#d7d2c6]">
              <strong className="font-semibold text-[#faf7f0]">
                Anatomía Solar:
              </strong>{' '}
              30 páginas en fondo negro de alto contraste con láminas
              científicas, datos clave y preguntas de repaso. Hoy incluye{' '}
              <span className="text-[#f5c451] font-medium">
                2 cuadernillos matemáticos de regalo
              </span>{' '}
              y acceso a la Plataforma Solar 3D.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <HotmartButton id="payment_button" size="lg" fullWidth>
                Comprar ahora en Hotmart
              </HotmartButton>

              <WhatsAppButton href={WA_LINKS.general} variant="gold" size="md" fullWidth>
                Pedir por WhatsApp
              </WhatsAppButton>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5">
              <a
                href="#vista-previa"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#d7d2c6] hover:text-[#f5c451] transition-colors whitespace-nowrap"
              >
                <Eye className="h-4 w-4 text-[#f5c451] shrink-0" />
                <span className="underline underline-offset-8 decoration-white/25 hover:decoration-[#f5c451]">
                  Ver un adelanto del interior
                </span>
              </a>

              <button
                type="button"
                onClick={onOpenPlatform3D}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5c451] hover:text-[#ffd875] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Orbit className="h-4 w-4 shrink-0" />
                <span className="underline underline-offset-8 decoration-[#f5c451]/45 hover:decoration-[#ffd875]">
                  Ingresar a la Plataforma 3D
                </span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#c7c1b4]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                Entrega directa en PDF
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                2 cuadernillos de regalo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#f5c451] shrink-0" />
                Consultas:{' '}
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
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[#f5c451]/18 blur-3xl pointer-events-none"
              />
              <button
                type="button"
                onClick={() => onOpenLightbox(BOOK_COVER.id)}
                aria-label="Ampliar portada del libro Anatomía Solar"
                className="group relative block w-[270px] sm:w-[310px] overflow-hidden rounded-xl shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 rotate-[1.5deg] hover:rotate-0 hover:-translate-y-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
              >
                <div className="aspect-[2/3] w-full overflow-hidden bg-[#091022]">
                  <img
                    src={BOOK_COVER.src}
                    alt={BOOK_COVER.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#050914]/80 px-3 py-1.5 text-xs font-medium text-[#f5c451] backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Ampliar
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-between gap-x-10 gap-y-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="min-w-[140px]">
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#f5c451]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#c7c1b4] max-w-[190px] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
