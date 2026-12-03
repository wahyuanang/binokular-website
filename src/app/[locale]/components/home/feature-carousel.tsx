"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { homeFeatureData } from "@/data/home";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type FeatureCopy = { title: string; description: string };
type FeatureCarouselProps = {
  copy: { moreInformation: string; slides: Record<string, FeatureCopy> };
};

const socialIcons = [
  {
    name: "TikTok",
    src: "/images/elements/social-tiktok.svg",
    width: 24,
    height: 24,
  },
  {
    name: "YouTube",
    src: "/images/elements/social-youtube.svg",
    width: 16,
    height: 16,
  },
  {
    name: "Instagram",
    src: "/images/elements/social-instagram.svg",
    width: 20,
    height: 20,
  },
  {
    name: "Facebook",
    src: "/images/elements/social-facebook.svg",
    width: 20,
    height: 20,
  },
] as const;

export function FeatureCarousel({ copy }: FeatureCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % homeFeatureData.length), 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);
  const feature = homeFeatureData[activeIndex];
  const slideCopy = copy.slides[feature.key];
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");

  return (
    <div className="grid gap-8 rounded-[28px] border border-white bg-white p-6 shadow-[0_4px_32px_rgba(84,84,84,.14)] sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-12 lg:p-12">
      <motion.div layout transition={{layout: {duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1]}}} className="flex h-full min-h-[330px] flex-col sm:min-h-[360px] lg:h-[430px] lg:min-h-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={feature.key}
            initial={reduceMotion ? false : {opacity: 0, x: 24}}
            animate={{opacity: 1, x: 0}}
            exit={reduceMotion ? undefined : {opacity: 0, x: -18}}
            transition={{duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1]}}
            className="flex-1"
          >
        <span className="inline-flex rounded-full bg-[#f4dedf] px-3 py-1 text-xs font-bold text-primary">
          {formattedIndex} / 04
        </span>
        <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
          {slideCopy.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#595959] sm:text-base sm:leading-7">
          {slideCopy.description}
        </p>
        <Link
          href="/solutions"
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          {copy.moreInformation}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
          </motion.div>
        </AnimatePresence>
        <div className="mt-7 flex items-center justify-between gap-4 lg:mb-14">
          <div>
            <div className="flex items-center gap-2" aria-hidden="true">
              {homeFeatureData.map((item, index) => (
                <span
                  key={item.key}
                  className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-10 bg-primary" : "w-6 bg-[#f4dedf]"}`}
                />
              ))}
            </div>
            <p className="mt-2 text-sm font-semibold text-[#161518]">
              {feature.product}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous solution"
              onClick={() =>
                setActiveIndex(
                  (activeIndex + homeFeatureData.length - 1) %
                    homeFeatureData.length,
                )
              }
              className="grid size-9 place-items-center rounded-[10px] border border-primary text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next solution"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % homeFeatureData.length)
              }
              className="grid size-9 place-items-center rounded-[10px] border border-primary text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </motion.div>

      <div
        className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center"
      >
        <div className="absolute inset-[12%] rounded-full border border-[#f4d5d7]" />
        <div className="absolute inset-[25%] rounded-full border border-[#f4d5d7] bg-[radial-gradient(circle,rgba(179,34,42,.18),rgba(179,34,42,.04)_60%,transparent_72%)]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={feature.key}
            initial={reduceMotion ? false : {opacity: 0, y: 10, scale: 0.94}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={reduceMotion ? undefined : {opacity: 0, y: -8, scale: 0.96}}
            transition={{duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1]}}
            className="relative z-10 flex h-16 min-w-36 items-center justify-center rounded-full bg-[#272629] px-4 text-white shadow-lg"
          >
            {activeIndex === 0 ? (
              <Image
                src="/images/home/socindex-logo.png"
                alt="Socindex"
                width={379}
                height={100}
                className="h-auto max-w-32"
              />
            ) : (
              <span className="font-heading text-sm font-bold">
                {feature.product}
              </span>
            )}
          </motion.div>
        </AnimatePresence>
        <motion.div
          className="absolute inset-[12%]"
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={{ duration: 32, ease: "linear", repeat: Infinity }}
        >
          {socialIcons.map((icon, index) => (
            <motion.div
              key={icon.name}
              animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
              transition={{ duration: 32, ease: "linear", repeat: Infinity }}
              className={`absolute z-10 grid size-14 place-items-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,.12)] ${index === 0 ? "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" : index === 1 ? "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" : index === 2 ? "right-0 top-1/2 translate-x-1/2 -translate-y-1/2" : "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"}`}
            >
              <Image
                src={icon.src}
                alt=""
                width={icon.width}
                height={icon.height}
              />
              <span className="sr-only">{icon.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
