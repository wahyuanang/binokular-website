"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Testimonial = { quote: string; name: string };

export function TestimonialsCarousel({ items }: { items: readonly Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || items.length < 2) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % items.length), 6500);
    return () => window.clearInterval(timer);
  }, [activeIndex, items.length, reduceMotion]);

  const featured = items[activeIndex];
  const supporting = items.filter((_, index) => index !== activeIndex);

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[1.2fr_.85fr]">
        <motion.article key={featured.name} initial={reduceMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="flex min-h-[250px] flex-col rounded-[18px] bg-primary px-6 py-7 text-white sm:px-7 sm:py-8 lg:h-[350px] lg:min-h-0 lg:pt-[76px]">
          <div className="flex-1">
            <span className="block font-heading text-xl font-bold leading-none" aria-hidden="true">“</span>
            <blockquote className="mt-1 text-base font-medium leading-5 sm:text-[22px] sm:leading-[1.2]">{featured.quote}</blockquote>
          </div>
          <div className="mt-5 border-t border-white/60 pt-5"><p className="text-sm font-medium leading-5 sm:text-base">{featured.name}</p></div>
        </motion.article>
        <div className="grid gap-3 lg:grid-rows-2">
          {supporting.map((item, index) => (
            <motion.button
              key={`${activeIndex}-${index}-${item.name}`}
              type="button"
              onClick={() => setActiveIndex(items.indexOf(item))}
              aria-label={`Feature testimonial from ${item.name}`}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="flex min-h-[128px] cursor-pointer flex-col justify-center rounded-[18px] border border-[#bdc1c9] bg-transparent px-4 py-4 text-left transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 lg:min-h-0"
            >
              <span className="text-xs leading-[1.45] text-palette-grey-normal sm:text-sm">{item.quote}</span>
              <div className="mt-3 border-t border-primary/60 pt-3"><p className="text-[11px] font-medium text-palette-grey-normal sm:text-xs">{item.name}</p></div>
            </motion.button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2" aria-label={`Testimonial ${activeIndex + 1} of ${items.length}`}>
        {items.map((item, index) => <button key={`${index}-${item.name}`} type="button" aria-label={`Show testimonial ${index + 1}`} aria-current={index === activeIndex} onClick={() => setActiveIndex(index)} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-primary" : "w-1.5 bg-primary/25"}`} />)}
      </div>
    </>
  );
}
