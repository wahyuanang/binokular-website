import type {SVGProps} from 'react';

const RING_RADIUS = 44;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_GAP = 13;
const RING_SEGMENT = RING_CIRCUMFERENCE / 4 - RING_GAP;

/**
 * The Binokular lens mark (the icon part of the logo), drawn in SVG.
 * The red parts use `currentColor`, so set the color with a text class, e.g. `text-primary`.
 */
type BinokularMarkProps = SVGProps<SVGSVGElement> & {
  /** Extra classes for the four outer arcs, e.g. an animation that turns the ring around the centre. */
  ringClassName?: string;
  /** Stroke width of the four outer arcs, in viewBox units (the mark is 100 wide). */
  ringWidth?: number;
};

export function BinokularMark({ ringClassName, ringWidth = 9, ...props }: BinokularMarkProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      {/* Four outer arcs, centred on top, right, bottom and left. Transforms turn around the mark's centre. */}
      <circle
        cx="50"
        cy="50"
        r={RING_RADIUS}
        stroke="currentColor"
        strokeWidth={ringWidth}
        strokeDasharray={`${RING_SEGMENT} ${RING_GAP}`}
        strokeDashoffset={RING_SEGMENT / 2}
        className={ringClassName}
        style={{ transformBox: 'view-box', transformOrigin: '50% 50%' }}
      />
      <circle cx="50" cy="50" r="31" fill="currentColor" />
      {/* Lens glare: one solid white oval near the top of the disc, with a thin red edge above it. */}
      <ellipse cx="50" cy="32" rx="19.5" ry="10.5" fill="#fff" />
    </svg>
  );
}
