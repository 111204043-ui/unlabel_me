interface FlowerSvgProps {
  removedCount: number;
  justBloomed?: boolean;
}

export function VioletSvg({ removedCount, justBloomed }: FlowerSvgProps) {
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
        <radialGradient id="violet-halo" cx="50%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#DDD2E8" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#EAE3F1" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F5F1E9" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="violet-upper-l" x1="20%" y1="100%" x2="80%" y2="0%">
          <stop offset="0%" stopColor="#4F4264" />
          <stop offset="48%" stopColor="#776791" />
          <stop offset="100%" stopColor="#A697BC" />
        </linearGradient>
        <linearGradient id="violet-upper-r" x1="80%" y1="100%" x2="20%" y2="0%">
          <stop offset="0%" stopColor="#56486B" />
          <stop offset="52%" stopColor="#7F6E99" />
          <stop offset="100%" stopColor="#B0A2C5" />
        </linearGradient>
        <linearGradient id="violet-lateral" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#65567D" />
          <stop offset="50%" stopColor="#8E7EA6" />
          <stop offset="100%" stopColor="#BFB3D1" />
        </linearGradient>
        <linearGradient id="violet-lip" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#EFE5C7" />
          <stop offset="22%" stopColor="#9484AD" />
          <stop offset="72%" stopColor="#6E5D87" />
          <stop offset="100%" stopColor="#584A6F" />
        </linearGradient>
        <linearGradient id="violet-leaf-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4C5E46" />
          <stop offset="60%" stopColor="#677A5F" />
          <stop offset="100%" stopColor="#83977B" />
        </linearGradient>
        <filter id="violet-petal-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#2A2622" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Soft ground shadow & soil line */}
      <ellipse cx="140" cy="313" rx="70" ry="6" fill="#2A2622" opacity="0.07" />
      <path
        d="M 80 310 Q 114 305 142 308 Q 172 304 202 310"
        fill="none"
        stroke="#6D655B"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.38"
      />

      {/* Soft botanical bloom halo (smooth opacity/scale transition) */}
      <circle
        cx="140"
        cy="112"
        r="84"
        fill="url(#violet-halo)"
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
          {/* Overall gentle plant scale container */}
          <g
            className={`botanical-part origin-bottom ${
              isWilted ? 'scale-92' : isStirring ? 'scale-97' : 'scale-100'
            }`}
          >
            {/* Basal cordate woodland leaves (gradually revealed & unfurled) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom ${
                isWilted
                  ? 'translate-y-2.5 scale-78 opacity-45'
                  : isStirring
                    ? 'translate-y-1 scale-92 opacity-82'
                    : 'translate-y-0 scale-100 opacity-100'
              }`}
            >
              {/* Back center leaf on slender petiole */}
              <path d="M 140 308 Q 134 276 126 254" fill="none" stroke="#53654C" strokeWidth="1.6" strokeLinecap="round" />
              <path
                d="M 126 256 C 110 252, 102 234, 114 222 C 122 214, 134 220, 140 232 C 146 244, 140 256, 126 256 Z"
                fill="url(#violet-leaf-grad)"
                stroke="#3E4C38"
                strokeWidth="0.85"
              />
              <path d="M 126 254 Q 124 238 122 224" fill="none" stroke="#99AE90" strokeWidth="0.65" opacity="0.6" />

              {/* Left broad cordate leaf */}
              <g className={`botanical-part bloom-delay-1 origin-bottom-right ${isWilted ? 'rotate-[-14deg] translate-y-1' : 'rotate-0'}`}>
                <path d="M 136 308 Q 112 296 96 286" fill="none" stroke="#4D5F47" strokeWidth="1.7" strokeLinecap="round" />
                <path
                  d="M 104 288 C 86 276, 66 280, 62 293 C 58 304, 72 314, 92 311 C 106 309, 114 300, 104 288 Z"
                  fill="#5D7056"
                  stroke="#3E4C38"
                  strokeWidth="0.85"
                />
                <path
                  d="M 102 292 C 90 293, 78 294, 68 295 M 92 293 Q 84 286 78 283 M 88 294 Q 82 302 76 305"
                  fill="none"
                  stroke="#97AC8E"
                  strokeWidth="0.6"
                  opacity="0.6"
                />
              </g>

              {/* Right larger curved heart leaf */}
              <g className={`botanical-part bloom-delay-1 origin-bottom-left ${isWilted ? 'rotate-[14deg] translate-y-1' : 'rotate-0'}`}>
                <path d="M 144 308 Q 168 294 184 282" fill="none" stroke="#53654C" strokeWidth="1.7" strokeLinecap="round" />
                <path
                  d="M 176 284 C 194 270, 214 274, 218 288 C 222 301, 206 313, 186 310 C 172 308, 166 297, 176 284 Z"
                  fill="url(#violet-leaf-grad)"
                  stroke="#3E4C38"
                  strokeWidth="0.85"
                />
                <path
                  d="M 178 288 C 190 289, 202 290, 212 291 M 188 289 Q 196 282 202 279 M 192 290 Q 198 298 204 302"
                  fill="none"
                  stroke="#A3B89A"
                  strokeWidth="0.6"
                  opacity="0.6"
                />
              </g>
            </g>

            {/* Secondary companion bud stem (articulated seamlessly without d-swapping) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom ${
                isWilted
                  ? 'rotate-[16deg] translate-y-3 opacity-75'
                  : isStirring
                    ? 'rotate-[7deg] translate-y-1 opacity-92'
                    : 'rotate-0 translate-y-0 opacity-100'
              }`}
            >
              <path
                d="M 144 308 C 158 272, 172 246, 179 224"
                fill="none"
                stroke="#65775B"
                strokeWidth="1.85"
                strokeLinecap="round"
              />
              <g
                className={`botanical-part bloom-delay-2 origin-bottom ${
                  isWilted ? 'rotate-[22deg]' : isStirring ? 'rotate-[8deg]' : 'rotate-0'
                }`}
              >
                <path
                  d="M 179 226 C 185 208, 189 192, 192 178"
                  fill="none"
                  stroke="#65775B"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <g
                  className={`botanical-part bloom-delay-3 origin-bottom ${
                    isWilted
                      ? 'rotate-[34deg] scale-82'
                      : isStirring
                        ? 'rotate-[12deg] scale-92'
                        : 'rotate-[-8deg] scale-100'
                  }`}
                >
                  <path d="M 189 180 L 192 172 L 196 180 Z" fill="#5D6E54" />
                  <path
                    d="M 192 176 C 180 166, 181 148, 192 142 C 202 148, 202 166, 192 176 Z"
                    fill="url(#violet-upper-r)"
                    stroke="#4D4060"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M 192 176 C 194 162, 204 152, 211 158 C 214 167, 203 175, 192 176 Z"
                    fill="url(#violet-lateral)"
                    stroke="#4D4060"
                    strokeWidth="0.75"
                    className={`botanical-part bloom-delay-4 origin-bottom-left ${
                      isBlooming ? 'opacity-100 scale-100' : 'opacity-0 scale-70'
                    }`}
                  />
                </g>
              </g>
            </g>

            {/* Primary articulated Violet stem: Lower segment (y: 308 -> 218) */}
            <g
              className={`botanical-part origin-bottom ${
                isWilted
                  ? 'rotate-[-11deg] translate-y-2'
                  : isStirring
                    ? 'rotate-[-4deg] translate-y-0.5'
                    : 'rotate-0 translate-y-0'
              }`}
            >
              <path
                d="M 140 308 C 138 276, 136 248, 137 218"
                fill="none"
                stroke="#5D6F54"
                strokeWidth="2.55"
                strokeLinecap="round"
              />

              {/* Articulated Upper Stem + Bracteoles + Blossom Head (pivots seamlessly at y=220) */}
              <g
                className={`botanical-part bloom-delay-1 origin-bottom ${
                  isWilted
                    ? 'rotate-[-22deg]'
                    : isStirring
                      ? 'rotate-[-8deg]'
                      : 'rotate-0'
                }`}
              >
                <path
                  d="M 137 220 C 136 186, 137 154, 140 122"
                  fill="none"
                  stroke="#5D6F54"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Paired tiny stem bracteoles */}
                <path
                  d="M 137 204 C 130 199, 127 193, 130 189 C 134 192, 137 198, 137 204 Z"
                  fill="#6A7C60"
                />
                <path
                  d="M 138 198 C 144 193, 147 187, 145 183 C 141 186, 138 192, 138 198 Z"
                  fill="#738669"
                />

                {/* Primary Violet Blossom lifting cleanly from stem tip (50% 62% = calyx attachment) */}
                <g
                  className={`botanical-part bloom-delay-2 origin-[50%_62%] ${
                    isWilted
                      ? 'rotate-[-40deg] scale-88'
                      : isStirring
                        ? 'rotate-[-14deg] scale-95'
                        : 'rotate-0 scale-100'
                  }`}
                >
                  {/* 5-pointed calyx & nectar spur behind flower */}
                  <path
                    d="M 134 124 C 130 116, 134 110, 140 112 C 146 110, 150 116, 146 124 Z"
                    fill="#5C6D52"
                    stroke="#43503C"
                    strokeWidth="0.7"
                  />
                  <path
                    d="M 138 122 C 130 126, 124 124, 124 119 C 128 117, 134 117, 138 122 Z"
                    fill="#6A5B82"
                    opacity="0.75"
                  />

                  {/* Upper Left Velvet Petal */}
                  <g
                    filter="url(#violet-petal-shadow)"
                    className={`botanical-part bloom-delay-3 origin-bottom-right ${
                      isWilted
                        ? 'rotate-[26deg] scale-72 translate-y-2'
                        : isStirring
                          ? 'rotate-[8deg] scale-90'
                          : 'rotate-[-6deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 140 113 C 122 100, 96 74, 104 49 C 110 34, 128 32, 138 50 C 143 66, 144 92, 140 113 Z"
                      fill="url(#violet-upper-l)"
                      stroke="#483B5C"
                      strokeWidth="0.85"
                    />
                    <path
                      d="M 136 106 C 126 86, 118 66, 115 48"
                      fill="none"
                      stroke="#3A2E4D"
                      strokeWidth="0.55"
                      opacity="0.35"
                    />
                  </g>

                  {/* Upper Right Velvet Petal */}
                  <g
                    filter="url(#violet-petal-shadow)"
                    className={`botanical-part bloom-delay-3 origin-bottom-left ${
                      isWilted
                        ? 'rotate-[-26deg] scale-72 translate-y-2'
                        : isStirring
                          ? 'rotate-[-8deg] scale-90'
                          : 'rotate-[6deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 140 113 C 136 90, 138 62, 145 46 C 155 30, 174 36, 178 54 C 182 76, 158 100, 140 113 Z"
                      fill="url(#violet-upper-r)"
                      stroke="#483B5C"
                      strokeWidth="0.85"
                    />
                    <path
                      d="M 144 106 C 154 86, 162 66, 165 50"
                      fill="none"
                      stroke="#3A2E4D"
                      strokeWidth="0.55"
                      opacity="0.35"
                    />
                  </g>

                  {/* Lateral Left Wing Petal */}
                  <g
                    filter="url(#violet-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-right ${
                      isWilted
                        ? 'rotate-[34deg] scale-72'
                        : isStirring
                          ? 'rotate-[14deg] scale-90'
                          : 'rotate-[-5deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 138 114 C 110 118, 76 106, 76 84 C 76 66, 102 68, 124 88 C 132 96, 136 106, 138 114 Z"
                      fill="url(#violet-lateral)"
                      stroke="#4D4060"
                      strokeWidth="0.85"
                    />
                    <path
                      d="M 134 111 C 118 106, 102 98, 90 88 M 133 108 C 118 100, 106 90, 98 80"
                      fill="none"
                      stroke="#3C304E"
                      strokeWidth="0.65"
                      opacity="0.55"
                    />
                  </g>

                  {/* Lateral Right Wing Petal */}
                  <g
                    filter="url(#violet-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-left ${
                      isWilted
                        ? 'rotate-[-34deg] scale-72'
                        : isStirring
                          ? 'rotate-[-14deg] scale-90'
                          : 'rotate-[5deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 142 114 C 145 104, 150 94, 160 85 C 180 68, 206 70, 204 90 C 202 110, 168 119, 142 114 Z"
                      fill="url(#violet-lateral)"
                      stroke="#4D4060"
                      strokeWidth="0.85"
                    />
                    <path
                      d="M 146 111 C 162 106, 178 98, 189 89 M 147 108 C 162 100, 174 90, 182 81"
                      fill="none"
                      stroke="#3C304E"
                      strokeWidth="0.65"
                      opacity="0.55"
                    />
                  </g>

                  {/* Lower Broad Sculpted Lip Petal */}
                  <g
                    filter="url(#violet-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-top ${
                      isWilted
                        ? 'rotate-[-20deg] scale-72 -translate-y-5'
                        : isStirring
                          ? 'rotate-[-7deg] scale-90 -translate-y-1.5'
                          : 'rotate-0 scale-100 translate-y-0'
                    }`}
                  >
                    <path
                      d="M 140 111 C 116 115, 102 144, 118 164 C 127 175, 134 172, 140 175 C 147 172, 154 174, 163 163 C 178 143, 164 115, 140 111 Z"
                      fill="url(#violet-lip)"
                      stroke="#483B5C"
                      strokeWidth="0.85"
                    />
                    <path
                      d="M 140 118 L 140 162 M 136 119 C 132 132, 128 145, 125 156 M 144 119 C 148 132, 152 145, 155 156 M 132 120 C 126 130, 120 138, 118 146 M 148 120 C 154 130, 160 138, 162 146"
                      fill="none"
                      stroke="#352847"
                      strokeWidth="0.68"
                      opacity="0.58"
                    />
                  </g>

                  {/* Butter-cream & Golden Eye Center */}
                  <g
                    className={`botanical-part bloom-delay-4 origin-center ${
                      isWilted ? 'opacity-20 scale-45' : isStirring ? 'opacity-70 scale-80' : 'opacity-100 scale-100'
                    }`}
                  >
                    <path
                      d="M 132 115 C 135 109, 145 109, 148 115 C 145 121, 135 121, 132 115 Z"
                      fill="#F5E7C1"
                      stroke="#7E6E96"
                      strokeWidth="0.65"
                    />
                    <circle cx="140" cy="115" r="2.7" fill="#CA983E" />
                    <circle cx="139.2" cy="114.2" r="0.9" fill="#F9E5A5" />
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
