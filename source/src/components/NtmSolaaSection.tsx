import { ArrowUpRight, CheckCircle2, Compass, Library, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface SolaaPillar {
  id: string;
  title: string;
  role: string;
  summary: string;
  principle: string;
}

const SOLAA_PILLARS: SolaaPillar[] = [
  {
    id: 'prof-solaa',
    title: 'Professor Solaa',
    role: 'Research Director Agent',
    summary:
      'Directs the end-to-end research pipeline—structuring investigation plans, orchestrating qualitative and quantitative synthesis, and shaping manuscripts and academic diagrams.',
    principle: 'Translates complex empirical inquiry into transparent, rigorous scholarship.',
  },
  {
    id: 'dr-nonso',
    title: 'Dr. Nonso',
    role: 'The Librarian · Literature & Verification',
    summary:
      'Curates and verifies scholarly sources across hundreds of millions of indexed academic records, helping researchers discover authoritative works without fabricated citations.',
    principle: 'Every citation anchored to real, verifiable Digital Object Identifiers (DOIs).',
  },
  {
    id: 'governance',
    title: 'Code-Level Integrity',
    role: 'Retracted-Paper Filtering & Institutional Trust',
    summary:
      'Enforces academic governance directly in software—screening out retracted literature and upholding institutional standards at the architectural layer.',
    principle: 'Bridging compliance gaps through engineered truth rather than slogans.',
  },
];

export function NtmSolaaSection() {
  const [selectedPillar, setSelectedPillar] = useState<string>('prof-solaa');
  const active =
    SOLAA_PILLARS.find((p) => p.id === selectedPillar) ?? SOLAA_PILLARS[0];

  return (
    <section
      id="solaa-ntm"
      className="border-b border-[#242019] bg-[#0B0A08] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
              04 · Chairman of NTM Technologies Limited
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F3EDE2] leading-[1.1]">
              The Sculptor’s Hand Inside Living Code
            </h2>
            <p className="font-serif italic text-xl text-[#C9C0B1]">
              From monumental timber in Abraka to an autonomous virtual research
              department at{' '}
              <span className="text-[#F3EDE2] not-italic">solaa.app</span>.
            </p>

            <div className="space-y-4 text-[15px] sm:text-base text-[#B7AEA0] leading-relaxed">
              <p>
                Twenty-five years after carving <em>African Scholar</em> in 2001,
                Professor Nelson Edewor asked a sculptor’s question in a digital
                age: what monument protects the integrity of African scholarship
                when speed threatens depth?
              </p>
              <p>
                As Chairman of <strong className="text-[#F3EDE2] font-medium">NTM Technologies Limited</strong>{' '}
                in Abraka, Delta State, he helped shepherd{' '}
                <strong className="text-[#F3EDE2] font-medium">Solaa</strong>{' '}
                (<em>Scholar Organization, Learning Assistance, and Automation</em>)
                into existence—an end-to-end research sanctuary built for students,
                academics, and serious investigators.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="https://solaa.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D99B38] text-[#0B0A08] text-sm font-semibold hover:bg-[#E7AD50] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Visit Solaa Platform</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-xs font-mono text-[#8E8475]">
                NTM Technologies Ltd · Abraka, Delta State
              </span>
            </div>
          </div>

          {/* Right Interactive Solaa Architectural Monograph */}
          <div className="lg:col-span-6 border border-[#2A241C] bg-[#12100D] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#242019]">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
                  Virtual Research Department
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#F3EDE2]">
                  Architecture of Solaa
                </h3>
              </div>
              <span className="font-mono text-xs text-[#8E8475]">
                solaa.app
              </span>
            </div>

            {/* Interactive Pillar Tabs */}
            <div
              role="tablist"
              aria-label="Solaa virtual research pillars"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {SOLAA_PILLARS.map((pillar) => {
                const isSelected = pillar.id === selectedPillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPillar(pillar.id)}
                    className={`px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D99B38] bg-[#1E1912] text-[#F3EDE2]'
                        : 'border-[#242019] bg-[#16130F] text-[#B7AEA0] hover:border-[#3D3428] hover:text-[#F3EDE2]'
                    }`}
                  >
                    <span className="block text-xs font-semibold truncate">
                      {pillar.title}
                    </span>
                    <span className="block mt-0.5 text-[11px] font-mono text-[#8E8475] truncate">
                      {pillar.id === 'prof-solaa'
                        ? 'Research Director'
                        : pillar.id === 'dr-nonso'
                        ? 'The Librarian'
                        : 'Governance'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Detail */}
            <div className="p-5 bg-[#171410] border border-[#242019] space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-serif text-2xl text-[#F3EDE2]">
                    {active.title}
                  </h4>
                  <p className="text-xs font-mono text-[#D99B38] mt-1">
                    {active.role}
                  </p>
                </div>
                {active.id === 'prof-solaa' && (
                  <Compass className="w-5 h-5 text-[#D99B38] shrink-0" />
                )}
                {active.id === 'dr-nonso' && (
                  <Library className="w-5 h-5 text-[#D99B38] shrink-0" />
                )}
                {active.id === 'governance' && (
                  <ShieldCheck className="w-5 h-5 text-[#D99B38] shrink-0" />
                )}
              </div>

              <p className="text-sm text-[#C9C0B1] leading-relaxed">
                {active.summary}
              </p>

              <div className="pt-3 border-t border-[#242019] flex items-start gap-2.5 text-xs text-[#EAE2D4]">
                <CheckCircle2 className="w-4 h-4 text-[#D99B38] shrink-0 mt-0.5" />
                <span>{active.principle}</span>
              </div>
            </div>

            {/* Unboxed Key Commitments */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="pt-3 border-t border-[#242019]">
                <dt className="font-mono uppercase tracking-wider text-[#8E8475]">
                  Verification
                </dt>
                <dd className="mt-1 text-[#F3EDE2] font-medium">
                  Real DOI Grounding
                </dd>
              </div>
              <div className="pt-3 border-t border-[#242019]">
                <dt className="font-mono uppercase tracking-wider text-[#8E8475]">
                  Safeguard
                </dt>
                <dd className="mt-1 text-[#F3EDE2] font-medium">
                  Retracted-Paper Filter
                </dd>
              </div>
              <div className="pt-3 border-t border-[#242019]">
                <dt className="font-mono uppercase tracking-wider text-[#8E8475]">
                  Ethos
                </dt>
                <dd className="mt-1 text-[#F3EDE2] font-medium">
                  Code-Level Governance
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
