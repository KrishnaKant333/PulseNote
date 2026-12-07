interface BrandMarkProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

const SIZE_MAP = {
  sm: { width: 25, height: 20 },
  md: { width: 30, height: 24 },
} as const;

/**
 * Custom asymmetric acoustic waveform mark and Syne wordmark for PulseNote.
 */
export function BrandMark({ size = 'md', showWordmark = true }: BrandMarkProps) {
  const dimensions = SIZE_MAP[size];

  return (
    <span className={`brand-identity brand-identity--${size}`}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="0 0 30 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-waveform"
        aria-hidden="true"
      >
        <rect x="2" y="10" width="2" height="4" rx="1" fill="#F4F4F5" fillOpacity="0.6" />
        <rect x="6" y="6" width="2" height="12" rx="1" fill="#F4F4F5" />
        <rect x="10" y="2" width="2" height="20" rx="1" fill="#F59E0B" />
        <rect x="14" y="5" width="2" height="14" rx="1" fill="#F59E0B" />
        <rect x="18" y="8" width="2" height="8" rx="1" fill="#F4F4F5" />
        <rect x="22" y="4" width="2" height="16" rx="1" fill="#F4F4F5" />
        <rect x="26" y="9" width="2" height="6" rx="1" fill="#F4F4F5" fillOpacity="0.6" />
      </svg>
      {showWordmark && <span className="brand-wordmark">PulseNote</span>}
    </span>
  );
}
