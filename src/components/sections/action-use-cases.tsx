"use client";

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {Check} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';

type ActionUseCase = {
  number: string;
  navTitle: string;
  title: string;
  description: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
};

export function ActionUseCases({
  eyebrow,
  title,
  description,
  items,
  compactMobile = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ActionUseCase[];
  compactMobile?: boolean;
}) {
  const [activeNumber, setActiveNumber] = useState(items[0]?.number ?? '01');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      setActiveNumber(visible.target.id.replace('use-case-', ''));
    }, {rootMargin: '-28% 0px -52% 0px', threshold: [0, 0.1, 0.25]});

    items.forEach((item) => {
      const card = document.getElementById(`use-case-${item.number}`);
      if (card) observer.observe(card);
    });
    return () => observer.disconnect();
  }, [items]);

  const scrollToCase = (number: string) => {
    setActiveNumber(number);
    document.getElementById(`use-case-${number}`)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[.82fr_1fr] lg:gap-16">
      <aside className="lg:sticky lg:top-28">
        <p className="w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium tracking-wide text-primary">{eyebrow}</p>
        <h2 className={`mt-5 max-w-xl font-heading font-bold leading-tight tracking-tight sm:text-4xl ${compactMobile ? "text-2xl" : "text-3xl"}`}>{title}</h2>
        <p className={`mt-4 max-w-xl text-muted-foreground sm:text-lg sm:leading-7 ${compactMobile ? "text-sm leading-6" : "text-lg leading-7"}`}>{description}</p>
        <nav aria-label={eyebrow} className="mt-8 border-l-2 border-line-strong pl-4">
          {items.map((item) => {
            const isActive = item.number === activeNumber;
            return (
              <a
                key={item.number}
                href={`#use-case-${item.number}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToCase(item.number);
                }}
                className={`-ml-[18px] block border-l-2 py-3 pl-4 text-sm font-semibold transition-colors duration-300 ${isActive ? 'border-primary text-primary' : 'border-transparent text-content-subtle hover:text-primary'}`}
              >
                <span className="mr-3 text-xs">{item.number}</span>{item.navTitle}
              </a>
            );
          })}
        </nav>
      </aside>

      <div className="space-y-5">
        {items.map((item) => {
          const isActive = item.number === activeNumber;
          return (
            <motion.article
              id={`use-case-${item.number}`}
              key={item.number}
              initial={reduceMotion ? false : {opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.12}}
              transition={{duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1]}}
              className={`scroll-mt-28 rounded-3xl border bg-white transition-colors duration-500 sm:p-8 ${compactMobile ? "p-5" : "p-6"} ${isActive ? 'border-[#efc7c9]' : 'border-palette-grey-light'}`}
            >
              <p className="text-sm font-semibold text-primary">{item.number}</p>
              <h3 className={`mt-4 font-heading font-semibold leading-tight tracking-tight sm:text-[30px] ${compactMobile ? "text-xl" : "text-2xl"}`}>{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-[16px] sm:leading-7">{item.description}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {item.points.map((point) => <li key={point} className="flex items-center gap-3 text-sm text-muted-foreground"><Check className="size-5 shrink-0 rounded-full bg-primary p-1 text-white" aria-hidden="true" />{point}</li>)}
              </ul>
              <Image src={item.image} alt={item.imageAlt} width={1792} height={768} quality={90} sizes="(min-width: 1024px) 640px, 92vw" className="mt-6 aspect-[2.3/1] w-full rounded-2xl object-cover" />
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
