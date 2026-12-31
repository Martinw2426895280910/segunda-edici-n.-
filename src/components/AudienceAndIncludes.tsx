import { Check } from 'lucide-react';
import studyEditorImg from '../assets/images/study_editor_male_scene_1798565397397.jpg';
import {
  AUDIENCE_ITEMS,
  INCLUDE_ITEMS,
  WA_LINKS,
} from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

export function AudienceAndIncludes() {
  return (
    <section className="relative bg-[#050914] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-[#f5c451]/10 blur-3xl pointer-events-none"
              />
              <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={studyEditorImg}
                    alt="Editor científico revisando la guía visual de astronomía solar en una tablet bajo luz cálida"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm text-[#b9b3a6]">
                Pensada para leer con comodidad en celular, tablet, computadora o proyector.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              ¿Para quién es?
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-[#faf7f0]">
              Hecha para aprender y enseñar sin vueltas
            </h2>

            <div className="mt-8 space-y-6">
              {AUDIENCE_ITEMS.map((item) => (
                <div key={item.index}>
                  <h3 className="font-display text-lg font-semibold text-[#faf7f0]">
                    <span className="font-mono text-sm text-[#f5c451] mr-2.5">
                      {item.index}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] sm:text-base leading-relaxed text-[#cfc9bc]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <WhatsAppButton href={WA_LINKS.educator} variant="gold" size="md" fullWidth>
                Solicitar mi copia ahora
              </WhatsAppButton>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
              Todo en un único PDF de 30 páginas
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
              Lo que recibís apenas lo pedís
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8">
            {INCLUDE_ITEMS.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <Check className="h-5 w-5 text-[#f5c451] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#faf7f0]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#cfc9bc]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
