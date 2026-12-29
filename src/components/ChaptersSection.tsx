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
      className="border-b border-white/10 bg-[#070c18] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
              Contenido completo
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
              Los 13 capítulos incluidos
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#cfc9bc]">
              Recorrido progresivo desde el núcleo termonuclear hasta la corona
              solar y el impacto del viento solar en la Tierra.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[#f5c451]/25 bg-[#050914]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={solarCutawayImg}
                  alt="Corte transversal ilustrado del Sol mostrando núcleo, zona radiativa, zona convectiva, fotosfera y corona"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-white/10 px-4 py-3 flex items-center justify-between text-xs text-[#cfc9bc]">
                <span>6 capas internas y atmosféricas</span>
                <span className="font-mono tabular-nums text-[#f5c451]">15.000.000 K</span>
              </div>
            </div>

            <div className="mt-7">
              <WhatsAppButton href={WA_LINKS.general} size="md" fullWidth>
                Pedir Anatomía Solar por WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Filtrar capítulos por tema"
              className="flex flex-wrap gap-2 pb-6 border-b border-white/10"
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
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#f5c451] text-[#050914] font-semibold'
                        : 'border border-white/15 bg-white/[0.03] text-[#d7d2c6] hover:border-[#f5c451]/50 hover:text-[#f5c451]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-white/10 border-b border-white/10">
              {visibleChapters.map((chapter) => (
                <article
                  key={chapter.number}
                  className="flex items-start justify-between gap-4 py-4 sm:py-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#f5c451] pt-0.5 shrink-0">
                      {chapter.number}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#faf7f0]">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#cfc9bc]">
                        {chapter.description}
                      </p>
                    </div>
                  </div>

                  {chapter.previewId ? (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(chapter.previewId!)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#f5c451]/35 bg-[#0b1326] px-3 py-1.5 text-xs font-medium text-[#f5c451] hover:bg-[#f5c451] hover:text-[#050914] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Ver lámina</span>
                    </button>
                  ) : (
                    <span className="text-xs font-mono uppercase tracking-[0.1em] text-[#8d877a] shrink-0 pt-1 hidden sm:inline">
                      {chapter.category}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
