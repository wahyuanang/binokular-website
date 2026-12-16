'use client';

import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

type ProductCoverageMarqueeProps = {
  items: readonly string[];
};

export function ProductCoverageMarquee({
  items,
}: ProductCoverageMarqueeProps) {
  const t = useTranslations("product");
  const coverageItems = items;
  const x = useMotionValue("0%");
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  // Decorative marquee: intentionally ignores prefers-reduced-motion (slow, pausable on hover/focus).

  useEffect(() => {
    animation.current = animate(x, ["0%", "-12.5%"], {
      duration: 34,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => animation.current?.stop();
  }, [x]);

  const pause = () => animation.current?.pause();
  const resume = () => animation.current?.play();

  return (
    <section
      className="product-coverage-marquee overflow-hidden bg-primary py-5 text-white"
      role="region"
      aria-label={t("coverageLabel")}
      tabIndex={0}
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocus={pause}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resume();
      }}
    >
      <span className="sr-only">{coverageItems.join(", ")}</span>
      <div className="product-coverage-window" aria-hidden="true">
        <motion.div
          className={`product-coverage-track flex w-max items-center text-sm`}
          style={{ x }}
        >
          {Array.from({length: 8}, (_, copyIndex) => (
            <div className="product-coverage-set flex shrink-0 items-center gap-5" key={`copy-${copyIndex}`}>
              {coverageItems.map((item, index) => (
                <span
                  key={`${index}-${item}`}
                  className="inline-flex items-center gap-5 whitespace-nowrap"
                >
                  {item}
                  <b className="size-1 rounded-full bg-white/55" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
