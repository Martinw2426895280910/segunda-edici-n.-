import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WA_LINKS, type GalleryItem } from '../data/bookData';
import { WhatsAppButton } from './WhatsAppButton';

interface LightboxModalProps {
  items: GalleryItem[];
  activeId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function LightboxModal({
  items,
  activeId,
  onClose,
  onSelect,
}: LightboxModalProps) {
  const activeIndex = activeId ? items.findIndex((item) => item.id === activeId) : -1;
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const next = items[(activeIndex + 1) % items.length];
        onSelect(next.id);
      } else if (event.key === 'ArrowLeft') {
        const prev = items[(activeIndex - 1 + items.length) % items.length];
        onSelect(prev.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, activeIndex, items, onClose, onSelect]);

  if (!activeItem) return null;

  const goPrev = () => {
    const prev = items[(activeIndex - 1 + items.length) % items.length];
    onSelect(prev.id);
  };

  const goNext = () => {
    const next = items[(activeIndex + 1) % items.length];
    onSelect(next.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060d]/92 p-4 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#091022] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#f5c451]">
              {activeItem.code} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="truncate font-display text-base sm:text-lg font-semibold text-[#faf7f0]">
              {activeItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista ampliada"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#050914] p-3 sm:p-5">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            referrerPolicy="no-referrer"
            className="max-h-[62vh] w-auto rounded-lg object-contain"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Imagen anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050914]/85 text-[#f4f1ea] hover:border-[#f5c451] hover:text-[#f5c451] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Imagen siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050914]/85 text-[#f4f1ea] hover:border-[#f5c451] hover:text-[#f5c451] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 px-4 py-4 sm:px-6">
          <p className="text-sm leading-relaxed text-[#cfc9bc] max-w-xl">
            {activeItem.caption}
          </p>
          <WhatsAppButton href={WA_LINKS.general} size="sm" className="shrink-0">
            Solicitar PDF
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
