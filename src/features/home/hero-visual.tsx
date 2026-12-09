"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { Activity, BellRing, FileText, Radio, ShieldAlert, Target, TrendingUp, UsersRound } from "lucide-react";

// Four chips per side, 100px apart (same rhythm as the original 388px-tall card), stepping outward.
const CHIP_TOPS = [28, 128, 228, 328];
const positions: CSSProperties[] = [
  ...[10, 7.5, 5, 2.5].map((left, i) => ({ left: `${left}%`, top: CHIP_TOPS[i] })),
  ...[8, 6, 4, 2].map((right, i) => ({ right: `${right}%`, top: CHIP_TOPS[i] })),
];
const icons = [TrendingUp, Activity, ShieldAlert, UsersRound, BellRing, Radio, Target, FileText];

export function HeroVisual({ items, showcaseAlt }: { items: readonly string[]; showcaseAlt: string }) {
  const [offset, setOffset] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Decorative rotation: keep running even when the OS asks for reduced motion
    // (only the slide offsets below are removed in that case).
    if (items.length < 2) return;
    const timer = window.setInterval(() => setOffset((current) => (current + 1) % items.length), 2400);
    return () => window.clearInterval(timer);
  }, [items.length]);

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
        const index = (offset + slot) % items.length;
        const Icon = icons[index % icons.length];
        return (
          <AnimatePresence key={slot} mode="wait" initial={false}>
            <motion.span
              key={`${slot}-${index}`}
              aria-hidden="true"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: reduceMotion ? 0.25 : 0.42, ease: "easeOut" }}
              style={position}
              className={`absolute z-10 hidden h-9 w-[min(48%,240px)] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/90 bg-white px-4 text-sm font-medium text-[#211d1f] shadow-[0_6px_18px_rgba(52,21,23,.1)] sm:w-[270px] lg:inline-flex`}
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
