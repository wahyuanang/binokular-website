"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Activity, BellRing, Radio, ShieldAlert, TrendingUp, UsersRound } from "lucide-react";

const positions = [
  "left-[10%] top-[7%]",
  "left-[7%] top-[33%]",
  "left-[4%] top-[59%]",
  "right-[8%] top-[7%]",
  "right-[6%] top-[33%]",
  "right-[4%] top-[59%]",
];
const icons = [TrendingUp, Activity, ShieldAlert, UsersRound, BellRing, Radio];

export function HeroVisual({ items }: { items: readonly string[] }) {
  const [offset, setOffset] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || items.length < 2) return;
    const timer = window.setInterval(() => setOffset((current) => (current + 1) % items.length), 2400);
    return () => window.clearInterval(timer);
  }, [items.length, reduceMotion]);

  return (
    <div className="hero-visual-stage relative mx-auto mt-8 h-[350px] w-full sm:mt-9 sm:h-[388px]" role="img" aria-label={items.join(', ')}>
      <div className="absolute left-1/2 top-0 h-full w-[86%] -translate-x-1/2 rounded-t-[34px] bg-[linear-gradient(180deg,#a91e26_0%,#b72d35_30%,rgba(195,87,92,.8)_59%,rgba(248,232,233,.58)_84%,transparent_100%)] sm:w-[80%] sm:rounded-t-[42px] lg:w-[76%]" />
      {positions.map((position, slot) => {
        const index = (offset + slot) % items.length;
        const Icon = icons[index % icons.length];
        return (
          <AnimatePresence key={slot} mode="wait" initial={false}>
            <motion.span
              key={`${slot}-${index}`}
              initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
              className={`absolute z-10 inline-flex max-w-[48%] items-center gap-2 rounded-full border border-white/90 bg-white px-3 py-2 text-[11px] font-medium text-[#211d1f] shadow-[0_6px_18px_rgba(52,21,23,.1)] sm:max-w-none sm:gap-2.5 sm:px-4 sm:text-[13px] ${slot > 2 ? "hidden sm:inline-flex" : ""} ${position}`}
            >
              <Icon className="size-3.5 shrink-0 text-primary sm:size-4" aria-hidden="true" />
              <span className="truncate">{items[index]}</span>
            </motion.span>
          </AnimatePresence>
        );
      })}
    </div>
  );
}
