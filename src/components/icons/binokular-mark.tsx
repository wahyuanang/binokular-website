import type {SVGProps} from 'react';

const RING_RADIUS = 44;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_GAP = 13;
const RING_SEGMENT = RING_CIRCUMFERENCE / 4 - RING_GAP;

/**
 * The Binokular lens mark (the icon part of the logo), drawn in SVG.
 * The red parts use `currentColor`, so set the color with a text class, e.g. `text-primary`.
 */
export function BinokularMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      {/* Four outer arcs, centred on top, right, bottom and left. */}
      <circle
        cx="50"
        cy="50"
        r={RING_RADIUS}
        stroke="currentColor"
        strokeWidth="9"
        strokeDasharray={`${RING_SEGMENT} ${RING_GAP}`}
        strokeDashoffset={RING_SEGMENT / 2}
      />
      <circle cx="50" cy="50" r="31" fill="currentColor" />
      {/* Lens glare. */}
      <ellipse cx="50" cy="36" rx="20" ry="11.5" fill="#fff" />
      <ellipse cx="50" cy="39.5" rx="15.5" ry="7.5" fill="currentColor" />
    </svg>
  );
}
