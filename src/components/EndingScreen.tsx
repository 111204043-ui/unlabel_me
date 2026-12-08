import { EXHIBITION_CONTENT, FlowerId } from '../data/content';
import { FlowerSpecimen, LabelPhase } from './FlowerSpecimen';

interface EndingScreenProps {
  labelState: Record<FlowerId, [LabelPhase, LabelPhase]>;
  onRestart: () => void;
}

export function EndingScreen({ labelState, onRestart }: EndingScreenProps) {
  const { title, flowers, ending, artworkStatement, coreMessage } = EXHIBITION_CONTENT;

  return (
    <div className="min-h-screen w-full animate-fade-in-slow pb-20">
      {/* Minimalist Top Bar */}
      <header className="w-full border-b border-[#2A2622]/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
          <span className="font-serif-editorial text-lg tracking-[0.14em] text-[#2A2622] whitespace-nowrap shrink-0">
            {title}
          </span>
          <span className="font-sans-clean text-xs tracking-[0.14em] text-[#6C6359] tabular-nums whitespace-nowrap shrink-0">
            4 / 4 Blooming
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-10 sm:pt-14">
        {/* Complete Blooming Garden Panorama */}
        <section aria-label="The Complete Garden">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-end">
            {flowers.map((flower) => (
              <FlowerSpecimen
                key={flower.id}
                flower={flower}
                labelPhases={labelState[flower.id]}
                justBloomed={false}
                onPeelLabel={() => {}}
                compact
              />
            ))}
          </div>
        </section>

        {/* Hairline gallery divider */}
        <div className="w-28 h-px bg-[#2A2622]/15 mx-auto my-12 sm:my-16" aria-hidden="true" />

        {/* Ending Title & Subtitle */}
        <section aria-label="Closing Reflection" className="max-w-3xl mx-auto text-center">
          <h1 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.1em] text-[#2A2622] text-balance">
            {ending.title}
          </h1>
          <p className="mt-3 font-serif-editorial italic text-xl sm:text-2xl text-[#5F6D56]">
            {ending.subtitle}
          </p>

          {/* Exact Bilingual Ending Copy */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 text-left">
            <p className="font-serif-zh text-[15px] leading-[1.95] text-[#3A352F] whitespace-pre-line">
              {ending.zh}
            </p>
            <p className="font-serif-editorial text-[17px] leading-[1.8] text-[#4B443D] whitespace-pre-line">
              {ending.en}
            </p>
          </div>

          {/* Core Message Pull-Quote (hairline top & bottom dividers, no thick left bar) */}
          <blockquote className="mt-14 sm:mt-16 py-8 border-y border-[#2A2622]/12 max-w-2xl mx-auto text-center">
            <p className="font-serif-editorial italic text-xl sm:text-2xl leading-relaxed text-[#2A2622] whitespace-pre-line">
              {coreMessage.en}
            </p>
            <p className="mt-4 font-serif-zh text-[15px] leading-relaxed text-[#5C554E]">
              {coreMessage.zh}
            </p>
          </blockquote>

          {/* Artwork Statement Colophon */}
          <div className="mt-12 max-w-xl mx-auto text-center">
            <p className="font-serif-zh text-[13.5px] leading-[1.95] text-[#6C6359]">
              {artworkStatement.zh}
            </p>
          </div>

          {/* Restart Button */}
          <div className="mt-14">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center justify-center min-h-[46px] px-8 py-3 border border-[#2A2622]/35 bg-[#FAF7F0]/70 text-[#2A2622] font-sans-clean text-xs tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2A2622] hover:text-[#F5F1E9] hover:border-[#2A2622] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D7D63] cursor-pointer"
            >
              Restart · 重新開始
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
