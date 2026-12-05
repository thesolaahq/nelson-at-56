import { INITIAL_TRIBUTES } from '../data/monographData';

export function TributeFolio() {
  const solaaTribute = INITIAL_TRIBUTES[0];

  return (
    <section
      id="tributes"
      className="border-b border-[#242019] bg-[#0E0C09] py-16 lg:py-24"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-[#242019]">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D99B38]">
            05 · Birthday Dedication
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F3EDE2]">
            A Toast from the Solaa Team
          </h2>
        </div>

        <article className="mt-10 border border-[#2A241C] bg-[#12100D] p-8 sm:p-12 space-y-8">
          <blockquote className="font-serif italic text-2xl sm:text-3xl leading-[1.5] text-[#EAE2D4]">
            “{solaaTribute.message}”
          </blockquote>

          <div className="pt-6 border-t border-[#242019] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-mono text-[#D99B38] font-medium">
                — {solaaTribute.author}
              </p>
              <p className="mt-1 text-xs text-[#8E8475]">
                {solaaTribute.role}
              </p>
            </div>
            <p className="text-xs font-mono text-[#8E8475] tabular-nums">
              {solaaTribute.date}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
