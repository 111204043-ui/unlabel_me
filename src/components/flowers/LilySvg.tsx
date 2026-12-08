interface FlowerSvgProps {
  removedCount: number;
  justBloomed?: boolean;
}

export function LilySvg({ removedCount, justBloomed }: FlowerSvgProps) {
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
        <radialGradient id="lily-halo" cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#ECE1C8" stopOpacity="0.68" />
          <stop offset="65%" stopColor="#F2EBDC" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F5F1E9" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="lily-outer-left" x1="15%" y1="100%" x2="85%" y2="0%">
          <stop offset="0%" stopColor="#C4C9AE" />
          <stop offset="22%" stopColor="#E6DFCE" />
          <stop offset="68%" stopColor="#F7F3EA" />
          <stop offset="100%" stopColor="#FDFBF7" />
        </linearGradient>
        <linearGradient id="lily-outer-right" x1="85%" y1="100%" x2="15%" y2="0%">
          <stop offset="0%" stopColor="#BFC5A8" />
          <stop offset="24%" stopColor="#E3DAC6" />
          <stop offset="70%" stopColor="#F5F0E5" />
          <stop offset="100%" stopColor="#FCF9F3" />
        </linearGradient>
        <linearGradient id="lily-inner-main" x1="0%" y1="100%" x2="10%" y2="0%">
          <stop offset="0%" stopColor="#D7D7BC" />
          <stop offset="28%" stopColor="#F1EBDC" />
          <stop offset="72%" stopColor="#FAF7F0" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="lily-inner-side" x1="10%" y1="100%" x2="90%" y2="5%">
          <stop offset="0%" stopColor="#D5D2BA" />
          <stop offset="32%" stopColor="#EFE9DA" />
          <stop offset="78%" stopColor="#F9F5EC" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="lily-stem-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F5E45" />
          <stop offset="55%" stopColor="#6D7F61" />
          <stop offset="100%" stopColor="#869779" />
        </linearGradient>
        <linearGradient id="lily-leaf-a" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#56664C" />
          <stop offset="60%" stopColor="#758769" />
          <stop offset="100%" stopColor="#92A385" />
        </linearGradient>
        <linearGradient id="lily-leaf-b" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#4E5D45" />
          <stop offset="55%" stopColor="#6A7C5E" />
          <stop offset="100%" stopColor="#889A7B" />
        </linearGradient>
        <filter id="lily-petal-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#2A2622" floodOpacity="0.09" />
        </filter>
      </defs>

      {/* Soft ground shadow & organic soil contour */}
      <ellipse cx="140" cy="313" rx="64" ry="5.5" fill="#2A2622" opacity="0.07" />
      <path
        d="M 84 310 Q 116 306 140 308 Q 168 305 196 310"
        fill="none"
        stroke="#6D655B"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.38"
      />

      {/* Soft botanical bloom halo (always mounted, smoothly fades in) */}
      <circle
        cx="140"
        cy="104"
        r="88"
        fill="url(#lily-halo)"
        className={`botanical-part origin-center ${
          isBlooming
            ? justBloomed
              ? 'animate-bloom-halo'
              : 'opacity-70 scale-100'
            : 'opacity-0 scale-50'
        }`}
      />

      {/* Overall plant gentle scale swell + living breath */}
      <g className={isBlooming && justBloomed ? 'animate-bloom-swell' : ''}>
        <g className={isBlooming ? 'animate-bloom-breath' : ''}>
          {/* Whole plant scale & lower stem base pivot */}
          <g
            className={`botanical-part origin-bottom ${
              isWilted
                ? 'scale-92 rotate-[-10deg] translate-y-1.5'
                : isStirring
                  ? 'scale-97 rotate-[-3deg] translate-y-0.5'
                  : 'scale-100 rotate-0 translate-y-0'
            }`}
          >
            {/* Basal clasping leaf sheath */}
            <path
              d="M 136 308 C 134 294, 136 280, 141 272 C 144 282, 145 296, 143 308 Z"
              fill="#5E6E53"
              stroke="#46533D"
              strokeWidth="0.7"
            />

            {/* Lower stem segment (y: 310 -> 222) */}
            <path
              d="M 140 310 C 141 282, 141 254, 139 222"
              fill="none"
              stroke="url(#lily-stem-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 141 308 C 142 282, 142 254, 140 224"
              fill="none"
              stroke="#A5B597"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Lower left lance leaf (gradually revealed & unfurled) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom-right ${
                isWilted
                  ? 'rotate-[-28deg] scale-75 translate-y-2 opacity-45'
                  : isStirring
                    ? 'rotate-[-10deg] scale-90 translate-y-0.5 opacity-80'
                    : 'rotate-0 scale-100 translate-y-0 opacity-100'
              }`}
            >
              <path
                d="M 138 278 C 116 268, 86 244, 62 214 C 78 216, 108 232, 137 268 Z"
                fill="url(#lily-leaf-b)"
                stroke="#46533D"
                strokeWidth="0.85"
              />
              <path
                d="M 136 273 C 114 256, 90 236, 68 217"
                fill="none"
                stroke="#A3B396"
                strokeWidth="0.7"
                opacity="0.65"
              />
              <path
                d="M 120 258 Q 106 248 96 239 M 102 246 Q 90 236 82 228"
                fill="none"
                stroke="#99AA8C"
                strokeWidth="0.45"
                opacity="0.5"
              />
            </g>

            {/* Mid-right sculpted arcing leaf (gradually revealed) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom-left ${
                isWilted
                  ? 'rotate-[28deg] scale-75 translate-y-2 opacity-45'
                  : isStirring
                    ? 'rotate-[10deg] scale-90 translate-y-0.5 opacity-80'
                    : 'rotate-0 scale-100 translate-y-0 opacity-100'
              }`}
            >
              <path
                d="M 140 248 C 164 238, 198 214, 218 182 C 202 184, 174 202, 140 238 Z"
                fill="url(#lily-leaf-a)"
                stroke="#46533D"
                strokeWidth="0.85"
              />
              <path
                d="M 141 243 C 166 226, 192 206, 212 185"
                fill="none"
                stroke="#B2C2A6"
                strokeWidth="0.7"
                opacity="0.65"
              />
            </g>

            {/* Articulated Upper Stem + Upper Leaves + Flower Head (pivots seamlessly at y=226) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom ${
                isWilted
                  ? 'rotate-[-20deg]'
                  : isStirring
                    ? 'rotate-[-7deg]'
                    : 'rotate-0'
              }`}
            >
              {/* Upper stem segment (y: 226 -> 130, seamless rounded overlap) */}
              <path
                d="M 139 226 C 137 196, 138 164, 141 130"
                fill="none"
                stroke="url(#lily-stem-grad)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 140 224 C 138 196, 139 164, 142 132"
                fill="none"
                stroke="#A5B597"
                strokeWidth="0.65"
                strokeLinecap="round"
                opacity="0.55"
              />

              {/* Upper-left bract leaf (gradually revealed) */}
              <g
                className={`botanical-part bloom-delay-2 origin-bottom-right ${
                  isWilted
                    ? 'rotate-[-24deg] scale-70 opacity-35'
                    : isStirring
                      ? 'rotate-[-8deg] scale-88 opacity-78'
                      : 'rotate-0 scale-100 opacity-100'
                }`}
              >
                <path
                  d="M 138 206 C 118 192, 96 170, 82 145 C 96 150, 116 172, 138 198 Z"
                  fill="url(#lily-leaf-b)"
                  stroke="#46533D"
                  strokeWidth="0.8"
                />
                <path
                  d="M 136 201 C 118 184, 102 166, 87 148"
                  fill="none"
                  stroke="#A3B396"
                  strokeWidth="0.6"
                  opacity="0.55"
                />
              </g>

              {/* Upper-right leaf & slender side bud (gradually revealed) */}
              <g
                className={`botanical-part bloom-delay-2 origin-bottom-left ${
                  isWilted
                    ? 'rotate-[22deg] scale-75 opacity-40'
                    : isStirring
                      ? 'rotate-[8deg] scale-90 opacity-80'
                      : 'rotate-0 scale-100 opacity-100'
                }`}
              >
                <path
                  d="M 140 188 C 158 176, 174 162, 186 144 C 174 150, 158 164, 140 180 Z"
                  fill="#7A8B6E"
                  stroke="#46533D"
                  strokeWidth="0.75"
                />
                <path
                  d="M 140 184 C 154 170, 166 156, 172 138"
                  fill="none"
                  stroke="#6C7D60"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <g
                  className={`botanical-part bloom-delay-3 origin-bottom ${
                    isWilted ? 'rotate-[36deg] scale-82' : isStirring ? 'rotate-[12deg]' : 'rotate-[-6deg] scale-100'
                  }`}
                >
                  <path
                    d="M 172 138 C 166 130, 167 116, 175 108 C 181 118, 179 130, 172 138 Z"
                    fill="#DDD8C3"
                    stroke="#7A7265"
                    strokeWidth="0.7"
                  />
                  <path
                    d="M 172 138 C 175 128, 178 120, 176 112"
                    fill="none"
                    stroke="#929E81"
                    strokeWidth="0.6"
                  />
                </g>
              </g>

              {/* Flower Head lifting from upper stem tip (pivots smoothly at y=132) */}
              <g
                className={`botanical-part bloom-delay-2 origin-bottom ${
                  isWilted
                    ? 'rotate-[-38deg] scale-92'
                    : isStirring
                      ? 'rotate-[-14deg] scale-96'
                      : 'rotate-[3deg] scale-100'
                }`}
              >
                {/* Swollen green receptacle */}
                <path
                  d="M 136 132 C 135 124, 138 118, 141 114 C 145 118, 147 124, 145 132 Z"
                  fill="#6F8063"
                  stroke="#495740"
                  strokeWidth="0.75"
                />

                {/* Outer Left Sepal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-3 origin-bottom ${
                    isWilted
                      ? 'rotate-[16deg] scale-x-68 scale-y-95 translate-y-1'
                      : isStirring
                        ? 'rotate-[-22deg] scale-x-88'
                        : 'rotate-[-52deg] scale-100'
                  }`}
                >
                  <path
                    d="M 140 118 C 122 98, 114 66, 123 36 C 127 25, 133 20, 136 18 C 142 32, 152 68, 140 118 Z"
                    fill="url(#lily-outer-left)"
                    stroke="#857B6E"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M 139 114 C 134 86, 131 54, 134 24"
                    fill="none"
                    stroke="#B9B09A"
                    strokeWidth="0.8"
                    opacity="0.7"
                  />
                </g>

                {/* Outer Right Sepal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-3 origin-bottom ${
                    isWilted
                      ? 'rotate-[-16deg] scale-x-68 scale-y-95 translate-y-1'
                      : isStirring
                        ? 'rotate-[20deg] scale-x-88'
                        : 'rotate-[48deg] scale-100'
                  }`}
                >
                  <path
                    d="M 140 118 C 130 74, 138 38, 146 20 C 154 34, 165 66, 155 96 C 151 106, 146 112, 140 118 Z"
                    fill="url(#lily-outer-right)"
                    stroke="#857B6E"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M 141 114 C 144 84, 148 54, 147 26"
                    fill="none"
                    stroke="#B9B09A"
                    strokeWidth="0.8"
                    opacity="0.7"
                  />
                </g>

                {/* Center Dorsal Inner Petal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-3 origin-bottom ${
                    isWilted
                      ? 'scale-x-70 scale-y-95 translate-y-1'
                      : isStirring
                        ? 'scale-x-88 -translate-y-0.5'
                        : 'scale-100 -translate-y-1'
                  }`}
                >
                  <path
                    d="M 140 118 C 124 94, 118 62, 127 32 C 131 20, 137 12, 141 10 C 147 16, 153 26, 155 40 C 159 68, 153 96, 140 118 Z"
                    fill="url(#lily-inner-main)"
                    stroke="#7B7265"
                    strokeWidth="0.85"
                  />
                  <path
                    d="M 140 114 C 139 80, 139 46, 141 16"
                    fill="none"
                    stroke="#CBB98E"
                    strokeWidth="0.85"
                    opacity="0.65"
                  />
                  <path
                    d="M 139 86 C 134 72, 132 58, 133 44 M 141 84 C 146 70, 148 56, 147 42"
                    fill="none"
                    stroke="#D4C7A8"
                    strokeWidth="0.55"
                    opacity="0.5"
                  />
                  <circle cx="136" cy="95" r="0.95" fill="#A5885B" opacity="0.58" />
                  <circle cx="143" cy="90" r="1.05" fill="#A5885B" opacity="0.55" />
                  <circle cx="138" cy="83" r="0.85" fill="#A5885B" opacity="0.48" />
                  <circle cx="142" cy="77" r="0.8" fill="#A5885B" opacity="0.42" />
                </g>

                {/* Curved Stamens & Tri-lobed Pistil */}
                <g
                  className={`botanical-part bloom-delay-4 origin-bottom ${
                    isWilted
                      ? 'opacity-15 scale-60'
                      : isStirring
                        ? 'opacity-65 scale-85'
                        : 'opacity-100 scale-100'
                  }`}
                >
                  <path d="M 140 115 C 128 88, 118 68, 111 54" fill="none" stroke="#9AA586" strokeWidth="1.05" strokeLinecap="round" />
                  <path d="M 140 115 C 152 90, 162 70, 169 57" fill="none" stroke="#9AA586" strokeWidth="1.05" strokeLinecap="round" />
                  <path d="M 140 115 C 134 82, 130 58, 128 42" fill="none" stroke="#9AA586" strokeWidth="1.05" strokeLinecap="round" />
                  <path d="M 140 115 C 147 84, 152 60, 154 45" fill="none" stroke="#9AA586" strokeWidth="1.05" strokeLinecap="round" />
                  <path d="M 140 115 C 138 92, 136 74, 135 60" fill="none" stroke="#9AA586" strokeWidth="0.95" strokeLinecap="round" />

                  <ellipse cx="110" cy="53" rx="3.8" ry="1.7" transform="rotate(-34 110 53)" fill="#C58E3C" stroke="#8C6020" strokeWidth="0.45" />
                  <ellipse cx="170" cy="56" rx="3.8" ry="1.7" transform="rotate(30 170 56)" fill="#C58E3C" stroke="#8C6020" strokeWidth="0.45" />
                  <ellipse cx="128" cy="41" rx="3.5" ry="1.6" transform="rotate(-14 128 41)" fill="#C99442" stroke="#8C6020" strokeWidth="0.45" />
                  <ellipse cx="154" cy="44" rx="3.5" ry="1.6" transform="rotate(16 154 44)" fill="#C99442" stroke="#8C6020" strokeWidth="0.45" />
                  <ellipse cx="135" cy="59" rx="3.1" ry="1.5" transform="rotate(-8 135 59)" fill="#C58E3C" stroke="#8C6020" strokeWidth="0.45" />

                  <path d="M 140 115 C 141 86, 142 60, 143 36" fill="none" stroke="#7E906F" strokeWidth="1.45" strokeLinecap="round" />
                  <circle cx="141.8" cy="35" r="2.1" fill="#A8B892" stroke="#667659" strokeWidth="0.5" />
                  <circle cx="144.4" cy="35" r="2.1" fill="#A8B892" stroke="#667659" strokeWidth="0.5" />
                  <circle cx="143" cy="33" r="2" fill="#B6C4A1" stroke="#667659" strokeWidth="0.5" />
                </g>

                {/* Front Left Flaring Inner Petal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-4 origin-bottom ${
                    isWilted
                      ? 'rotate-[12deg] scale-x-62 translate-y-2'
                      : isStirring
                        ? 'rotate-[-32deg] scale-x-88'
                        : 'rotate-[-74deg] scale-100'
                  }`}
                >
                  <path
                    d="M 140 118 C 122 98, 118 68, 128 38 C 132 28, 138 22, 143 22 C 150 38, 155 74, 140 118 Z"
                    fill="url(#lily-inner-side)"
                    stroke="#7B7265"
                    strokeWidth="0.85"
                  />
                  <path
                    d="M 139 112 C 136 84, 135 54, 141 28"
                    fill="none"
                    stroke="#CEC19D"
                    strokeWidth="0.7"
                    opacity="0.55"
                  />
                  <circle cx="137" cy="95" r="0.95" fill="#A5885B" opacity="0.5" />
                  <circle cx="141" cy="88" r="0.85" fill="#A5885B" opacity="0.45" />
                </g>

                {/* Front Right Flaring Inner Petal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-4 origin-bottom ${
                    isWilted
                      ? 'rotate-[-11deg] scale-x-62 translate-y-2'
                      : isStirring
                        ? 'rotate-[34deg] scale-x-88'
                        : 'rotate-[78deg] scale-100'
                  }`}
                >
                  <path
                    d="M 140 118 C 127 78, 131 44, 139 24 C 145 26, 152 36, 156 54 C 160 78, 154 100, 140 118 Z"
                    fill="url(#lily-inner-side)"
                    stroke="#7B7265"
                    strokeWidth="0.85"
                  />
                  <path
                    d="M 141 112 C 144 82, 145 54, 141 30"
                    fill="none"
                    stroke="#CEC19D"
                    strokeWidth="0.7"
                    opacity="0.55"
                  />
                  <circle cx="143" cy="94" r="0.95" fill="#A5885B" opacity="0.5" />
                  <circle cx="139" cy="87" r="0.85" fill="#A5885B" opacity="0.45" />
                </g>

                {/* Lower Front Sepal */}
                <g
                  filter="url(#lily-petal-shadow)"
                  className={`botanical-part bloom-delay-4 origin-bottom ${
                    isWilted
                      ? 'scale-x-68 scale-y-90 translate-y-2'
                      : isStirring
                        ? 'rotate-[142deg] scale-x-82 opacity-85'
                        : 'rotate-[172deg] scale-x-92 scale-y-95 opacity-92'
                  }`}
                >
                  <path
                    d="M 140 118 C 125 94, 124 62, 136 32 C 140 24, 144 26, 148 36 C 156 64, 154 94, 140 118 Z"
                    fill="url(#lily-outer-left)"
                    stroke="#857B6E"
                    strokeWidth="0.8"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
