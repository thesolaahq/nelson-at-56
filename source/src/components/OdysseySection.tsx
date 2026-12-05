import { useState } from 'react';
import {
  BIRTHDAY_POEM_CANTOS,
  MONOGRAPH_PROSE_SECTIONS,
} from '../data/monographData';

export function OdysseySection() {
  const [mode, setMode] = useState<'poem' | 'essay'>('poem');

  return (
    <section
      id="odyssey"
      className="border-b border-[#242019] bg-[#0E0C09] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#242019]">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
              01 · The Birthday Canticle &amp; Monograph
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F3EDE2]">
              An Odyssey in Five Cantos
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Reading mode"
            className="inline-flex items-center p-1 bg-[#171410] border border-[#29231B] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'poem'}
              onClick={() => setMode('poem')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'poem'
                  ? 'bg-[#D99B38] text-[#0B0A08] font-semibold'
                  : 'text-[#B7AEA0] hover:text-[#F3EDE2]'
              }`}
            >
              The Birthday Ode
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'essay'}
              onClick={() => setMode('essay')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'essay'
                  ? 'bg-[#D99B38] text-[#0B0A08] font-semibold'
                  : 'text-[#B7AEA0] hover:text-[#F3EDE2]'
              }`}
            >
              Curatorial Biography
            </button>
          </div>
        </div>

        {/* 70 / 30 Asymmetric Reading Canvas with Margin Notes */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            {mode === 'poem' ? (
              <div className="space-y-12 max-w-2xl">
                {BIRTHDAY_POEM_CANTOS.map((canto, idx) => (
                  <article key={canto.numeral} className="space-y-4">
                    <div className="flex items-baseline gap-3 text-xs font-mono uppercase tracking-widest text-[#D99B38]">
                      <span>Canto {canto.numeral}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B7AEA0]">{canto.title}</span>
                    </div>
                    <div
                      className={`font-serif text-xl sm:text-[1.4rem] leading-[1.7] text-[#EAE2D4] space-y-1.5 ${
                        idx === 0 ? 'editorial-drop-cap' : ''
                      }`}
                    >
                      {canto.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-10 max-w-2xl">
                {MONOGRAPH_PROSE_SECTIONS.map((sec, idx) => (
                  <article key={sec.heading} className="space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EDE2]">
                      {sec.heading}
                    </h3>
                    <p
                      className={`text-[15px] sm:text-base leading-[1.8] text-[#C9C0B1] ${
                        idx === 0 ? 'editorial-drop-cap' : ''
                      }`}
                    >
                      {sec.body}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right 30% Margin Sidebar: Archival Citations & Pull Quote */}
          <aside className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-l border-[#242019] pt-8 lg:pt-0 lg:pl-8">
            <div className="py-6 border-y border-[#2A241C]">
              <blockquote className="font-serif italic text-2xl leading-snug text-[#F3EDE2]">
                “Where God and Mortals Meet: Nelson Edewor’s Odyssey of
                Recontextualised Ivri Corpus in a Nation Soiled by Oil.”
              </blockquote>
              <p className="mt-3 text-xs font-mono uppercase tracking-widest text-[#D99B38]">
                119th DELSU Inaugural Lecture · Feb 5, 2026
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
                  Note 01 · Sacred Lineage
                </p>
                <p className="mt-1.5 text-[#B7AEA0] leading-relaxed">
                  In his inaugural address, Prof. Edewor invoked Exodus’s master
                  artisans <em>Bezalel</em> and <em>Oholiab</em> to frame
                  sculpture as both divine endowment and civic prophecy.
                </p>
              </div>

              <div className="pt-4 border-t border-[#242019]">
                <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
                  Note 02 · Woodcarving Scholarship
                </p>
                <p className="mt-1.5 text-[#B7AEA0] leading-relaxed">
                  Beyond the studio, his research preserves Nigerian artistic
                  lineages—documenting the traditional carving mastery of Lamidi
                  Olonade Fakeye and elevating public sculpture standards.
                </p>
              </div>

              <div className="pt-4 border-t border-[#242019]">
                <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
                  Note 03 · SOAS, University of London
                </p>
                <p className="mt-1.5 text-[#B7AEA0] leading-relaxed">
                  Postdoctoral Associate Fellow bridging Niger Delta visual
                  historiography with international art-historical discourse.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
