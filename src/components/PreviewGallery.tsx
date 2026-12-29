import { ZoomIn } from 'lucide-react';
import { PREVIEW_PLATES, WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

interface PreviewGalleryProps {
  onOpenLightbox: (id: string) => void;
}

export function PreviewGallery({ onOpenLightbox }: PreviewGalleryProps) {
  return (
    <section
      id="vista-previa"
      className="border-b border-white/10 bg-[#070c18] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
              Vista previa real del interior
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
              Mirá cómo se ve cada lámina por dentro
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#cfc9bc]">
              Tocá cualquier imagen para ampliarla. Cada capítulo combina una
              infografía limpia con su página de texto blanco legible sobre
              fondo oscuro.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#a9a395] shrink-0">
            5 de 16 láminas incluidas
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PREVIEW_PLATES.map((plate) => (
            <button
              key={plate.id}
              type="button"
              onClick={() => onOpenLightbox(plate.id)}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b1326] text-left transition-all duration-300 hover:border-[#f5c451]/60 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c451]"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#050914]">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#050914]/0 transition-colors duration-300 group-hover:bg-[#050914]/35 flex items-center justify-center"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#050914]/85 text-[#f5c451] opacity-0 transition-opacity duration-300 group-hover:opacity-100 border border-[#f5c451]/50">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="border-t border-white/10 px-3.5 py-3">
                <p className="font-mono text-xs tabular-nums text-[#f5c451]">
                  {plate.code}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#f4f1ea] leading-snug">
                  {plate.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <WhatsAppButton href={WA_LINKS.general} size="lg" fullWidth>
            Quiero el PDF completo en mi WhatsApp
          </WhatsAppButton>
          <p className="text-sm text-[#b9b3a6]">
            Respuesta rápida directa por WhatsApp:{' '}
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
    </section>
  );
}
