"use client";

import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';

type FaqItem = {question: string; answer: string};

export function FaqAccordion({items}: {items: readonly FaqItem[]}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <article key={item.question} className="rounded-[18px] border border-palette-grey-light bg-white px-5 py-4 open:shadow-sm sm:px-6">
            <h3>
              <button
                type="button"
                id={`faq-question-${index}`}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-sans text-base font-medium leading-6 sm:text-lg sm:leading-7 text-palette-grey-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{item.question}</span>
                <ChevronDown className={`size-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            <motion.div
              id={answerId}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              aria-hidden={!isOpen}
              initial={false}
              animate={{height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0}}
              transition={reduceMotion ? {duration: 0} : {height: {duration: 0.34, ease: [0.22, 1, 0.36, 1]}, opacity: {duration: 0.2}}}
              className="overflow-hidden"
            >
              <p className="mt-3 pr-7 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </motion.div>
          </article>
        );
      })}
    </div>
  );
}
