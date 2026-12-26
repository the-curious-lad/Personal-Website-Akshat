interface RoyalCrestProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Metallic champagne-gold engraved royal crown + 07 geometric monogram crest.
 */
export function RoyalCrest({ variant = 'dark', size = 'md' }: RoyalCrestProps) {
  const dims =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11';
  const isLight = variant === 'light';
  const gradId = `goldGrad-${variant}-${size}`;

  return (
    <svg
      viewBox="0 0 84 94"
      className={`${dims} drop-shadow-[0_4px_12px_rgba(200,169,106,0.32)]`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3DFA8" />
          <stop offset="48%" stopColor="#C8A96A" />
          <stop offset="100%" stopColor="#8E6F32" />
        </linearGradient>
      </defs>

      {/* Intricate Royal Crown */}
      <path
        d="M23 22L27 10L35 16.5L42 8L49 16.5L57 10L61 22H23Z"
        fill={`url(#${gradId})`}
        stroke={isLight ? '#101A30' : '#F8F7F2'}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="9.5" r="1.9" fill="#F3DFA8" />
      <circle cx="42" cy="7" r="2.3" fill="#F3DFA8" />
      <circle cx="57" cy="9.5" r="1.9" fill="#F3DFA8" />
      <rect x="22" y="23" width="40" height="4.5" rx="2" fill={`url(#${gradId})`} />

      {/* Outer Medallion Ring */}
      <circle
        cx="42"
        cy="58"
        r="28"
        fill={isLight ? '#F8F7F2' : '#0B0E14'}
        stroke={`url(#${gradId})`}
        strokeWidth="3"
      />
      <circle
        cx="42"
        cy="58"
        r="23"
        stroke={isLight ? '#101A30' : '#C8A96A'}
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Diagonal Royal Sash */}
      <path d="M23 73L57 39L61 43L27 77Z" fill={`url(#${gradId})`} fillOpacity="0.32" />

      {/* Bold 07 Monogram */}
      <text
        x="42"
        y="66.5"
        textAnchor="middle"
        fill={isLight ? '#101A30' : '#F8F7F2'}
        fontSize="25"
        fontWeight="800"
        fontFamily="Bebas Neue, Impact, sans-serif"
        letterSpacing="1.6"
      >
        07
      </text>
    </svg>
  );
}
