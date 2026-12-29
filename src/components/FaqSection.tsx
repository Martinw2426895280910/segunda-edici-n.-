import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, WA_LINKS } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="preguntas"
      className="border-b border-white/10 bg-[#070c18] py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5c451]">
            Preguntas frecuentes
          </p>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#faf7f0]">
            Despejá tus dudas antes de pedirlo
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#f5c451] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c451]"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#faf7f0]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#f5c451] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="pb-5 pr-8">
                    <p className="text-sm sm:text-base leading-relaxed text-[#cfc9bc]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <WhatsAppButton href={WA_LINKS.inquiry} variant="gold" size="md" fullWidth>
            Hacer una consulta por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
