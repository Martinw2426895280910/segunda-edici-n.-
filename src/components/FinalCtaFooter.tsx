import heroCoronaImg from '../assets/images/hero_solar_corona_1798562274156.jpg';
import { AUTHOR_EMAIL, WA_LINKS } from '../data/bookData';
import { HotmartButton } from './HotmartButton';
import { WhatsAppButton, WhatsAppIcon } from './WhatsAppButton';

export function FinalCtaFooter() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050914] py-20 md:py-28">
        <div className="absolute inset-0">
          <img
            src={heroCoronaImg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/82 to-[#050914]"
          />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
            Entrega directa en PDF · Bono 3D incluido
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#faf7f0] leading-[1.08]">
            Empezá hoy tu viaje al <span className="text-[#f5c451]">corazón del Sol</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#d7d2c6]">
            Llevate la edición corregida de 30 páginas de{' '}
            <strong className="font-semibold text-[#faf7f0]">Anatomía Solar</strong>{' '}
            + 2 cuadernillos prácticos de regalo + acceso al bono interactivo 3D
            con pago inmediato en Hotmart o atención por WhatsApp.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <HotmartButton size="lg" fullWidth>
              Comprar ahora en Hotmart
            </HotmartButton>
            <WhatsAppButton href={WA_LINKS.general} variant="gold" size="md" fullWidth>
              WhatsApp — Presiona aquí
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <footer className="bg-[#040710] py-10 pb-24 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-[#a9a395]">
            <span className="font-display font-bold tracking-[0.14em] uppercase text-[#f5c451]">
              Futura Biotech
            </span>{' '}
            · Bioq. Dr. Martin White · Todos los derechos reservados
          </p>
          <a
            href={`mailto:${AUTHOR_EMAIL}`}
            className="text-xs sm:text-sm text-[#cfc9bc] hover:text-[#f5c451] transition-colors"
          >
            {AUTHOR_EMAIL}
          </a>
        </div>
      </footer>

      <a
        href={WA_LINKS.general}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir Anatomía Solar ahora por WhatsApp"
        className="wa-fab-animate fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#15803d] via-[#166534] to-[#14532d] px-4 py-3 text-sm font-bold text-white shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c451]"
      >
        <span aria-hidden="true" className="blink-dot h-2 w-2 rounded-full bg-white" />
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="whitespace-nowrap">Pedir PDF ahora</span>
      </a>
    </>
  );
}
