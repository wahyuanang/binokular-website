'use client';

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type ProductCoverageMarqueeProps = {
  items: readonly string[];
  label: string;
};

export function ProductCoverageMarquee({
  items,
  label,
}: ProductCoverageMarqueeProps) {
  const coverageItems = [label, ...items];
  const x = useMotionValue("0%");
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    animation.current = animate(x, ["0%", "-50%"], {
      duration: 34,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => animation.current?.stop();
  }, [prefersReducedMotion, x]);

  const pause = () => animation.current?.pause();
  const resume = () => animation.current?.play();

  return (
    <section
      className="product-coverage-marquee overflow-hidden bg-primary py-5 text-white"
      role="region"
      aria-label="Media coverage types"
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
          className={`product-coverage-track flex w-max items-center text-sm ${prefersReducedMotion ? "product-coverage-static" : ""}`}
          style={{ x }}
        >
          {[false, ...(!prefersReducedMotion ? [true] : [])].map((isClone) => (
            <div className="product-coverage-set flex shrink-0 items-center gap-5" key={isClone ? "clone" : "items"}>
              {coverageItems.map((item, index) => (
                <span
                  key={`${index}-${item}`}
                  className={`inline-flex items-center gap-5 whitespace-nowrap ${index === 0 ? "text-[10px] font-semibold tracking-wide text-white/60" : ""}`}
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
