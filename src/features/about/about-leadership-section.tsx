'use client';

import Image from 'next/image';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';
import {useLocale} from 'next-intl';
import {Container} from '@/components/layout/container';
import {getLeaders} from '@/data/about';
import type {AboutContent} from '@/data/about';


export function AboutLeadershipSection({content}: {content: AboutContent}) {
  const leaders = getLeaders(useLocale());
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const featured = leaders[activeIndex];
  const supporting = leaders.filter((_, index) => index !== activeIndex);
  const move = (step: number) => {
    setDirection(step);
    setActiveIndex((index) => (index + step + leaders.length) % leaders.length);
  };

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section className="bg-surface-muted py-16 sm:py-24">
      <Container>
        <div className="grid gap-5 md:grid-cols-2 md:items-end">
          <div><span className="inline-flex rounded-full border border-line-strong px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">{content.leadershipEyebrow}</span><h2 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{content.leadershipTitle}</h2></div>
          <p className="max-w-xl text-lg leading-7 text-content-muted md:justify-self-end">{content.leadershipDescription}</p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-[1.2fr_.8fr]" role="region" aria-roledescription="carousel" aria-label={content.leadershipTitle} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocusCapture={() => setIsPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false); }}>
          <div className="relative min-h-[390px] overflow-hidden rounded-[24px]">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                key={featured.name}
                custom={direction}
                initial={prefersReducedMotion ? {opacity: 0} : {opacity: 0, x: direction * 32}}
                animate={{opacity: 1, x: 0}}
                exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, x: direction * -24}}
                transition={{duration: 0.35, ease: 'easeOut'}}
                className="grid h-full min-h-[390px] overflow-hidden rounded-[24px] border border-palette-grey-light bg-white p-4 sm:grid-cols-[minmax(220px,.8fr)_1.2fr] sm:gap-7 sm:p-5"
              >
                <div className="relative min-h-[280px] overflow-hidden rounded-[18px] bg-palette-red-light sm:min-h-[350px]">
                  <Image src={featured.image} alt={featured.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 40vw, 100vw" className="object-cover object-top" priority />
                </div>
                <div className="flex flex-col justify-center py-5 sm:py-8">
                  <h3 className="font-heading text-2xl font-semibold sm:text-3xl">{featured.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-primary">{featured.role}</p>
                  <div className="my-5 h-px bg-[#ededee]" />
                  <p className="text-sm leading-6 text-content">{featured.description}</p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <AnimatePresence mode="popLayout" initial={false}>
              {supporting.map((leader) => (
                <motion.button key={leader.name} layout type="button" onClick={() => { setDirection(leaders.findIndex((item) => item.name === leader.name) > activeIndex ? 1 : -1); setActiveIndex(leaders.findIndex((item) => item.name === leader.name)); }} className="flex h-[184px] min-w-0 items-center gap-4 rounded-[24px] border border-palette-grey-light bg-white p-4 text-left transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -12}} transition={{duration: 0.28}}>
                  <span className="relative h-[148px] w-[112px] shrink-0 overflow-hidden rounded-[16px] bg-palette-red-light lg:h-[148px] lg:w-[132px]"><Image src={leader.image} alt="" fill sizes="132px" className="object-cover object-top" /></span>
                  <span className="min-w-0 flex-1 self-center"><strong className="block font-heading text-base font-semibold leading-tight sm:text-lg">{leader.name}</strong><span className="mt-2 block text-[11px] font-semibold leading-4 text-primary sm:text-xs">{leader.role}</span><span className="mt-2 line-clamp-3 overflow-hidden text-ellipsis text-xs leading-4 text-content-muted">{leader.description}</span></span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label={content.leadershipTitle}>
            {leaders.map((leader, index) => <button key={leader.name} type="button" aria-label={`${content.leadershipTitle}: ${leader.name}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => { setDirection(index > activeIndex ? 1 : -1); setActiveIndex(index); }} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-brand-blush hover:bg-primary/60'}`} />)}
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label={content.previous} onClick={() => move(-1)} className="grid size-10 place-items-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-white"><ArrowLeft className="size-4" aria-hidden="true" /></button>
            <button type="button" aria-label={content.next} onClick={() => move(1)} className="grid size-10 place-items-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-white"><ArrowRight className="size-4" aria-hidden="true" /></button>
          </div>
        </div>
      </Container>
    </section>
  );
}
