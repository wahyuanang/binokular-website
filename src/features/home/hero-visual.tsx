"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { Activity, BellRing, FileText, Gauge, Radio, Search, ShieldAlert, Target, TrendingUp, UsersRound } from "lucide-react";

// Four chips per side, 100px apart (same rhythm as the original 388px-tall card), stepping outward.
const CHIP_TOPS = [28, 128, 228, 328];
const positions: CSSProperties[] = [
  ...[10, 7.5, 5, 2.5].map((left, i) => ({ left: `${left}%`, top: CHIP_TOPS[i] })),
  ...[8, 6, 4, 2].map((right, i) => ({ right: `${right}%`, top: CHIP_TOPS[i] })),
];
// One left chip and one right chip (random rows, independent of each other) change together every STAGGER_MS.
const STAGGER_MS = 1500;

function shuffle<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
// Pick the badge animation: "float" | "slide" | "pop" | "flip" | "rise" (the previous one).
// `dir` is -1 for the left column and 1 for the right column.
const ANIMATION: keyof typeof VARIANTS = "pop";
const VARIANTS = {
  // Very gentle: slow fade with a tiny drift and scale, like the chip is floating into place.
  float: {
    initial: (_dir: number) => ({ opacity: 0, y: 8, scale: 0.97 }),
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: (_dir: number) => ({ opacity: 0, y: -6, scale: 0.98 }),
    transition: { duration: 2, ease: [0.4, 0, 0.2, 1] as const },
  },
  // Slides in from its own side (outside), leaves toward the showcase, with a soft blur.
  slide: {
    initial: (dir: number) => ({ opacity: 0, x: dir * 28 }),
    animate: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: -dir * 16 }),
    transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const },
  },
  // Slow pop-up: grows from a small scale with a soft overshoot, then settles.
  pop: {
    initial: (_dir: number) => ({ opacity: 0, scale: 0.55 }),
    animate: { opacity: 1, scale: 1 },
    exit: (_dir: number) => ({ opacity: 0, scale: 0.8 }),
    transition: { duration: 1.5, ease: [0.34, 1.35, 0.5, 1] as const },
  },
  // 3D card flip around the X axis.
  flip: {
    initial: (_dir: number) => ({ opacity: 0, rotateX: -60, transformPerspective: 800 }),
    animate: { opacity: 1, rotateX: 0, transformPerspective: 800 },
    exit: (_dir: number) => ({ opacity: 0, rotateX: 60, transformPerspective: 800 }),
    transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] as const },
  },
  // Original: rises from below, exits upward.
  rise: {
    initial: (_dir: number) => ({ opacity: 0, y: 18 }),
    animate: { opacity: 1, y: 0 },
    exit: (_dir: number) => ({ opacity: 0, y: -14 }),
    transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] as const },
  },
};
const variant = VARIANTS[ANIMATION];
const icons = [TrendingUp, Activity, ShieldAlert, UsersRound, BellRing, Radio, Target, FileText, Search, Gauge];

