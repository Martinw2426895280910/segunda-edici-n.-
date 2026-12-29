import { Mail } from 'lucide-react';
import bonusPlatformImg from '../assets/images/bonus_solar_platform_1798562274733.jpg';
import { AUTHOR_EMAIL, WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

export function BonusAndAuthor() {
  return (
    <section
      id="bono-3d"
      className="border-b border-white/10 bg-[#050914] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#f5c451]/35 bg-[#091022]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
                Bono exclusivo incluido
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
                Acceso a la Plataforma Solar Interactiva 3D
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#d7d2c6]">
                Al solicitar tu PDF hoy, te llevás acceso complementario a la
                experiencia interactiva 3D de Futura Biotech para explorar la
                física solar más allá del libro.
              </p>

              <div className="mt-8">
                <WhatsAppButton href={WA_LINKS.general} size="lg" fullWidth>
                  Quiero el PDF + Bono 3D por WhatsApp
                </WhatsAppButton>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#b9b3a6]">
                Coordinación directa y entrega inmediata por WhatsApp:{' '}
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

            <div className="lg:col-span-6 bg-[#050914] min-h-[260px]">
              <img
                src={bonusPlatformImg}
                alt="Computadora y tablet mostrando un modelo interactivo 3D del Sol con capas internas iluminadas"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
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

          <div className="flex flex-col gap-3 shrink-0">
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#f5c451] shrink-0" />
              <span>{AUTHOR_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
