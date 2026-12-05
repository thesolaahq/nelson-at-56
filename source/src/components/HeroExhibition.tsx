import { ArrowDownRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  AGE_RIDDLE_LABEL,
  CELEBRATION_DATE_DISPLAY,
  PORTRAIT_IMAGE_PATH,
} from '../data/monographData';

interface HeroExhibitionProps {
  onExploreSculptures: () => void;
  onReadOde: () => void;
}

export function HeroExhibition({
  onExploreSculptures,
  onReadOde,
}: HeroExhibitionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative border-b border-[#242019] bg-[#0B0A08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Monument */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#D99B38] mb-5">
                Festschrift Monograph · December 5 Solstice · {CELEBRATION_DATE_DISPLAY}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] leading-[1.06] font-medium text-[#F3EDE2] tracking-tight">
                Where Bronze, Timber &amp; Living Code Meet
              </h1>

              <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#C9C0B1] max-w-2xl leading-relaxed">
                A dramatic birthday exhibition &amp; poetic tribute to{' '}
                <span className="text-[#F3EDE2] not-italic font-medium">
                  Rev’d Canon Prof. Uyoyou Nelson Oghenefejiro Edewor
                </span>{' '}
                — whose age remains an unwritten riddle in bronze and teak.
              </p>

              <div className="mt-8 pt-6 border-t border-[#242019] max-w-xl">
                <p className="text-[15px] sm:text-base text-[#B7AEA0] leading-relaxed">
                  Sculptor of the recontextualised <em>Ivri</em> corpus, custodian
                  of Niger Delta formalism at Delta State University, Abraka, and
                  visionary Chairman of NTM Technologies Limited—architects of{' '}
                  <a
                    href="https://solaa.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D99B38] underline underline-offset-4 hover:text-[#F0C878] transition-colors"
                  >
                    solaa.app
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreSculptures}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#D99B38] text-[#0B0A08] text-sm font-semibold tracking-wide hover:bg-[#E7AD50] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B38]"
              >
                <span>Enter the Exhibition</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onReadOde}
                className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#363026] bg-[#14120E] text-[#F3EDE2] text-sm font-medium hover:border-[#D99B38] hover:text-[#D99B38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B38]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read the Birthday Ode</span>
              </button>
            </div>
          </motion.div>

          {/* Right Framed Portrait Plate */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col border border-[#2A241C] bg-[#12100D]"
          >
            <div className="relative flex-1 min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#181511]">
              {!imgError ? (
                <img
                  src={PORTRAIT_IMAGE_PATH}
                  alt="Rev'd Canon Professor Uyoyou Nelson Oghenefejiro Edewor smiling in an indigo and burnt-ochre patterned shirt"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#1B1712] to-[#0E0C0A]">
                  <span className="font-serif text-4xl text-[#D99B38]">U.N.O.E</span>
                  <span className="mt-2 text-xs font-mono uppercase tracking-widest text-[#B7AEA0]">
                    Prof. Nelson Edewor · Portrait Plate
                  </span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0A08]/95 via-[#0B0A08]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D99B38]">
                    Plate I · Jubilee Portrait
                  </p>
                  <p className="font-serif text-lg text-[#F3EDE2]">
                    Prof. Nelson Edewor
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#C9C0B1]">
                  {AGE_RIDDLE_LABEL}
                </span>
              </div>
            </div>
            <figcaption className="px-5 py-3.5 border-t border-[#242019] text-xs font-serif italic text-[#A89F91]">
              Fig. 01 — Sculptor, Art Historian, Clergyman &amp; Chairman of NTM Technologies Limited.
            </figcaption>
          </motion.figure>
        </div>

        {/* Full-Width 4-Column Monograph Ledger Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-[#242019] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
              Nativity &amp; Riddle
            </p>
            <p className="mt-1.5 font-serif text-lg text-[#F3EDE2]">
              Dec 05 · Erawha-Owhe (Year Undisclosed)
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
              Chair &amp; Scholarship
            </p>
            <p className="mt-1.5 font-serif text-lg text-[#F3EDE2]">
              DELSU Abraka · SOAS Fellow
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
              119th Inaugural Lecture
            </p>
            <p className="mt-1.5 font-serif text-lg text-[#F3EDE2] tabular-nums">
              Feb 05, 2026 · Abraka
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#8E8475]">
              Technology &amp; Stewardship
            </p>
            <p className="mt-1.5 font-serif text-lg text-[#F3EDE2]">
              Chairman, NTM Tech · Solaa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
