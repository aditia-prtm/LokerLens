/**
 * LokerLens brand logo — a magnifying lens with a target reticle inside.
 * Renders inline SVG so it inherits color from `currentColor` when
 * `mono` is true, or uses the brand palette by default.
 */
export function Logo({
  size = 32,
  mono = false,
  className,
}: {
  /** Width and height in px. */
  size?: number;
  /** When true the logo renders in currentColor (useful on dark backgrounds). */
  mono?: boolean;
  className?: string;
}) {
  const stroke = mono ? "currentColor" : "#0f5132";
  const fill = mono ? "none" : "#ecfdf5";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
      role="img"
    >
      {/* Lens circle */}
      <circle cx="14" cy="14" r="10.5" stroke={stroke} strokeWidth="2.5" fill={fill} />
      {/* Inner crosshair / target reticle */}
      <circle cx="14" cy="14" r="4" stroke={stroke} strokeWidth="1.5" fill="none" />
      {/* Vertical ticks */}
      <line x1="14" y1="6" x2="14" y2="9" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="14" y1="19" x2="14" y2="22" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      {/* Horizontal ticks */}
      <line x1="6" y1="14" x2="9" y2="14" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="19" y1="14" x2="22" y2="14" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      {/* Lens handle */}
      <line x1="22" y1="22" x2="29" y2="29" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
