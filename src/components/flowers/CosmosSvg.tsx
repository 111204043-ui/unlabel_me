interface FlowerSvgProps {
  removedCount: number;
  justBloomed?: boolean;
}

interface CosmosRaySpec {
  id: number;
  path: string;
  veinPath: string;
  wilted: string;
  stirring: string;
  blooming: string;
  gradientId: string;
  delayClass: string;
}

// 8 individually contoured ray florets with organic asymmetry & scalloped 3-tooth tips
const COSMOS_RAYS: CosmosRaySpec[] = [
  {
    id: 0,
    path: 'M 0 0 C -9 -22, -16 -52, -9 -67 L -4 -63 L 0 -70 L 4 -63 L 9 -67 C 16 -51, 9 -22, 0 0 Z',
    veinPath: 'M -2 -14 C -3 -32, -4 -48, -3 -60 M 2 -14 C 3 -32, 4 -48, 3 -60',
    wilted: 'rotate-[-12deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[-2deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[-3deg] scale-100',
    gradientId: 'url(#cosmos-petal-light)',
    delayClass: 'bloom-delay-3',
  },
  {
    id: 1,
    path: 'M 0 0 C -11 -24, -15 -50, -8 -65 L -3 -60 L 1 -67 L 4 -61 L 10 -64 C 15 -49, 10 -22, 0 0 Z',
    veinPath: 'M -2 -15 C -3 -30, -4 -46, -2 -58 M 2 -14 C 4 -30, 5 -45, 4 -57',
    wilted: 'rotate-[10deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[26deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[43deg] scale-100',
    gradientId: 'url(#cosmos-petal-warm)',
    delayClass: 'bloom-delay-3',
  },
  {
    id: 2,
    path: 'M 0 0 C -10 -20, -17 -53, -10 -68 L -4 -62 L 0 -69 L 5 -62 L 9 -66 C 14 -50, 8 -20, 0 0 Z',
    veinPath: 'M -2 -14 C -4 -32, -5 -48, -4 -59 M 2 -14 C 3 -31, 4 -46, 3 -58',
    wilted: 'rotate-[-8deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[54deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[89deg] scale-100',
    gradientId: 'url(#cosmos-petal-light)',
    delayClass: 'bloom-delay-4',
  },
  {
    id: 3,
    path: 'M 0 0 C -8 -23, -14 -49, -8 -64 L -3 -59 L 0 -66 L 4 -60 L 9 -64 C 16 -48, 10 -22, 0 0 Z',
    veinPath: 'M -2 -14 C -3 -30, -4 -44, -2 -56 M 2 -14 C 3 -30, 4 -44, 3 -56',
    wilted: 'rotate-[6deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[82deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[134deg] scale-100',
    gradientId: 'url(#cosmos-petal-warm)',
    delayClass: 'bloom-delay-4',
  },
  {
    id: 4,
    path: 'M 0 0 C -11 -22, -16 -52, -9 -67 L -4 -61 L 1 -68 L 5 -62 L 10 -65 C 15 -49, 9 -21, 0 0 Z',
    veinPath: 'M -2 -15 C -3 -32, -4 -47, -3 -58 M 2 -14 C 3 -31, 4 -46, 4 -57',
    wilted: 'rotate-[-4deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[106deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[178deg] scale-100',
    gradientId: 'url(#cosmos-petal-light)',
    delayClass: 'bloom-delay-4',
  },
  {
    id: 5,
    path: 'M 0 0 C -10 -24, -14 -50, -8 -65 L -3 -60 L 0 -67 L 4 -60 L 9 -65 C 16 -50, 10 -23, 0 0 Z',
    veinPath: 'M -2 -14 C -3 -30, -3 -45, -2 -57 M 2 -14 C 4 -30, 4 -45, 3 -57',
    wilted: 'rotate-[2deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[-78deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[224deg] scale-100',
    gradientId: 'url(#cosmos-petal-warm)',
    delayClass: 'bloom-delay-4',
  },
  {
    id: 6,
    path: 'M 0 0 C -9 -22, -16 -52, -10 -66 L -4 -61 L 0 -68 L 4 -62 L 9 -67 C 15 -52, 9 -22, 0 0 Z',
    veinPath: 'M -2 -14 C -3 -31, -4 -46, -3 -58 M 2 -14 C 3 -31, 4 -46, 3 -58',
    wilted: 'rotate-[4deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[-52deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[269deg] scale-100',
    gradientId: 'url(#cosmos-petal-light)',
    delayClass: 'bloom-delay-3',
  },
  {
    id: 7,
    path: 'M 0 0 C -11 -21, -15 -51, -8 -66 L -3 -61 L 1 -68 L 5 -62 L 10 -66 C 14 -50, 8 -20, 0 0 Z',
    veinPath: 'M -2 -14 C -3 -31, -4 -46, -2 -58 M 2 -14 C 3 -31, 4 -46, 3 -58',
    wilted: 'rotate-[-6deg] scale-x-65 scale-y-85',
    stirring: 'rotate-[-26deg] scale-x-88 scale-y-94',
    blooming: 'rotate-[314deg] scale-100',
    gradientId: 'url(#cosmos-petal-warm)',
    delayClass: 'bloom-delay-3',
  },
];

