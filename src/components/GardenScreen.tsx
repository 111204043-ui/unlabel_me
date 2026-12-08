import { EXHIBITION_CONTENT, FlowerId } from '../data/content';
import { FlowerSpecimen, LabelPhase } from './FlowerSpecimen';

interface GardenScreenProps {
  labelState: Record<FlowerId, [LabelPhase, LabelPhase]>;
  justBloomedMap: Record<FlowerId, boolean>;
  onPeelLabel: (flowerId: FlowerId, labelIndex: 0 | 1) => void;
  onProceedToEnding: () => void;
  onRestart: () => void;
}

export function GardenScreen({
  labelState,
  justBloomedMap,
  onPeelLabel,
  onProceedToEnding,
  onRestart,
}: GardenScreenProps) {
  const { title, flowers } = EXHIBITION_CONTENT;

  const bloomedCount = flowers.filter(
    (f) => labelState[f.id][0] !== 'attached' && labelState[f.id][1] !== 'attached',
  ).length;

  const allFallen = flowers.every(
    (f) => labelState[f.id][0] === 'fallen' && labelState[f.id][1] === 'fallen',
  );

  const hasInteracted = flowers.some(
    (f) => labelState[f.id][0] !== 'attached' || labelState[f.id][1] !== 'attached',
  );

  return (
    <div className="min-h-screen w-full flex flex-col justify-between animate-fade-in-slow pb-16">
      {/* Minimalist Gallery Top Bar */}
      <header className="w-full border-b border-[#2A2622]/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={onRestart}
            className="font-serif-editorial text-lg tracking-[0.14em] text-[#2A2622] hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            {title}
          </button>

          <div className="flex items-center gap-6 shrink-0">
            <span className="font-sans-clean text-xs tracking-[0.14em] text-[#6C6359] tabular-nums whitespace-nowrap shrink-0">
              {bloomedCount} / 4 Blooming
            </span>

            {hasInteracted && (
              <button
                type="button"
                onClick={onRestart}
                className="font-sans-clean text-xs tracking-[0.12em] text-[#7D7469] hover:text-[#2A2622] underline underline-offset-4 decoration-[#2A2622]/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Garden Exhibition Floor */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 flex flex-col justify-center">
        {/* Quiet Bilingual Prompt */}
        <div className="text-center mb-6 sm:mb-10 min-h-[28px]">
          {allFallen ? (
            <button
              type="button"
              onClick={onProceedToEnding}
              className="font-serif-editorial italic text-base sm:text-lg text-[#4E5D46] hover:text-[#2A2622] transition-colors underline underline-offset-4 decoration-[#6D7D63]/40 cursor-pointer animate-fade-in-slow"
            >
              All four flowers are blooming · Continue
            </button>
          ) : (
            <p className="font-serif-zh text-xs sm:text-[13px] tracking-[0.1em] text-[#7D7469]">
              輕觸花朵上的標籤將其移除
              <span className="mx-2 text-[#B8AE9E]" aria-hidden="true">
                ·
              </span>
              <span className="font-serif-editorial italic text-sm tracking-wide">
                Click each label to remove it
              </span>
            </p>
          )}
        </div>

        {/* Four Botanical Specimens Grid */}
        <section
          aria-label="Interactive Botanical Garden"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 lg:gap-x-4 items-end"
        >
          {flowers.map((flower) => (
            <FlowerSpecimen
              key={flower.id}
              flower={flower}
              labelPhases={labelState[flower.id]}
              justBloomed={justBloomedMap[flower.id]}
              onPeelLabel={onPeelLabel}
            />
          ))}
        </section>
      </main>
    </div>
  );
}
