import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import solarCutawayImg from '../assets/images/solar_interior_cutaway_1798562275997.jpg';
import {
  CHAPTER_CATEGORIES,
  CHAPTERS,
  WA_LINKS,
  type ChapterCategory,
} from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

interface ChaptersSectionProps {
  onOpenLightbox: (id: string) => void;
}

export function ChaptersSection({ onOpenLightbox }: ChaptersSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ChapterCategory>('Todas');

  const visibleChapters =
    selectedCategory === 'Todas'
      ? CHAPTERS
      : CHAPTERS.filter((chapter) => chapter.category === selectedCategory);

  return (
    <section
      id="contenido"
      className="relative overflow-hidden bg-gradient-to-b from-[#050914] via-[#070d1c] to-[#050914] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Recorrido completo
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.1] text-[#faf7f0]">
              Los 13 capítulos que vas a explorar
            </h2>
            <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#cfc9bc]">
              Desde el núcleo termonuclear hasta la corona solar y el impacto
              del viento solar en la Tierra, explicado con rigor y lenguaje
              claro.
            </p>
            <div className="mt-7">
              <WhatsAppButton href={WA_LINKS.general} size="md" fullWidth>
                Pedir Anatomía Solar por WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-[#f5c451]/15 blur-3xl pointer-events-none"
              />
              <img
                src={solarCutawayImg}
                alt="Corte transversal ilustrado del Sol mostrando núcleo, zona radiativa, zona convectiva, fotosfera y corona"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="relative w-full rounded-2xl object-cover shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar capítulos por tema"
          className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-b border-white/10"
        >
          {CHAPTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`pb-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px ${
                  isActive
                    ? 'border-[#f5c451] text-[#f5c451]'
                    : 'border-transparent text-[#b9b3a6] hover:text-[#faf7f0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-7">
          {visibleChapters.map((chapter) => (
            <article key={chapter.number} className="flex items-start gap-4">
              <span className="font-mono text-sm font-semibold tabular-nums text-[#f5c451] pt-1 shrink-0">
                {chapter.number}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-[#faf7f0]">
                    {chapter.title}
                  </h3>
                  {chapter.previewId && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(chapter.previewId!)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#f5c451] underline underline-offset-4 hover:text-[#ffd875] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Ver adelanto</span>
                    </button>
                  )}
                </div>
                <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-[#cfc9bc]">
                  {chapter.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
