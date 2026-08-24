import type { SVGProps } from "react";

const BLUE = "#1a4b9c";
const ACCENT = "#3b86cf";

/**
 * EverGate mark — hex seal with ascending signal bars.
 * Two-tone: primary blue frame with an accent edge and accent lead bar.
 */
export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Hex frame */}
      <path
        d="M32 4 L56 18 V46 L32 60 L8 46 V18 Z"
        stroke={BLUE}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Accent edge — the "live" side of the seal */}
      <path
        d="M32 4 L56 18"
        stroke={ACCENT}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Ascending signal bars */}
      <path
        d="M22 44 V36"
        stroke={BLUE}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M32 44 V30"
        stroke={BLUE}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M42 44 V23"
        stroke={ACCENT}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