export function HeroVisual({ items, showcaseAlt }: { items: readonly string[]; showcaseAlt: string }) {
  // `shown[slot]` is the item index shown in that slot. Slots 0-3 are the left column, 4-7 the right one.
  // Items beyond the 8 visible slots are a spare pool, so a change never duplicates a visible chip.
  const [shown, setShown] = useState<number[]>(() => positions.map((_, slot) => slot % items.length));
  const reduceMotion = useReducedMotion();
  // Desktop shows 4 rows per side; tablets show only the first 2 (smaller chips). Phones show none.
  const [rows, setRows] = useState(4);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setRows(query.matches ? 4 : 2);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Decorative rotation: keep running even when the OS asks for reduced motion
    // (only the slide offsets below are removed in that case).
    if (items.length < positions.length + 2) return;
    const stride = positions.length / 2;
    const refill = () => shuffle(Array.from({ length: rows }, (_, row) => row));
    let leftBag: number[] = [];
    let rightBag: number[] = [];
    let lastLeft = -1;
    let lastRight = -1;
    const timer = window.setInterval(() => {
      // Left and right pick their row independently (e.g. left row 1 with right row 3),
      // each side going through all its rows before repeating one.
      if (leftBag.length === 0) leftBag = refill();
      if (rightBag.length === 0) rightBag = refill();
      // Avoid repeating the same row on the same side across bag refills.
      if (leftBag.length === rows && leftBag[leftBag.length - 1] === lastLeft) leftBag.unshift(leftBag.pop() as number);
      if (rightBag.length === rows && rightBag[rightBag.length - 1] === lastRight) rightBag.unshift(rightBag.pop() as number);
      lastLeft = leftBag.pop() as number;
      lastRight = rightBag.pop() as number;
      const leftSlot = lastLeft;
      const rightSlot = lastRight + stride;
      setShown((current) => {
        const visible = new Set(current);
        const spare = shuffle(Array.from({ length: items.length }, (_, i) => i).filter((i) => !visible.has(i)));
        const next = [...current];
        next[leftSlot] = spare[0]; // both chips change together
        next[rightSlot] = spare[1];
        return next;
      });
    }, STAGGER_MS);
    return () => window.clearInterval(timer);
  }, [items.length, rows]);

  return (
    <div className="hero-visual-stage relative mx-auto mt-8 w-full sm:mt-9">
      <div className="relative mx-auto w-[94%] sm:w-[86%] lg:w-[78%]">
        {/* Red card is 458/556 of the showcase render height in Figma (Hero / Product Showcase). */}
        <div className="absolute inset-x-0 top-0 h-[82%] rounded-t-[28px] bg-[linear-gradient(180deg,#a91e26_0%,#b72d35_30%,rgba(195,87,92,.8)_59%,rgba(248,232,233,.58)_84%,transparent_100%)] sm:rounded-t-[42px]" />
        {/* The export includes window shadows: 14px of bleed on each side of the 1050px card. */}
        <div className="relative z-5 -ml-[1.333%] aspect-3234/1671 w-[102.667%]">
          <Image
            src="/images/home/hero-product-showcase.webp"
            alt={showcaseAlt}
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 82vw, (min-width: 640px) 90vw, 97vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-6 h-[34%] bg-[linear-gradient(180deg,rgba(255,253,253,0)_0%,rgba(255,253,253,.92)_70%,#fffdfd_100%)]" />

      <div className="sr-only">{items.join(", ")}</div>
      {positions.map((position, slot) => {
        const index = shown[slot];
        const Icon = icons[index % icons.length];
        return (
          // Default (sync) mode: old and new chip crossfade instead of waiting for each other.
          <AnimatePresence key={slot} initial={false}>
            <motion.span
              key={`${slot}-${index}`}
              aria-hidden="true"
              initial={reduceMotion ? { opacity: 0 } : variant.initial(slot < 4 ? -1 : 1)}
              animate={reduceMotion ? { opacity: 1 } : variant.animate}
              exit={reduceMotion ? { opacity: 0 } : variant.exit(slot < 4 ? -1 : 1)}
              transition={reduceMotion ? { duration: 0.25 } : variant.transition}
              style={position}
              className={`absolute z-10 h-8 w-[240px] items-center justify-center gap-2 overflow-hidden rounded-full border border-white/90 bg-white px-3 text-xs font-medium text-[#211d1f] shadow-[0_6px_18px_rgba(52,21,23,.1)] lg:h-9 lg:w-[270px] lg:gap-2.5 lg:px-4 lg:text-sm ${slot % 4 < 2 ? "hidden md:inline-flex" : "hidden lg:inline-flex"}`}
            >
              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">{items[index]}</span>
            </motion.span>
          </AnimatePresence>
        );
      })}
    </div>
  );
}
