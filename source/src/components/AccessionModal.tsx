import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SculptureWork } from '../data/monographData';
import { SculpturalPlate } from './SculpturalPlates';

interface AccessionModalProps {
  work: SculptureWork | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function AccessionModal({
  work,
  onClose,
  onNavigate,
}: AccessionModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [work?.id]);

  useEffect(() => {
    if (!work) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [work, onClose, onNavigate]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="accession-modal-title"
      className="fixed inset-0 z-50 bg-[#070605]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl bg-[#110F0C] border border-[#2F281F] my-auto">
        {/* Top Modal Utility Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#242019]">
          <div className="flex items-center gap-3 text-xs font-mono text-[#D99B38] tabular-nums">
            <span>{work.accession}</span>
            <span aria-hidden="true" className="text-[#5A5144]">
              /
            </span>
            <span className="text-[#B7AEA0]">{work.categoryLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#2E271E] text-[#EAE2D4] hover:border-[#D99B38] hover:text-[#D99B38] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" />
                  <span>Reset View</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Inspect Form</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close accession plate"
              className="p-2 text-[#B7AEA0] hover:text-[#F3EDE2] hover:bg-[#1E1A14] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main 2-Column Accession View */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-[#0B0A08] border-b lg:border-b-0 lg:border-r border-[#242019] overflow-hidden flex items-center justify-center p-4 sm:p-6">
            <div
              className={`w-full max-w-sm aspect-[4/4.8] transition-transform duration-300 ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            >
              <SculpturalPlate variant={work.plateVariant} />
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <h2
                  id="accession-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EDE2]"
                >
                  {work.title}
                </h2>
                <p className="mt-3 font-serif italic text-xl text-[#D99B38] leading-snug">
                  “{work.poeticCouplet}”
                </p>
              </div>

              {/* Museum Accession Metadata Table */}
              <dl className="divide-y divide-[#242019] border-y border-[#242019] text-sm">
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#8E8475]">
                    Artist
                  </dt>
                  <dd className="col-span-2 text-[#F3EDE2]">
                    Prof. U.N.O. Edewor (b. Dec 5, Nigeria)
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#8E8475]">
                    Date
                  </dt>
                  <dd className="col-span-2 text-[#F3EDE2] tabular-nums">
                    {work.year}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#8E8475]">
                    Medium
                  </dt>
                  <dd className="col-span-2 text-[#C9C0B1]">{work.medium}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#8E8475]">
                    Dimensions
                  </dt>
                  <dd className="col-span-2 text-[#C9C0B1] tabular-nums">
                    {work.dimensions}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#8E8475]">
                    Provenance
                  </dt>
                  <dd className="col-span-2 text-[#C9C0B1]">
                    {work.provenance}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3 text-sm text-[#B7AEA0] leading-relaxed">
                <p>{work.curatorialNote}</p>
                <p className="text-[#9E9587]">{work.formalAnalysis}</p>
              </div>
            </div>

            {/* Prev / Next Navigation */}
            <div className="pt-4 border-t border-[#242019] flex items-center justify-between">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9C0B1] hover:text-[#D99B38] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Work</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9C0B1] hover:text-[#D99B38] transition-colors cursor-pointer"
              >
                <span>Next Work</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
