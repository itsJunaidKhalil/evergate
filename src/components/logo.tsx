import type { SVGProps } from "react";

/** EverGate mark — hexagonal tech seal with EG monogram (not a gate/arch). */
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
      <path
        d="M32 3L55 16.5V47.5L32 61L9 47.5V16.5L32 3Z"
        stroke="currentColor"
        strokeWidth="3.25"
        strokeLinejoin="round"
      />
      {/* Stylized E */}
      <path
        d="M18 22h14M18 32h11M18 42h14M18 22v20"
        stroke="currentColor"
        strokeWidth="3.25"
        strokeLinecap="square"
      />
      {/* Stylized G */}
      <path
        d="M46 24.5c-1.4-2.6-4.2-4.2-7.4-4.2-4.9 0-8.6 3.6-8.6 8.7s3.7 8.7 8.6 8.7c2.9 0 5.4-1.2 6.9-3.2"
        stroke="currentColor"
        strokeWidth="3.25"
        strokeLinecap="square"
      />
      <path
        d="M37 32.5h9.5V38"
        stroke="currentColor"
        strokeWidth="3.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
