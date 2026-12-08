import { EXHIBITION_CONTENT } from '../data/content';
import { IntroBotanicalSprig } from './flowers/IntroBotanicalSprig';

interface IntroScreenProps {
  onEnter: () => void;
}

export function IntroScreen({ onEnter }: IntroScreenProps) {
  const { title, subtitle, intro } = EXHIBITION_CONTENT;

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 sm:py-24 animate-fade-in-slow">
      <div className="w-full max-w-3xl mx-auto text-center">
        {/* Delicate botanical ink sprig */}
        <div className="mb-8">
          <IntroBotanicalSprig />
        </div>

        {/* Exhibition Title & Subtitle */}
        <header className="mb-10 sm:mb-14">
          <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.14em] text-[#2A2622] text-balance">
            {title}
          </h1>
          <p className="mt-3 font-serif-editorial italic text-lg sm:text-xl text-[#6C6359] tracking-wide">
            {subtitle}
          </p>
        </header>

        {/* Subtle archival hairline divider */}
        <div className="w-24 h-px bg-[#2A2622]/15 mx-auto mb-10 sm:mb-12" aria-hidden="true" />

        {/* Exact Bilingual Introduction */}
        <section
          aria-label="Exhibition Introduction"
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 text-left max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <p className="font-serif-zh text-[15px] leading-[1.95] text-[#3A352F] whitespace-pre-line">
            {intro.zh}
          </p>
          <p className="font-serif-editorial text-[17px] leading-[1.75] text-[#4B443D] whitespace-pre-line">
            {intro.en}
          </p>
        </section>

        {/* Primary Action */}
        <div>
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex items-center justify-center min-h-[46px] px-8 py-3 border border-[#2A2622]/35 bg-[#FAF7F0]/70 text-[#2A2622] font-sans-clean text-xs tracking-[0.22em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2A2622] hover:text-[#F5F1E9] hover:border-[#2A2622] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D7D63] cursor-pointer"
          >
            ENTER THE GARDEN
          </button>
        </div>
      </div>
    </main>
  );
}
