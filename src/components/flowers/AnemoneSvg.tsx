interface FlowerSvgProps {
  removedCount: number;
  justBloomed?: boolean;
}

export function AnemoneSvg({ removedCount, justBloomed }: FlowerSvgProps) {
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
        <radialGradient id="anemone-halo" cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#EAD6D0" stopOpacity="0.68" />
          <stop offset="65%" stopColor="#F1E5E1" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F5F1E9" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="anemone-petal-ivory" cx="50%" cy="88%" r="88%">
          <stop offset="0%" stopColor="#AF7876" />
          <stop offset="28%" stopColor="#D8B8B2" />
          <stop offset="68%" stopColor="#F2E4DF" />
          <stop offset="100%" stopColor="#FCF8F5" />
        </radialGradient>
        <radialGradient id="anemone-petal-blush" cx="46%" cy="88%" r="88%">
          <stop offset="0%" stopColor="#A66D6D" />
          <stop offset="32%" stopColor="#CFA8A3" />
          <stop offset="72%" stopColor="#ECDAD5" />
          <stop offset="100%" stopColor="#FAF3F0" />
        </radialGradient>
        <radialGradient id="anemone-petal-back" cx="52%" cy="86%" r="88%">
          <stop offset="0%" stopColor="#9C6565" />
          <stop offset="38%" stopColor="#C49C98" />
          <stop offset="78%" stopColor="#E4CFCA" />
          <stop offset="100%" stopColor="#F4EAE6" />
        </radialGradient>
        <radialGradient id="anemone-boss" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#4A424E" />
          <stop offset="60%" stopColor="#28232C" />
          <stop offset="100%" stopColor="#1B181E" />
        </radialGradient>
        <linearGradient id="anemone-stem-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#58684E" />
          <stop offset="60%" stopColor="#728366" />
          <stop offset="100%" stopColor="#8C9C7F" />
        </linearGradient>
        <filter id="anemone-petal-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="1.8" stdDeviation="2" floodColor="#2A2622" floodOpacity="0.09" />
        </filter>
      </defs>

      {/* Soft ground shadow & organic soil line */}
      <ellipse cx="140" cy="313" rx="68" ry="5.5" fill="#2A2622" opacity="0.07" />
      <path
        d="M 84 310 Q 112 306 142 309 Q 170 305 198 310"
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
        fill="url(#anemone-halo)"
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
          {/* Overall plant scale & base stem pivot */}
          <g
            className={`botanical-part origin-bottom ${
              isWilted ? 'scale-92' : isStirring ? 'scale-97' : 'scale-100'
            }`}
          >
            {/* Basal finely divided anemone foliage (gradually revealed) */}
            <g
              className={`botanical-part bloom-delay-1 origin-bottom ${
                isWilted
                  ? 'translate-y-2.5 scale-75 opacity-40'
                  : isStirring
                    ? 'translate-y-1 scale-90 opacity-80'
                    : 'translate-y-0 scale-100 opacity-100'
              }`}
            >
              <path d="M 136 308 C 122 292, 108 282, 92 278" fill="none" stroke="#5B6B51" strokeWidth="1.5" strokeLinecap="round" />
              <path
                d="M 114 287 C 102 278, 92 268, 84 274 C 90 278, 92 284, 82 288 C 94 290, 104 291, 114 287 Z"
                fill="#66775B"
                stroke="#46543E"
                strokeWidth="0.75"
              />
              <path d="M 144 308 C 158 290, 174 280, 188 274" fill="none" stroke="#5B6B51" strokeWidth="1.5" strokeLinecap="round" />
              <path
                d="M 164 286 C 174 274, 184 264, 194 270 C 188 276, 186 282, 196 286 C 184 289, 174 289, 164 286 Z"
                fill="#708164"
                stroke="#46543E"
                strokeWidth="0.75"
              />
            </g>

            {/* Articulated Lower Stem (y: 310 -> 212) */}
            <g
              className={`botanical-part origin-bottom ${
                isWilted
                  ? 'rotate-[11deg] translate-y-1.5'
                  : isStirring
                    ? 'rotate-[4deg] translate-y-0.5'
                    : 'rotate-0 translate-y-0'
              }`}
            >
              <path
                d="M 140 310 C 139 278, 141 246, 141 212"
                fill="none"
                stroke="url(#anemone-stem-grad)"
                strokeWidth="3.1"
                strokeLinecap="round"
              />
              <path
                d="M 139 308 C 138 278, 140 246, 140 214"
                fill="none"
                stroke="#A4B497"
                strokeWidth="0.65"
                opacity="0.55"
              />

              {/* Articulated Upper Stem + Involucre Collar + Flower Head (pivots seamlessly at y=214) */}
              <g
                className={`botanical-part bloom-delay-1 origin-bottom ${
                  isWilted
                    ? 'rotate-[20deg]'
                    : isStirring
                      ? 'rotate-[7deg]'
                      : 'rotate-0'
                }`}
              >
                <path
                  d="M 141 214 C 142 182, 142 150, 140 116"
                  fill="none"
                  stroke="url(#anemone-stem-grad)"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                />
                <path
                  d="M 140 212 C 141 182, 141 150, 139 118"
                  fill="none"
                  stroke="#A4B497"
                  strokeWidth="0.6"
                  opacity="0.55"
                />

                {/* Dissected Lacy Involucre Collar (gradually revealed & spread) */}
                <g
                  className={`botanical-part bloom-delay-2 origin-center ${
                    isWilted
                      ? 'rotate-[16deg] scale-74 opacity-45'
                      : isStirring
                        ? 'rotate-[6deg] scale-90 opacity-82'
                        : 'rotate-0 scale-100 opacity-100'
                  }`}
                >
                  <path
                    d="M 141 196 C 126 190, 114 176, 102 178 C 106 184, 102 188, 90 190 C 100 194, 104 200, 94 207 C 108 206, 116 202, 122 212 C 128 204, 134 200, 141 196 Z"
                    fill="#68795D"
                    stroke="#46543E"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M 138 196 C 122 192, 110 188, 96 190"
                    fill="none"
                    stroke="#9BAE8E"
                    strokeWidth="0.6"
                    opacity="0.6"
                  />
                  <path
                    d="M 142 195 C 156 187, 170 174, 182 178 C 178 184, 184 189, 192 192 C 180 196, 176 202, 184 209 C 172 208, 162 203, 156 212 C 152 203, 148 198, 142 195 Z"
                    fill="#728366"
                    stroke="#46543E"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M 145 195 C 160 191, 174 188, 186 191"
                    fill="none"
                    stroke="#A4B798"
                    strokeWidth="0.6"
                    opacity="0.6"
                  />
                  <path
                    d="M 141 197 C 134 210, 128 226, 132 238 C 137 228, 140 220, 144 232 C 147 220, 146 208, 141 197 Z"
                    fill="#5D6E52"
                    stroke="#46543E"
                    strokeWidth="0.75"
                  />
                </g>

                {/* Sculpted Anemone Blossom Head lifting smoothly from upper stem tip */}
                <g
                  className={`botanical-part bloom-delay-2 origin-bottom ${
                    isWilted
                      ? 'rotate-[40deg] scale-88'
                      : isStirring
                        ? 'rotate-[14deg] scale-95'
                        : 'rotate-0 scale-100'
                  }`}
                >
                  {/* Outer Ring: 3 individually sculpted back saucer petals */}
                  <g
                    className={`botanical-part bloom-delay-3 origin-bottom ${
                      isWilted ? 'scale-x-52 scale-y-88 translate-y-2' : isStirring ? 'scale-x-80' : 'scale-100'
                    }`}
                  >
                    <g filter="url(#anemone-petal-shadow)">
                      <path
                        d="M 140 112 C 118 94, 108 64, 122 44 C 131 34, 140 36, 148 39 C 163 45, 166 80, 140 112 Z"
                        fill="url(#anemone-petal-back)"
                        stroke="#8D6C69"
                        strokeWidth="0.8"
                      />
                      <path
                        d="M 140 106 C 136 82, 134 58, 138 40 M 136 94 C 128 76, 125 60, 127 48"
                        fill="none"
                        stroke="#AC8480"
                        strokeWidth="0.55"
                        opacity="0.48"
                      />
                    </g>

                    <g
                      filter="url(#anemone-petal-shadow)"
                      className={`botanical-part bloom-delay-3 origin-bottom ${
                        isWilted ? 'rotate-[24deg]' : isStirring ? 'rotate-[-16deg]' : 'rotate-[-56deg]'
                      }`}
                    >
                      <path
                        d="M 140 112 C 116 92, 110 58, 128 40 C 142 32, 158 42, 160 66 C 161 86, 152 102, 140 112 Z"
                        fill="url(#anemone-petal-back)"
                        stroke="#8D6C69"
                        strokeWidth="0.8"
                      />
                      <path
                        d="M 140 106 C 137 82, 137 58, 141 42"
                        fill="none"
                        stroke="#AC8480"
                        strokeWidth="0.55"
                        opacity="0.45"
                      />
                    </g>

                    <g
                      filter="url(#anemone-petal-shadow)"
                      className={`botanical-part bloom-delay-3 origin-bottom ${
                        isWilted ? 'rotate-[-24deg]' : isStirring ? 'rotate-[18deg]' : 'rotate-[54deg]'
                      }`}
                    >
                      <path
                        d="M 140 112 C 124 88, 122 52, 138 38 C 154 36, 168 54, 162 80 C 158 96, 150 104, 140 112 Z"
                        fill="url(#anemone-petal-back)"
                        stroke="#8D6C69"
                        strokeWidth="0.8"
                      />
                      <path
                        d="M 140 106 C 144 82, 146 58, 144 42"
                        fill="none"
                        stroke="#AC8480"
                        strokeWidth="0.55"
                        opacity="0.45"
                      />
                    </g>
                  </g>

                  {/* Dark Velvet Charcoal Boss & Concentric Midnight Stamen Halo */}
                  <g
                    className={`botanical-part bloom-delay-4 origin-center ${
                      isWilted ? 'opacity-15 scale-45' : isStirring ? 'opacity-72 scale-82' : 'opacity-100 scale-100'
                    }`}
                  >
                    <g stroke="#2B2732" strokeWidth="0.9" strokeLinecap="round">
                      <line x1="140" y1="104" x2="140" y2="83" />
                      <line x1="140" y1="104" x2="149" y2="85" />
                      <line x1="140" y1="104" x2="156" y2="91" />
                      <line x1="140" y1="104" x2="160" y2="100" />
                      <line x1="140" y1="104" x2="159" y2="110" />
                      <line x1="140" y1="104" x2="152" y2="119" />
                      <line x1="140" y1="104" x2="144" y2="124" />
                      <line x1="140" y1="104" x2="134" y2="123" />
                      <line x1="140" y1="104" x2="125" y2="118" />
                      <line x1="140" y1="104" x2="120" y2="109" />
                      <line x1="140" y1="104" x2="120" y2="98" />
                      <line x1="140" y1="104" x2="125" y2="89" />
                      <line x1="140" y1="104" x2="132" y2="84" />
                    </g>
                    <g fill="#221E29">
                      <ellipse cx="140" cy="82" rx="1.6" ry="2.2" />
                      <ellipse cx="150" cy="84" rx="1.6" ry="2.1" transform="rotate(24 150 84)" />
                      <ellipse cx="157" cy="90" rx="1.6" ry="2.1" transform="rotate(48 157 90)" />
                      <ellipse cx="161" cy="100" rx="2.1" ry="1.5" />
                      <ellipse cx="160" cy="111" rx="2.1" ry="1.5" transform="rotate(28 160 111)" />
                      <ellipse cx="153" cy="120" rx="1.7" ry="2.1" transform="rotate(-30 153 120)" />
                      <ellipse cx="144" cy="125" rx="1.6" ry="2.1" />
                      <ellipse cx="134" cy="124" rx="1.6" ry="2.1" />
                      <ellipse cx="124" cy="119" rx="1.7" ry="2.1" transform="rotate(30 124 119)" />
                      <ellipse cx="119" cy="109" rx="2.1" ry="1.5" transform="rotate(-24 119 109)" />
                      <ellipse cx="119" cy="98" rx="2.1" ry="1.5" />
                      <ellipse cx="124" cy="88" rx="1.6" ry="2.1" transform="rotate(-44 124 88)" />
                      <ellipse cx="132" cy="83" rx="1.6" ry="2.1" transform="rotate(-20 132 83)" />
                    </g>
                    <circle cx="140" cy="104" r="10.5" fill="url(#anemone-boss)" stroke="#48404F" strokeWidth="0.9" />
                    <circle cx="136.5" cy="100.5" r="2.8" fill="#5D5465" opacity="0.45" />
                    <circle cx="142" cy="106" r="1" fill="#463E4D" opacity="0.6" />
                    <circle cx="138" cy="107" r="0.9" fill="#463E4D" opacity="0.6" />
                  </g>

                  {/* Inner Ring: 4 individually shaped silky overlapping petals */}
                  <g
                    filter="url(#anemone-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-bottom ${
                      isWilted
                        ? 'rotate-[16deg] scale-x-68 scale-y-88'
                        : isStirring
                          ? 'rotate-[44deg] scale-90'
                          : 'rotate-[-102deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 140 110 C 118 90, 112 56, 132 42 C 145 36, 159 46, 159 68 C 159 88, 150 100, 140 110 Z"
                      fill="url(#anemone-petal-ivory)"
                      stroke="#8D6C69"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M 140 104 C 136 82, 136 60, 140 44 M 144 96 C 148 80, 150 64, 148 52"
                      fill="none"
                      stroke="#B58E8A"
                      strokeWidth="0.55"
                      opacity="0.45"
                    />
                  </g>

                  <g
                    filter="url(#anemone-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-bottom ${
                      isWilted
                        ? 'rotate-[-16deg] scale-x-68 scale-y-88'
                        : isStirring
                          ? 'rotate-[-44deg] scale-90'
                          : 'rotate-[104deg] scale-100'
                    }`}
                  >
                    <path
                      d="M 140 110 C 122 86, 120 52, 138 40 C 154 38, 166 54, 160 78 C 156 94, 148 102, 140 110 Z"
                      fill="url(#anemone-petal-blush)"
                      stroke="#8D6C69"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M 140 104 C 143 80, 144 58, 142 44"
                      fill="none"
                      stroke="#B58E8A"
                      strokeWidth="0.55"
                      opacity="0.45"
                    />
                  </g>

                  <g
                    filter="url(#anemone-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-bottom ${
                      isWilted
                        ? 'rotate-[8deg] scale-x-58 scale-y-86 opacity-95'
                        : isStirring
                          ? 'rotate-[138deg] scale-85 opacity-88'
                          : 'rotate-[-152deg] scale-96 opacity-95'
                    }`}
                  >
                    <path
                      d="M 140 110 C 118 86, 118 52, 138 42 C 155 40, 164 62, 156 84 C 152 96, 146 104, 140 110 Z"
                      fill="url(#anemone-petal-ivory)"
                      stroke="#8D6C69"
                      strokeWidth="0.8"
                    />
                  </g>

                  <g
                    filter="url(#anemone-petal-shadow)"
                    className={`botanical-part bloom-delay-4 origin-bottom ${
                      isWilted
                        ? 'rotate-[-8deg] scale-x-58 scale-y-86 opacity-95'
                        : isStirring
                          ? 'rotate-[-138deg] scale-85 opacity-88'
                          : 'rotate-[154deg] scale-96 opacity-95'
                    }`}
                  >
                    <path
                      d="M 140 110 C 120 84, 122 50, 141 42 C 158 44, 164 68, 154 88 C 150 98, 145 104, 140 110 Z"
                      fill="url(#anemone-petal-blush)"
                      stroke="#8D6C69"
                      strokeWidth="0.8"
                    />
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
