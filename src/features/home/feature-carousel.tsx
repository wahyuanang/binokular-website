"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { homeFeatureData, homeSocialIcons } from "@/data/home";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type FeatureCopy = { title: string; description: string; coverage: string };
type FeatureCarouselProps = {
  copy: { moreInformation: string; previous: string; next: string; slides: Record<string, FeatureCopy> };
};

type OrbitItem = {name: string; src: string; width: number; height: number};

const orbitItems: Record<string, readonly OrbitItem[]> = {
  news: [
    {name: "Online news", src: "/images/elements/media-online.svg", width: 36, height: 36},
    {name: "Print media", src: "/images/elements/media-print.svg", width: 36, height: 36},
    {name: "Television", src: "/images/elements/media-tv.svg", width: 36, height: 36},
    {name: "Radio", src: "/images/elements/media-radio.svg", width: 36, height: 36},
    {name: "Instagram (Newstensity)", src: "/images/elements/social-instagram.svg", width: 24, height: 24},
    {name: "Facebook (Newstensity)", src: "/images/elements/social-facebook.svg", width: 24, height: 24},
  ],
  social: homeSocialIcons,
  research: [
    {name: "News data", src: "/images/elements/media-online.svg", width: 36, height: 36},
    {name: "Social data", src: "/images/elements/social-instagram.svg", width: 28, height: 28},
    {name: "Survey", src: "/images/elements/media-survey.svg", width: 36, height: 36},
    {name: "Research report", src: "/images/elements/media-report.svg", width: 36, height: 36},
  ],
};

function FeatureVisual({ featureKey, coverage }: { featureKey: string; coverage: string }) {
  // The orbit below is a plain CSS animation on purpose. As a motion `animate` loop it froze at its end
  // value (rotate 360deg) on the first slide after a refresh, because this visual is mounted inside
  // <AnimatePresence initial={false}>, which skips the first animation. CSS also runs before hydration.
  // Same geometry as the live site: 430px stage, rings at 12% / 25% inset, 56px icons sitting on the outer ring.
  const fourLocations = [
    "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
    "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
    "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  ];
  const sixLocations = [
    "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-[8%] top-[25%] translate-x-1/2 -translate-y-1/2",
    "right-[8%] bottom-[25%] translate-x-1/2 translate-y-1/2",
    "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    "left-[8%] bottom-[25%] -translate-x-1/2 translate-y-1/2",
    "left-[8%] top-[25%] -translate-x-1/2 -translate-y-1/2",
  ];

  const sources = orbitItems[featureKey] ?? orbitItems.news;
  const locations = sources.length === 6 ? sixLocations : fourLocations;

  return (
    <div className="w-full">
    <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full border border-[#f4d5d7]" />
      <div className="absolute inset-[25%] rounded-full border border-[#f4d5d7] bg-[radial-gradient(circle,rgba(179,34,42,.18),rgba(179,34,42,.04)_60%,transparent_72%)]" />
      <div className={`relative z-10 flex h-12 w-[145px] items-center justify-center rounded-full bg-white shadow-lg sm:h-16 sm:w-[185px] ${featureKey === "social" ? "px-5 sm:px-7" : "gap-1.5 px-3 sm:gap-2 sm:px-5"}`}>
        {featureKey === "news" ? (
          <>
            <Image src="/images/logos/newstensity-logo.png" alt="Newstensity" width={200} height={58} className="h-auto max-w-[58px] sm:max-w-[78px]" />
            <Image src="/images/logos/binokular-logo.webp" alt="Bino Premium" width={446} height={89} className="h-auto max-w-[62px] sm:max-w-[82px]" />
          </>
        ) : featureKey === "social" ? (
          <Image src="/images/logos/socindex-logo.png" alt="Socindex" width={379} height={100} className="h-auto w-full object-contain" />
        ) : (
          <Image src="/images/logos/jangkara-logo.png" alt="Jangkara" width={245} height={69} className="h-auto max-w-[92px] sm:max-w-28" />
        )}
      </div>
      {/* Icons orbit the centre; each counter-rotates so the logo stays upright. */}
      <div className="absolute inset-[12%] animate-[spin_32s_linear_infinite]">
        {sources.map((icon, index) => (
          <div
            key={icon.name}
            className={`absolute z-10 grid size-14 place-items-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,.12)] ${locations[index]}`}
          >
            {/* The counter-turn sits on an inner box so it does not fight the centring transform of the outer one. */}
            <div className="grid size-full animate-[spin_32s_linear_infinite_reverse] place-items-center">
              <Image src={icon.src} alt="" width={icon.width} height={icon.height} />
            </div>
            <span className="sr-only">{icon.name}</span>
          </div>
        ))}
      </div>
    </div>
    <p className="mx-auto mt-3 max-w-[430px] text-center text-sm leading-6 text-content-muted">{coverage}</p>
    </div>
  );
}

export function FeatureCarousel({ copy }: FeatureCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % homeFeatureData.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const feature = homeFeatureData[activeIndex];
  const slideCopy = copy.slides[feature.key];
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");

  return (
    <div className="grid gap-8 rounded-[28px] border border-white bg-white p-5 shadow-[0_4px_32px_rgba(84,84,84,.14)] sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12">
      <motion.div layout transition={{layout: {duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 0.36]}}} className="flex min-h-[300px] flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={feature.key}
            initial={reduceMotion ? {opacity: 0} : {opacity: 0, x: 24}}
            animate={{opacity: 1, x: 0}}
            exit={reduceMotion ? {opacity: 0} : {opacity: 0, x: -18}}
            transition={{duration: reduceMotion ? 0.25 : 0.55, ease: [0.22, 1, 0.36, 1]}}
            className="flex-1"
          >
        <span className="inline-flex rounded-full bg-palette-red-light-hover px-3 py-1 text-xs font-bold text-primary">
          {formattedIndex} / {String(homeFeatureData.length).padStart(2, "0")}
        </span>
        <h3 className="mt-4 font-heading text-2xl font-semibold leading-tight sm:text-4xl">
          {slideCopy.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
          {slideCopy.description}
        </p>
        <Button asChild size="md" className="mt-5 font-semibold">
          <Link href={feature.solutionHref}>
            {copy.moreInformation}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
          </motion.div>
        </AnimatePresence>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2" aria-hidden="true">
              {homeFeatureData.map((item, index) => (
                <span
                  key={item.key}
                  className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-10 bg-primary" : "w-6 bg-palette-red-light-hover"}`}
                />
              ))}
            </div>
            <p className="mt-2 text-sm font-semibold text-palette-grey-normal">
              {feature.products.join(" · ")}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              aria-label={copy.previous}
              onClick={() =>
                setActiveIndex(
                  (activeIndex + homeFeatureData.length - 1) %
                    homeFeatureData.length,
                )
              }
              className="grid size-11 place-items-center sm:size-9 rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label={copy.next}
              onClick={() =>
                setActiveIndex((activeIndex + 1) % homeFeatureData.length)
              }
              className="grid size-11 place-items-center sm:size-9 rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </motion.div>
      <div className="lg:hidden">
        <FeatureVisual featureKey={feature.key} coverage={slideCopy.coverage} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={`${feature.key}-visual`} initial={reduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.97}} animate={{opacity: 1, scale: 1}} exit={reduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.97}} transition={{duration: reduceMotion ? 0.25 : 0.4}} className="hidden w-full lg:block">
          <FeatureVisual featureKey={feature.key} coverage={slideCopy.coverage} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
