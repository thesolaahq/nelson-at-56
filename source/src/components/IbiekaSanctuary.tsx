import { useState } from 'react';
import { IBIEKA_DOMAINS } from '../data/monographData';
import { IbiekaGlyph } from './SculpturalPlates';

export function IbiekaSanctuary() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    IBIEKA_DOMAINS[0].id
  );

  const activeDomain =
    IBIEKA_DOMAINS.find((d) => d.id === selectedDomainId) ?? IBIEKA_DOMAINS[0];

  return (
    <section
      id="ibieka"
      className="border-b border-[#242019] bg-[#0F0D0A] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Ibie'ka Lexicon */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
              03 · Visual Lexicon &amp; Pulpit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EDE2]">
              The <em>Ibie’ka</em> Ideographic Grammar
            </h2>
            <p className="text-[15px] text-[#B7AEA0] leading-relaxed">
              Alongside his three-dimensional sculptures, Prof. Edewor devised{' '}
              <strong className="text-[#F3EDE2] font-medium">Ibie’ka</strong>—a
              living visual language of roughly one hundred pictographic and
              ideographic signs organized across human society, the physical
              environment, and the politics of crude oil.
            </p>

            {/* Register Selector */}
            <div className="pt-4 space-y-2" role="tablist" aria-label="Ibie'ka thematic registers">
              {IBIEKA_DOMAINS.map((domain) => {
                const isSelected = domain.id === selectedDomainId;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDomainId(domain.id)}
                    className={`w-full text-left px-5 py-4 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D99B38] bg-[#191510]'
                        : 'border-[#242019] bg-[#12100D] hover:border-[#3A3125]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-xl text-[#F3EDE2]">
                        {domain.title}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#D99B38]">
                        {domain.countLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#8E8475]">
                      {domain.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Glyphs & Inaugural Lecture Monument */}
          <div className="lg:col-span-7 space-y-8">
            <div className="border border-[#2A241C] bg-[#12100D] p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#242019]">
                <p className="font-mono text-xs uppercase tracking-widest text-[#D99B38]">
                  {activeDomain.countLabel}
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#F3EDE2]">
                  {activeDomain.title}
                </h3>
                <p className="mt-2 text-sm text-[#B7AEA0] leading-relaxed">
                  {activeDomain.description}
                </p>
              </div>

              <div className="divide-y divide-[#242019]">
                {activeDomain.glyphs.map((glyph) => (
                  <div
                    key={glyph.id}
                    className="py-4 first:pt-0 last:pb-0 flex items-start gap-5"
                  >
                    <IbiekaGlyph glyphId={glyph.id} />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="font-serif text-xl text-[#F3EDE2]">
                          {glyph.name}
                        </h4>
                        <span className="text-xs font-mono text-[#8E8475]">
                          · {glyph.element}
                        </span>
                      </div>
                      <p className="text-sm text-[#B7AEA0] leading-relaxed">
                        {glyph.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 119th Inaugural Lecture Plaque */}
            <div className="border border-[#2A241C] bg-[#14110D] p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#D99B38]">
                DELSU 119th Inaugural Lecture · February 5, 2026
              </p>
              <h3 className="mt-2 font-serif italic text-2xl sm:text-3xl text-[#F3EDE2] leading-snug">
                “Where God and Mortals Meet: Nelson Edewor’s Odyssey of
                Recontextualised Ivri Corpus in a Nation Soiled by Oil”
              </h3>
              <p className="mt-3 text-sm text-[#B7AEA0] leading-relaxed">
                Delivered at Delta State University, Abraka, this landmark
                address wove Christian theology of sacred craftsmanship with
                fearless ecological critique—affirming that authentic art
                confronts injustice while remaining an altar of grace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
