/**
 * Minimal quiet geometric crest featuring an understated 07 motif.
 */
export function RoyalCrest() {
  return (
    <svg
      viewBox="0 0 36 40"
      className="h-8 w-8 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M11 9L13.5 4.5L18 7.5L22.5 4.5L25 9H11Z"
        stroke="#C8A96A"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="24" r="12" fill="#101A30" stroke="#C8A96A" strokeWidth="1.25" />
      <text
        x="18"
        y="28"
        textAnchor="middle"
        fill="#F8F7F2"
        fontSize="11"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.5"
      >
        07
      </text>
    </svg>
  );
}
