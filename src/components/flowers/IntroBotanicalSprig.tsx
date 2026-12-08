export function IntroBotanicalSprig() {
  return (
    <svg
      viewBox="0 0 180 76"
      className="w-36 h-16 mx-auto text-[#6D7D63] opacity-85"
      aria-hidden="true"
    >
      {/* Delicate central botanical stem */}
      <path
        d="M 16 58 Q 62 46 90 38 Q 118 30 164 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path
        d="M 52 49 C 44 36, 36 26, 26 24 C 34 34, 42 44, 52 49 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      {/* Lower leaf */}
      <path
        d="M 74 43 C 80 54, 90 62, 102 64 C 92 54, 84 46, 74 43 Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      {/* Upper leaf */}
      <path
        d="M 116 31 C 110 18, 106 10, 96 7 C 102 18, 108 25, 116 31 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      {/* Small opening blossom silhouette at tip */}
      <path
        d="M 164 18 C 156 12, 152 6, 158 3 C 164 6, 165 12, 164 18 Z"
        fill="#FAF7F0"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      <path
        d="M 164 18 C 168 10, 174 8, 177 13 C 175 18, 169 19, 164 18 Z"
        fill="#FAF7F0"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      <circle cx="164" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}
