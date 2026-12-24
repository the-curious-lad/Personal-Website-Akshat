interface RoyalCrestProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Original royal crown + 07 geometric crest inspired by classic Madridismo
 * without reproducing any trademarked club emblem.
 */
export function RoyalCrest({ variant = 'dark', size = 'md' }: RoyalCrestProps) {
  const dims =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11';
  const isLight = variant === 'light';

  return (
    <svg
      viewBox="0 0 80 88"
      className={dims}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Royal Crown */}
      <path
        d="M24 20L29 10L40 16L51 10L56 20H24Z"
        fill="#C8A96A"
        stroke={isLight ? '#101A30' : '#F8F7F2'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="9" r="2" fill="#DFC48D" />
      <circle cx="40" cy="7.5" r="2.4" fill="#DFC48D" />
      <circle cx="51" cy="9" r="2" fill="#DFC48D" />
      <rect x="23" y="21" width="34" height="4" rx="2" fill="#C8A96A" />

      {/* Outer Shield / Medallion */}
      <circle
        cx="40"
        cy="54"
        r="26"
        fill={isLight ? '#F8F7F2' : '#101A30'}
        stroke="#C8A96A"
        strokeWidth="2.5"
      />
      <circle
        cx="40"
        cy="54"
        r="21.5"
        stroke={isLight ? '#101A30' : '#F8F7F2'}
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Diagonal Royal Sash */}
      <path
        d="M22 68L54 36L58 40L26 72Z"
        fill="#C8A96A"
        fillOpacity="0.28"
      />

      {/* Bold 07 Monogram */}
      <text
        x="40"
        y="62"
        textAnchor="middle"
        fill={isLight ? '#101A30' : '#F8F7F2'}
        fontSize="24"
        fontWeight="800"
        fontFamily="Bebas Neue, Impact, sans-serif"
        letterSpacing="1.5"
      >
        07
      </text>
    </svg>
  );
}
