"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Testimonial = { quote: string; name: string };

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_ADVANCE_MS = 8500;
const TRANSITION_DURATION = 0.8;

export function TestimonialsCarousel({ items }: { items: readonly Testimonial[] }) {
  const t = useTranslations("home.testimonials");
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Auto-advance is decorative, so it keeps running under reduced motion (the slide offsets are removed below).
    if (items.length < 2) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % items.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const featured = items[activeIndex];
  const supporting = items.filter((_, index) => index !== activeIndex);

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[1.2fr_.85fr]">
        {/* Featured card: old and new cross-fade in the same spot (no wait between them), so a click feels continuous. */}
        <div className="relative min-h-[250px] lg:h-[350px] lg:min-h-0">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.article
              key={featured.name}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
              transition={{ duration: TRANSITION_DURATION, ease: EASE }}
              className="flex h-full min-h-[250px] flex-col rounded-[18px] bg-primary px-6 py-7 text-white sm:px-7 sm:py-8 lg:min-h-0 lg:pt-[76px]"
            >
              <div className="flex-1">
                <span className="block font-heading text-xl font-bold leading-none" aria-hidden="true">“</span>
                <blockquote className="mt-1 text-base font-medium leading-5 sm:text-[22px] sm:leading-[1.2]">{featured.quote}</blockquote>
              </div>
              <div className="mt-5 border-t border-white/60 pt-5"><p className="text-sm font-medium leading-5 sm:text-base">{featured.name}</p></div>
            </motion.article>
          </AnimatePresence>
        </div>
        {/* Side cards are keyed by person and use `layout`, so they glide to their new slot instead of remounting. */}
        <div className="relative grid gap-3 lg:grid-rows-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {supporting.map((item) => (
              <motion.button
                key={item.name}
                layout
                type="button"
                onClick={() => setActiveIndex(items.indexOf(item))}
                aria-label={t("feature", { name: item.name })}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                transition={{ duration: TRANSITION_DURATION, ease: EASE, layout: { duration: TRANSITION_DURATION, ease: EASE } }}
                className="flex min-h-[128px] cursor-pointer flex-col justify-center rounded-[18px] border border-[#bdc1c9] bg-transparent px-4 py-4 text-left transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 lg:min-h-0"
              >
                <span className="text-xs leading-[1.45] text-palette-grey-normal sm:text-sm">{item.quote}</span>
                <div className="mt-3 border-t border-primary/60 pt-3"><p className="text-[11px] font-medium text-palette-grey-normal sm:text-xs">{item.name}</p></div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2" aria-label={t("position", { current: activeIndex + 1, total: items.length })}>
        {items.map((item, index) => <button key={`${index}-${item.name}`} type="button" aria-label={t("show", { number: index + 1 })} aria-current={index === activeIndex} onClick={() => setActiveIndex(index)} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-primary" : "w-1.5 bg-primary/25"}`} />)}
      </div>
    </>
  );
}
