import { FlowerContent } from '../data/content';
import { BotanicalIllustration } from './flowers/BotanicalIllustration';

export type LabelPhase = 'attached' | 'peeling' | 'fallen';

interface FlowerSpecimenProps {
  flower: FlowerContent;
  labelPhases: [LabelPhase, LabelPhase];
  justBloomed: boolean;
  onPeelLabel: (flowerId: FlowerContent['id'], labelIndex: 0 | 1) => void;
  compact?: boolean;
}

export function FlowerSpecimen({
  flower,
  labelPhases,
  justBloomed,
  onPeelLabel,
  compact = false,
}: FlowerSpecimenProps) {
  const removedCount = labelPhases.filter((phase) => phase !== 'attached').length;
  const isBlooming = removedCount === 2;

  return (
    <article
      className={`relative flex flex-col items-center justify-between transition-opacity duration-700 ${
        compact ? 'py-2' : 'py-4 px-2'
      }`}
      aria-label={`${flower.name.en} (${flower.name.zh})`}
    >
      {/* Specimen visual stage */}
      <div
        className={`relative w-full mx-auto flex items-center justify-center ${
          compact ? 'max-w-[230px] h-[270px]' : 'max-w-[280px] h-[340px]'
        }`}
      >
        {/* Custom SVG botanical illustration */}
        <BotanicalIllustration
          id={flower.id}
          removedCount={removedCount}
          justBloomed={justBloomed}
        />

        {/* Negative Clickable Paper Labels (Attached or Peeling) */}
        {!compact &&
          ([0, 1] as const).map((idx) => {
            const phase = labelPhases[idx];
            if (phase === 'fallen') return null;

            const label = flower.negativeLabels[idx];
            const isLeft = idx === 0;
            const positionClasses = isLeft
              ? 'top-[13%] left-0 -rotate-3'
              : 'top-[33%] right-0 rotate-3';
            const peelAnimClass =
              phase === 'peeling'
                ? isLeft
                  ? 'animate-peel-left'
                  : 'animate-peel-right'
                : '';

            return (
              <button
                key={`neg-${idx}`}
                type="button"
                disabled={phase !== 'attached'}
                onClick={() => onPeelLabel(flower.id, idx)}
                aria-label={`Remove label: ${label.en} ${label.zh}`}
                className={`group absolute z-20 ${positionClasses} ${peelAnimClass} paper-tag-surface min-h-[44px] max-w-[152px] px-3 py-2 text-left rounded-[2px] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D7D63]`}
              >
                {/* Small archival paper tape strip at top */}
                <span
                  aria-hidden="true"
                  className={`block w-7 h-2 mx-auto -mt-3 mb-1.5 bg-[#DFD6C3]/80 border border-[#C5B9A2]/50 ${
                    isLeft ? '-rotate-2' : 'rotate-2'
                  }`}
                />
                {/* Subtle lifted corner cue on hover */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-gradient-to-tl from-[#D5CBB8] to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <span className="block font-serif-zh text-[13px] leading-snug text-[#2A2622] tracking-wide">
                  {label.zh}
                </span>
                <span className="block font-serif-editorial italic text-[12px] leading-tight text-[#6C6359] mt-0.5">
                  {label.en}
                </span>
              </button>
            );
          })}

        {/* Revealed Positive Hanging Paper Tags */}
        {([0, 1] as const).map((idx) => {
          const phase = labelPhases[idx];
          if (phase !== 'fallen') return null;

          const positive = flower.positiveLabels[idx];
          const isLeft = idx === 0;
          const hangPosition = compact
            ? isLeft
              ? 'bottom-[14%] -left-1'
              : 'bottom-[20%] -right-1'
            : isLeft
              ? 'top-[47%] left-0'
              : 'top-[53%] right-0';

          return (
            <div
              key={`pos-${idx}`}
              className={`absolute z-10 ${hangPosition} animate-positive-tag pointer-events-none`}
            >
              {/* Hanging thread & eyelet */}
              <div className="flex flex-col items-center">
                <svg
                  width="12"
                  height={compact ? '20' : '28'}
                  viewBox="0 0 12 28"
                  className="text-[#8B8174]"
                  aria-hidden="true"
                >
                  <line
                    x1="6"
                    y1="0"
                    x2="6"
                    y2="24"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    className="tag-thread-line"
                  />
                  <circle
                    cx="6"
                    cy="25"
                    r="2"
                    fill="#FAF7F0"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                </svg>

                {/* Small hanging botanical paper tag */}
                <div
                  className={`paper-tag-positive rounded-[2px] text-center ${
                    compact
                      ? 'px-2 py-1 max-w-[118px]'
                      : 'px-2.5 py-1.5 max-w-[138px]'
                  }`}
                >
                  <span
                    className={`block font-serif-zh text-[#364030] leading-snug ${
                      compact ? 'text-[11px]' : 'text-[12px]'
                    }`}
                  >
                    {positive.zh}
                  </span>
                  <span
                    className={`block font-serif-editorial italic text-[#63705B] leading-tight mt-0.5 ${
                      compact ? 'text-[10px]' : 'text-[11px]'
                    }`}
                  >
                    {positive.en}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fallen negative labels resting quietly on the ground */}
      <div
        className={`w-full flex flex-wrap items-center justify-center gap-2 ${
          compact ? 'min-h-[38px] mt-0.5' : 'min-h-[54px] mt-1'
        }`}
        aria-label="Shed labels on the ground"
      >
        {([0, 1] as const).map((idx) => {
          const phase = labelPhases[idx];
          if (phase !== 'fallen') return null;

          const label = flower.negativeLabels[idx];
          const tiltClass = idx === 0 ? '-rotate-6 translate-y-0.5' : 'rotate-5 -translate-y-0.5';

          return (
            <div
              key={`ground-${idx}`}
              className={`animate-settle-ground ${tiltClass} px-2 py-1 bg-[#EDE6D8]/80 border border-[#D4C9B6]/80 rounded-[1px] shadow-xs select-none`}
            >
              <span className="block font-serif-zh text-[10px] leading-tight text-[#7D7469] line-through decoration-[#A69B8C]/60">
                {label.zh}
              </span>
              <span className="block font-serif-editorial italic text-[9.5px] leading-tight text-[#8E8478]">
                {label.en}
              </span>
            </div>
          );
        })}
      </div>

      {/* Specimen Botanical Name Footer (Zero-pill clean editorial typography) */}
      <div className="mt-2 pt-2.5 border-t border-[#2A2622]/10 w-36 text-center">
        <div className="flex items-baseline justify-center gap-2">
          <span
            className={`font-serif-zh text-sm transition-colors duration-700 ${
              isBlooming ? 'text-[#2A2622]' : 'text-[#736B61]'
            }`}
          >
            {flower.name.zh}
          </span>
          <span aria-hidden="true" className="text-[#A99F91] text-xs">
            ·
          </span>
          <span
            className={`font-serif-editorial tracking-wide text-base transition-colors duration-700 ${
              isBlooming ? 'text-[#2A2622] font-medium' : 'text-[#736B61]'
            }`}
          >
            {flower.name.en}
          </span>
        </div>
      </div>
    </article>
  );
}
