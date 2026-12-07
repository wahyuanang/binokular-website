'use client';

import {Quote} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';

export function FloatingActionButtons({
  groupLabel,
  testimonialsLabel,
  whatsappLabel,
}: {
  groupLabel: string;
  testimonialsLabel: string;
  whatsappLabel: string;
}) {
  const reducedMotion = useReducedMotion();
  const enter = reducedMotion ? {opacity: 1} : {opacity: 1, x: 0, scale: 1};

  return (
    <motion.aside
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6"
      aria-label={groupLabel}
      initial={reducedMotion ? false : {opacity: 0, x: 28, scale: 0.92}}
      animate={enter}
      transition={{duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1]}}
    >
      <motion.a
        href="#testimonials"
        aria-label={testimonialsLabel}
        title={testimonialsLabel}
        className="flex size-13 items-center justify-center rounded-2xl border border-border bg-white text-primary shadow-lg"
        whileHover={reducedMotion ? undefined : {y: -3, scale: 1.07}}
        whileTap={reducedMotion ? undefined : {scale: 0.96}}
        transition={{type: 'spring', stiffness: 420, damping: 24}}
      >
        <Quote className="size-5 fill-primary/15" aria-hidden="true" />
      </motion.a>
      <motion.a
        href="https://wa.me/6281225118856"
        target="_blank"
        rel="noreferrer"
        aria-label={whatsappLabel}
        title={whatsappLabel}
        className="relative flex size-14 items-center justify-center rounded-2xl border border-border bg-white text-[#25a75a] shadow-lg"
        whileHover={reducedMotion ? undefined : {y: -3, scale: 1.07}}
        whileTap={reducedMotion ? undefined : {scale: 0.96}}
        transition={{type: 'spring', stiffness: 420, damping: 24}}
      >
        {!reducedMotion && <motion.span className="absolute inset-0 rounded-2xl border border-[#25a75a]/50" animate={{scale: [1, 1.18], opacity: [0.45, 0]}} transition={{duration: 1.8, repeat: Infinity, ease: 'easeOut'}} aria-hidden="true" />}
        <WhatsAppIcon className="relative size-8" />
      </motion.a>
    </motion.aside>
  );
}
