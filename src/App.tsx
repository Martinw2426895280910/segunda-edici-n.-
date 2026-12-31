import { useState } from 'react';
import { AudienceAndIncludes } from './components/AudienceAndIncludes';
import { BonusAndAuthor } from './components/BonusAndAuthor';
import { ChaptersSection } from './components/ChaptersSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { PreviewGallery } from './components/PreviewGallery';
import { TopBar } from './components/TopBar';
import { WorkbooksGiftSection } from './components/WorkbooksGiftSection';
import { ALL_LIGHTBOX_ITEMS } from './data/bookData';

export default function App() {
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#050914] text-[#f4f1ea]">
      <TopBar />
      <main>
        <HeroSection onOpenLightbox={setActiveLightboxId} />
        <PreviewGallery onOpenLightbox={setActiveLightboxId} />
        <AudienceAndIncludes />
        <ChaptersSection onOpenLightbox={setActiveLightboxId} />
        <WorkbooksGiftSection />
        <BonusAndAuthor />
        <FaqSection />
        <FinalCtaFooter />
      </main>
      <LightboxModal
        items={ALL_LIGHTBOX_ITEMS}
        activeId={activeLightboxId}
        onClose={() => setActiveLightboxId(null)}
        onSelect={setActiveLightboxId}
      />
    </div>
  );
}
