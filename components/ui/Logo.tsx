/**
 * StackMatch brand mark — interlocking stacked links.
 * Renders inline SVG so it inherits color from `currentColor` when
 * `mono` is true, or uses the dark brand ink by default.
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
  const stroke = mono ? "currentColor" : "#09090b";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="4 5 56 56"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
      role="img"
    >
      <g
        fill="none"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M48 11H26A8.5 8.5 0 0 0 26 28H36" />
        <path
          d="M48 11H26A8.5 8.5 0 0 0 26 28H36"
          transform="rotate(180 32 33)"
        />
      </g>
    </svg>
  );
}
