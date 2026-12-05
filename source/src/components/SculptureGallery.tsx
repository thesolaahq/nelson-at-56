import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  SCULPTURAL_WORKS,
  type SculptureCategory,
  type SculptureWork,
} from '../data/monographData';
import { SculpturalPlate } from './SculpturalPlates';

interface SculptureGalleryProps {
  onSelectWork: (work: SculptureWork) => void;
}

const FILTER_OPTIONS: { id: SculptureCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'ivri-oil', label: 'Ivri & Oil Formalism' },
  { id: 'wood-bronze', label: 'Wood & Bronze' },
  { id: 'ritual-performance', label: 'Ritual & Performance' },
];

export function SculptureGallery({ onSelectWork }: SculptureGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<SculptureCategory>('all');

  const filteredWorks =
    activeFilter === 'all'
      ? SCULPTURAL_WORKS
      : SCULPTURAL_WORKS.filter((w) => w.category === activeFilter);

  return (
    <section
      id="sculptures"
      className="border-b border-[#242019] bg-[#0B0A08] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#242019]">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
              02 · Retrospective Catalogue Raisonné
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F3EDE2]">
              Monuments of Timber, Mortar &amp; Bronze
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B7AEA0] max-w-2xl">
              Selected sculptural works and installations from 1997 to 2011.
              Select any exhibition plate to open its full curatorial accession
              folio.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter sculptures by curatorial series"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#14120E] border border-[#26211A] self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D99B38] text-[#0B0A08] font-semibold'
                      : 'text-[#B7AEA0] hover:text-[#F3EDE2]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work, index) => {
            const isLead = index === 0 && activeFilter === 'all';
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work)}
                className={`group text-left border border-[#242019] bg-[#12100D] hover:border-[#D99B38]/70 transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B38] ${
                  isLead ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#0E0C09] border-b border-[#242019] ${
                    isLead
                      ? 'lg:col-span-6 lg:border-b-0 lg:border-r aspect-[4/4.3] lg:aspect-auto'
                      : 'aspect-[4/4.4]'
                  }`}
                >
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
                    <SculpturalPlate variant={work.plateVariant} />
                  </div>
                </div>

                <div
                  className={`p-6 flex flex-col justify-between gap-5 flex-1 ${
                    isLead ? 'lg:col-span-6 lg:p-8' : ''
                  }`}
                >
                  <div>
                    {/* Unboxed Typographic Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#8E8475] tabular-nums">
                      <span className="text-[#D99B38]">{work.accession}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.dimensions}</span>
                    </div>

                    <h3
                      className={`mt-3 font-serif font-medium text-[#F3EDE2] group-hover:text-[#D99B38] transition-colors ${
                        isLead ? 'text-3xl sm:text-4xl' : 'text-2xl'
                      }`}
                    >
                      {work.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#A89F91]">
                      {work.medium}
                    </p>

                    <p className="mt-4 font-serif italic text-lg text-[#DDD4C5] leading-relaxed">
                      “{work.poeticCouplet}”
                    </p>

                    {isLead && (
                      <p className="mt-4 text-sm text-[#B7AEA0] leading-relaxed">
                        {work.curatorialNote}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#242019] flex items-center justify-between text-xs font-medium text-[#D99B38]">
                    <span>{work.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      Inspect Plate
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
