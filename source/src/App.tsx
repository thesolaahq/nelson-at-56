import { useCallback, useState } from 'react';
import { AccessionModal } from './components/AccessionModal';
import { HeroExhibition } from './components/HeroExhibition';
import { IbiekaSanctuary } from './components/IbiekaSanctuary';
import { Navbar } from './components/Navbar';
import { NtmSolaaSection } from './components/NtmSolaaSection';
import { OdysseySection } from './components/OdysseySection';
import { SculptureGallery } from './components/SculptureGallery';
import { TributeFolio } from './components/TributeFolio';
import { SCULPTURAL_WORKS, type SculptureWork } from './data/monographData';

export default function App() {
  const [selectedWork, setSelectedWork] = useState<SculptureWork | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedWork) return;
      const idx = SCULPTURAL_WORKS.findIndex((w) => w.id === selectedWork.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % SCULPTURAL_WORKS.length
          : (idx - 1 + SCULPTURAL_WORKS.length) % SCULPTURAL_WORKS.length;
      setSelectedWork(SCULPTURAL_WORKS[nextIdx]);
    },
    [selectedWork]
  );

  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#F3EDE2] flex flex-col">
      <Navbar onExploreClick={() => scrollToSection('sculptures')} />

      <main className="flex-1">
        <HeroExhibition
          onExploreSculptures={() => scrollToSection('sculptures')}
          onReadOde={() => scrollToSection('odyssey')}
        />

        <OdysseySection />

        <SculptureGallery onSelectWork={(work) => setSelectedWork(work)} />

        <IbiekaSanctuary />

        <NtmSolaaSection />

        <TributeFolio />
      </main>

      <footer className="bg-[#080706] py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-serif text-xl text-[#F3EDE2]">
              Rev’d Canon Prof. Uyoyou Nelson Oghenefejiro Edewor
            </p>
            <p className="text-xs font-mono text-[#8E8475] tabular-nums">
              Birthday Festschrift · December 5 · Erawha-Owhe &amp; Abraka, Delta State
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#B7AEA0]">
            <a
              href="https://solaa.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D99B38] transition-colors underline underline-offset-4"
            >
              Solaa by NTM Technologies
            </a>
            <a
              href="#top"
              className="hover:text-[#F3EDE2] transition-colors"
            >
              Return to Top
            </a>
          </div>
        </div>
      </footer>

      <AccessionModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
