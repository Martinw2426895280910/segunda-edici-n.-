import { Mail, Orbit } from 'lucide-react';
import bonusPlatformImg from '../assets/images/bonus_solar_platform_1798562274733.jpg';
import { AUTHOR_EMAIL, WA_LINKS } from '../data/bookData';
import { HotmartButton } from './HotmartButton';

interface BonusAndAuthorProps {
  onOpenPlatform3D: () => void;
}

export function BonusAndAuthor({ onOpenPlatform3D }: BonusAndAuthorProps) {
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

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenPlatform3D}
                className="btn-pulse-gold inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#f5c451] via-[#f7d276] to-[#e4ab2e] px-6 py-4 text-base font-bold text-[#050914] hover:from-[#ffd670] hover:to-[#f5c451] transition-colors cursor-pointer"
              >
                <Orbit className="relative z-10 h-5 w-5 shrink-0" />
                <span className="relative z-10">Ingresar a la Plataforma 3D</span>
              </button>

              <HotmartButton size="md" fullWidth>
                Comprar PDF + Bono 3D
              </HotmartButton>
            </div>
            <div className="mt-3">
              <p className="text-sm text-[#b9b3a6]">
                Pago seguro en Hotmart o consultas por WhatsApp:{' '}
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
              <button
                type="button"
                onClick={onOpenPlatform3D}
                aria-label="Abrir la Plataforma Solar Interactiva 3D"
                className="group relative block w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
              >
                <img
                  src={bonusPlatformImg}
                  alt="Computadora y tablet mostrando un modelo interactivo 3D del Sol con capas internas iluminadas"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#050914]/88 border border-[#f5c451]/50 px-4 py-2 text-xs sm:text-sm font-bold text-[#f5c451] backdrop-blur-sm">
                  <Orbit className="h-4 w-4" />
                  Tocar para abrir en 3D
                </span>
              </button>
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
