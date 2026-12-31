import { ZoomIn } from 'lucide-react';
import { PREVIEW_PLATES, WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

interface PreviewGalleryProps {
  onOpenLightbox: (id: string) => void;
}

export function PreviewGallery({ onOpenLightbox }: PreviewGalleryProps) {
  const [firstPlate, secondPlate] = PREVIEW_PLATES;

  return (
    <section
      id="vista-previa"
      className="relative overflow-hidden bg-gradient-to-b from-[#050914] via-[#091022] to-[#050914] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#f5c451]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Solo un adelanto del interior
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.1] text-[#faf7f0]">
              Dos láminas para que veas el nivel visual de la edición
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#cfc9bc]">
              El resto queda reservado dentro del PDF completo: son{' '}
              <strong className="font-semibold text-[#faf7f0]">
                16 láminas en fondo negro y dorado
              </strong>{' '}
              acompañadas por 13 páginas editoriales de lectura descansada,
              indicadores físicos y preguntas de repaso.
            </p>
            <p className="mt-4 text-sm text-[#b9b3a6]">
              Tocá cualquiera de las dos imágenes para verla en grande.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3">
              <WhatsAppButton href={WA_LINKS.general} size="lg" fullWidth>
                Quiero ver el libro completo
              </WhatsAppButton>
              <p className="text-sm text-[#b9b3a6]">
                Respuesta rápida por WhatsApp:{' '}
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

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-7 sm:gap-8">
              {firstPlate && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(firstPlate.id)}
                  className="group relative w-[245px] sm:w-[265px] -rotate-[2deg] hover:rotate-0 transition-transform duration-500 hover:-translate-y-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-[0_26px_64px_-16px_rgba(0,0,0,0.85)]">
                    <div className="aspect-[2/3] w-full bg-[#050914]">
                      <img
                        src={firstPlate.src}
                        alt={firstPlate.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#050914]/80 text-[#f5c451] backdrop-blur-sm">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#e7e2d7]">
                    <span className="font-mono text-[#f5c451] mr-2">
                      {firstPlate.code}
                    </span>
                    {firstPlate.title}
                  </p>
                </button>
              )}

              {secondPlate && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(secondPlate.id)}
                  className="group relative w-[245px] sm:w-[265px] sm:mt-14 rotate-[2deg] hover:rotate-0 transition-transform duration-500 hover:-translate-y-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-[0_26px_64px_-16px_rgba(0,0,0,0.85)]">
                    <div className="aspect-[2/3] w-full bg-[#050914]">
                      <img
                        src={secondPlate.src}
                        alt={secondPlate.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#050914]/80 text-[#f5c451] backdrop-blur-sm">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#e7e2d7]">
                    <span className="font-mono text-[#f5c451] mr-2">
                      {secondPlate.code}
                    </span>
                    {secondPlate.title}
                  </p>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