export function CosmosSvg({ removedCount, justBloomed }: FlowerSvgProps) {
  const isWilted = removedCount === 0;
  const isStirring = removedCount === 1;
  const isBlooming = removedCount === 2;

  const stateClass = isBlooming
    ? 'flower-state-blooming'
    : isStirring
      ? 'flower-state-stirring'
      : 'flower-state-wilted';

  return (
    <svg
      viewBox="0 0 280 340"
      className={`w-full h-full overflow-visible select-none ${stateClass}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cosmos-halo" cx="50%" cy="36%" r="52%">
          <stop offset="0%" stopColor="#EAD4DA" stopOpacity="0.68" />
          <stop offset="65%" stopColor="#F2E4E8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F5F1E9" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="cosmos-petal-light" x1="15%" y1="100%" x2="85%" y2="0%">
          <stop offset="0%" stopColor="#A6717F" />
          <stop offset="32%" stopColor="#CFA6B1" />
          <stop offset="72%" stopColor="#EBDAE0" />
          <stop offset="100%" stopColor="#FAF2F4" />
        </linearGradient>
        <linearGradient id="cosmos-petal-warm" x1="85%" y1="100%" x2="15%" y2="0%">
          <stop offset="0%" stopColor="#9C6876" />
          <stop offset="36%" stopColor="#C79BA7" />
          <stop offset="74%" stopColor="#E7D2D8" />
          <stop offset="100%" stopColor="#F7ECEF" />
        </linearGradient>
        <radialGradient id="cosmos-disc" cx="44%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#ECC56C" />
          <stop offset="62%" stopColor="#C99439" />
          <stop offset="100%" stopColor="#8F631F" />
        </radialGradient>
        <linearGradient id="cosmos-stem-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#58684E" />
          <stop offset="58%" stopColor="#728466" />
          <stop offset="100%" stopColor="#8D9E80" />
        </linearGradient>
        <filter id="cosmos-petal-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.8" floodColor="#2A2622" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* Soft ground shadow & organic soil line */}
      <ellipse cx="140" cy="313" rx="66" ry="5.5" fill="#2A2622" opacity="0.07" />
      <path
        d="M 86 310 Q 114 306 140 308 Q 168 305 194 310"
        fill="none"
        stroke="#6D655B"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.38"
      />

      {/* Soft botanical bloom halo (smooth opacity/scale transition) */}
      <circle
        cx="140"
        cy="104"
        r="86"
        fill="url(#cosmos-halo)"
        className={`botanical-part origin-center ${
          isBlooming
            ? justBloomed
              ? 'animate-bloom-halo'
              : 'opacity-70 scale-100'
            : 'opacity-0 scale-50'
        }`}
      />

      <g className={isBlooming && justBloomed ? 'animate-bloom-swell' : ''}>
        <g className={isBlooming ? 'animate-bloom-breath' : ''}>
          {/* Overall gentle plant scale & lower stem base pivot */}
          <g
            className={`botanical-part origin-bottom ${
              isWilted
                ? 'scale-92 rotate-[-10deg] translate-y-1.5'
                : isStirring
                  ? 'scale-97 rotate-[-3deg] translate-y-0.5'
                  : 'scale-100 rotate-0 translate-y-0'
            }`}
          >
            {/* Lower stem segment (y: 310 -> 212) */}
            <path
              d="M 140 310 C 142 278, 141 244, 138 212"
              fill="none"
              stroke="url(#cosmos-stem-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 141 308 C 143 278, 142 244, 139 214"
              fill="none"
              stroke="#A5B597"
              strokeWidth="0.6"
              opacity="0.55"
            />

            {/* Lower-left feathery frond (gradually revealed) */}
            <g
              fill="none"
              strokeLinecap="round"
              className={`botanical-part bloom-delay-1 origin-bottom-right ${
                isWilted
                  ? 'rotate-[-18deg] scale-72 translate-y-2 opacity-40'
                  : isStirring
                    ? 'rotate-[-6deg] scale-90 opacity-80'
                    : 'rotate-0 scale-100 opacity-100'
              }`}
            >
              <path d="M 139 266 C 118 252, 94 236, 70 228" stroke="#5E7054" strokeWidth="1.3" />
              <path d="M 122 255 C 112 242, 102 232, 90 224" stroke="#687B5E" strokeWidth="1.05" />
              <path d="M 106 244 C 102 232, 98 220, 92 210" stroke="#728567" strokeWidth="0.95" />
              <path d="M 110 246 C 98 248, 86 254, 76 260" stroke="#64775A" strokeWidth="1" />
              <path d="M 92 235 C 82 238, 74 244, 66 248" stroke="#6E8063" strokeWidth="0.9" />
              <path d="M 98 238 C 94 226, 88 218, 82 212" stroke="#76896B" strokeWidth="0.85" />
            </g>

            {/* Mid-right feathery frond & slender side shoot with bud */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom-left ${
                isWilted
                  ? 'rotate-[18deg] scale-75 translate-y-1.5 opacity-45'
                  : isStirring
                    ? 'rotate-[6deg] scale-90 opacity-82'
                    : 'rotate-0 scale-100 opacity-100'
              }`}
            >
              <g fill="none" strokeLinecap="round">
                <path d="M 139 228 C 160 218, 184 206, 208 200" stroke="#607256" strokeWidth="1.25" />
                <path d="M 156 220 C 166 208, 178 198, 190 192" stroke="#6B7E60" strokeWidth="1" />
                <path d="M 172 212 C 176 200, 180 190, 186 182" stroke="#75886A" strokeWidth="0.9" />
                <path d="M 168 214 C 180 216, 192 222, 202 228" stroke="#66795C" strokeWidth="0.95" />
                <path d="M 186 206 C 196 208, 206 212, 214 216" stroke="#708365" strokeWidth="0.85" />
              </g>
              <path
                d="M 139 226 C 158 212, 178 190, 190 162"
                fill="none"
                stroke="#6B7C60"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <g
                className={`botanical-part bloom-delay-2 origin-bottom ${
                  isWilted ? 'rotate-[38deg] scale-84' : isStirring ? 'rotate-[14deg]' : 'rotate-[-6deg] scale-100'
                }`}
              >
                <path d="M 186 164 Q 190 168 194 164 L 190 156 Z" fill="#687A5D" />
                <path
                  d="M 187 158 C 186 150, 188 144, 191 142 C 194 145, 195 152, 193 158 Z"
                  fill="#D4ACB6"
                  stroke="#8F6772"
                  strokeWidth="0.65"
                />
              </g>
            </g>

            {/* Articulated Upper Stem + Upper Frond + Flower Head (pivots seamlessly at y=214) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom ${
                isWilted
                  ? 'rotate-[-21deg]'
                  : isStirring
                    ? 'rotate-[-7deg]'
                    : 'rotate-0'
              }`}
            >
              <path
                d="M 138 214 C 136 182, 137 150, 140 116"
                fill="none"
                stroke="url(#cosmos-stem-grad)"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M 139 212 C 137 182, 138 150, 141 118"
                fill="none"
                stroke="#A5B597"
                strokeWidth="0.55"
                opacity="0.55"
              />

              {/* Upper-left slender pinnate frond (gradually revealed) */}
              <g
                fill="none"
                strokeLinecap="round"
                className={`botanical-part bloom-delay-2 origin-bottom-right ${
                  isWilted
                    ? 'rotate-[-20deg] scale-70 opacity-35'
                    : isStirring
                      ? 'rotate-[-7deg] scale-88 opacity-78'
                      : 'rotate-0 scale-100 opacity-100'
                }`}
              >
                <path d="M 137 186 C 122 176, 106 164, 90 158" stroke="#6A7C60" strokeWidth="1.15" />
                <path d="M 122 176 C 116 164, 110 156, 102 148" stroke="#748769" strokeWidth="0.95" />
                <path d="M 110 168 C 100 170, 92 174, 84 180" stroke="#6E8063" strokeWidth="0.9" />
              </g>

              {/* Cosmos Flower Head lifting smoothly from upper stem tip (50% 93% = receptacle joint) */}
              <g
                className={`botanical-part bloom-delay-2 origin-[50%_93%] ${
                  isWilted
                    ? 'rotate-[-40deg] scale-88'
                    : isStirring
                      ? 'rotate-[-14deg] scale-95'
                      : 'rotate-0 scale-100'
                }`}
              >
                {/* Involucre phyllary bracts under receptacle */}
                <path
                  d="M 132 118 C 134 126, 146 126, 148 118 L 143 108 L 137 108 Z"
                  fill="#607156"
                  stroke="#46543E"
                  strokeWidth="0.7"
                />
                <path d="M 134 118 Q 126 120 122 114" fill="none" stroke="#6D7E62" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M 146 118 Q 154 120 158 114" fill="none" stroke="#6D7E62" strokeWidth="1.2" strokeLinecap="round" />

                {/* 8 Individually Shaped Notched Ray Florets */}
                <g transform="translate(140, 106)">
                  {COSMOS_RAYS.map((ray) => {
                    const transformClass = isWilted
                      ? ray.wilted
                      : isStirring
                        ? ray.stirring
                        : ray.blooming;

                    return (
                      <g
                        key={ray.id}
                        filter="url(#cosmos-petal-shadow)"
                        className={`botanical-part ${ray.delayClass} origin-bottom ${transformClass}`}
                      >
                        <path
                          d={ray.path}
                          fill={ray.gradientId}
                          stroke="#8D6772"
                          strokeWidth="0.78"
                        />
                        <path
                          d={ray.veinPath}
                          fill="none"
                          stroke="#A47885"
                          strokeWidth="0.52"
                          opacity="0.46"
                        />
                      </g>
                    );
                  })}

                  {/* Layered Golden-Ochre Disc Florets Center */}
                  <g
                    className={`botanical-part bloom-delay-4 origin-center ${
                      isWilted ? 'opacity-25 scale-48' : isStirring ? 'opacity-80 scale-82' : 'opacity-100 scale-100'
                    }`}
                  >
                    <circle cx="0" cy="0" r="14.5" fill="#9E6E24" opacity="0.35" />
                    <circle cx="0" cy="0" r="13" fill="url(#cosmos-disc)" stroke="#855D1E" strokeWidth="0.85" />
                    <g fill="#FAE5A5" opacity="0.88">
                      <circle cx="-5.5" cy="-4" r="1.2" />
                      <circle cx="0" cy="-7" r="1.25" />
                      <circle cx="5.5" cy="-4" r="1.2" />
                      <circle cx="7" cy="1.5" r="1.2" />
                      <circle cx="3.5" cy="6.5" r="1.2" />
                      <circle cx="-3.5" cy="6.5" r="1.2" />
                      <circle cx="-7" cy="1.5" r="1.2" />
                      <circle cx="-2" cy="-1.5" r="1.15" />
                      <circle cx="2.5" cy="-1" r="1.15" />
                      <circle cx="0" cy="2.5" r="1.2" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
