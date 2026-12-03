'use client';

import Image from 'next/image';
import {motion, useReducedMotion} from 'motion/react';

type FloatingHeroElementProps = {
  src: string;
  positionClassName: string;
  delay: number;
};

export function FloatingHeroElement({src, positionClassName, delay}: FloatingHeroElementProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={prefersReducedMotion ? {y: 0} : {y: [0, -14, 0]}}
      transition={prefersReducedMotion ? {duration: 0} : {duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay}}
      className={`absolute z-10 hidden h-auto w-14 sm:block lg:w-[86px] ${positionClassName}`}
    >
      <Image src={src} alt="" width={86} height={90} className="h-auto w-full" />
    </motion.div>
  );
}
