import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import studyClassroomImg from '../assets/images/study_classroom_scene_1798562275513.jpg';
import {
  AUDIENCE_ITEMS,
  INCLUDE_ITEMS,
  WA_LINKS,
} from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

const AUDIENCE_ICONS = [GraduationCap, BookOpen, Sparkles];

export function AudienceAndIncludes() {
  return (
    <section className="border-b border-white/10 bg-[#050914] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
              ¿Para quién es esta guía?
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
              Diseñada para aprender y enseñar sin vueltas
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              {AUDIENCE_ITEMS.map((item, idx) => {
                const Icon = AUDIENCE_ICONS[idx] ?? Sparkles;
                return (
                  <div key={item.index} className="flex gap-4 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f5c451]/30 bg-[#0b1326] text-[#f5c451]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-[#f5c451]">
                          {item.index}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#faf7f0]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#cfc9bc]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <WhatsAppButton href={WA_LINKS.educator} variant="gold" size="md" fullWidth>
                Solicitar mi copia ahora
              </WhatsAppButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#091022]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={studyClassroomImg}
                  alt="Investigadora estudiando una guía visual de astronomía solar en una tablet bajo luz cálida"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-white/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-sm font-medium text-[#f4f1ea]">
                  Lectura cómoda en celular, tablet, PC o proyector
                </p>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#f5c451] shrink-0">
                  Alto contraste
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
              Qué incluye tu descarga
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
              Todo en un único PDF de 30 páginas
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 border-t border-white/10">
            {INCLUDE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-white/10 py-6"
              >
                <div className="max-w-md">
                  <h3 className="font-display text-lg font-semibold text-[#faf7f0]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#cfc9bc]">
                    {item.description}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#f5c451] shrink-0 sm:pt-1">
                  {item.metric}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
