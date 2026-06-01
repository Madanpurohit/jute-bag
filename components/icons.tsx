/**
 * Hand-tuned line icons for the values strip. Thin, rounded strokes that
 * read as drawn rather than stock — matching the editorial, natural tone.
 */
import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 36c0-13 9-22 24-24-2 15-11 24-24 24Z" />
      <path d="M12 36c6-9 13-15 21-18" />
    </svg>
  );
}

export function WeaveIcon(props: SVGProps<SVGSVGElement>) {
  // Durable — interwoven threads.
  return (
    <svg {...base} {...props}>
      <path d="M12 18h24M12 24h24M12 30h24" />
      <path d="M18 12v24M24 12v24M30 12v24" opacity="0.55" />
    </svg>
  );
}

export function HandIcon(props: SVGProps<SVGSVGElement>) {
  // Handcrafted — an open, making hand.
  return (
    <svg {...base} {...props}>
      <path d="M18 28V16a2.5 2.5 0 0 1 5 0v9" />
      <path d="M23 22v-8a2.5 2.5 0 0 1 5 0v11" />
      <path d="M28 23v-6a2.5 2.5 0 0 1 5 0v13c0 5-4 9-9 9h-2c-3 0-5-1-7-4l-4-7a2.6 2.6 0 0 1 4-3l3 3" />
    </svg>
  );
}

export function SproutIcon(props: SVGProps<SVGSVGElement>) {
  // Conscious Choice — a growing sprout.
  return (
    <svg {...base} {...props}>
      <path d="M24 36V20" />
      <path d="M24 24c-3 0-7-1-9-4-1-2-1-5-1-5s3 0 5 1c3 2 5 5 5 8Z" />
      <path d="M24 22c2-1 5-2 8-1 2 0 4 2 4 2s-2 2-4 3c-3 1-6 0-8-1Z" />
      <path d="M16 40h16" />
    </svg>
  );
}

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
