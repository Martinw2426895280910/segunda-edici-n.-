import { Mail } from 'lucide-react';
import bonusPlatformImg from '../assets/images/bonus_solar_platform_1798562274733.jpg';
import { AUTHOR_EMAIL, WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

export function BonusAndAuthor() {
  return (
    <section
      id="bono-3d"
      className="relative overflow-hidden bg-gradient-to-b from-[#050914] via-[#091022] to-[#050914] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Además, bono exclusivo
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.1] text-[#faf7f0]">
              Acceso a la Plataforma Solar Interactiva 3D
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#d7d2c6]">
              Al solicitar tu PDF hoy, te llevás acceso complementario a la
              experiencia interactiva 3D de Futura Biotech para explorar la
              física solar más allá del libro.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3">
              <WhatsAppButton href={WA_LINKS.general} size="lg" fullWidth>
                Quiero el PDF + Regalos + Bono 3D
              </WhatsAppButton>
              <p className="text-sm text-[#b9b3a6]">
                Coordinación directa por WhatsApp:{' '}
                <a
                  href={WA_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f5c451] underline underline-offset-4 hover:text-[#ffd875] transition-colors"
                >
                  presiona aquí
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full bg-[#f5c451]/12 blur-3xl pointer-events-none"
              />
              <img
                src={bonusPlatformImg}
                alt="Computadora y tablet mostrando un modelo interactivo 3D del Sol con capas internas iluminadas"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="relative w-full rounded-2xl object-cover shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Sobre el autor
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#faf7f0]">
              Bioq. Dr. Martin White — Futura Biotech
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#cfc9bc]">
              Creador de contenidos científicos y herramientas visuales
              orientadas a acercar la bioquímica, la física solar y la
              climatología espacial a estudiantes, docentes y lectores de habla
              hispana.
            </p>
          </div>

          <a
            href={`mailto:${AUTHOR_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#e7e2d7] hover:text-[#f5c451] transition-colors shrink-0"
          >
            <Mail className="h-4 w-4 text-[#f5c451] shrink-0" />
            <span className="underline underline-offset-4 decoration-white/25 hover:decoration-[#f5c451]">
              {AUTHOR_EMAIL}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
