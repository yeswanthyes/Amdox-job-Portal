// Shared logo components used across the app

// Icon only (the dark square with X + blue accent)
export function AmdoxIcon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dark rounded square background */}
      <rect width="40" height="40" rx="8" fill="#1B2D45"/>
      {/* Left half of X — white */}
      <path d="M10 10 L20 20 L10 30 L14 30 L22 22 L22 18 L14 10 Z" fill="white"/>
      {/* Right half of X — white */}
      <path d="M30 10 L20 20 L30 30 L26 30 L18 22 L18 18 L26 10 Z" fill="white"/>
      {/* Blue diagonal accent stroke */}
      <path d="M13 30 L27 10" stroke="#4A90E2" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}

// Icon + wordmark (horizontal lockup)
export function AmdoxLogo({ iconSize = 34, textSize = 20 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
      <AmdoxIcon size={iconSize} />
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: textSize,
        fontWeight: 700,
        color: '#1B2D45',
        letterSpacing: '-0.5px',
        lineHeight: 1,
      }}>
        Amdox
      </span>
    </span>
  );
}

// Small icon-only for favicon / compact uses
export function AmdoxIconSm() {
  return <AmdoxIcon size={28} />;
}
