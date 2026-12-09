'use client';

import Image from 'next/image';
import {motion, useReducedMotion} from 'motion/react';

type FloatingHeroElementProps = {
  src: string;
  positionClassName: string;
  delay: number;
};

export function FloatingHeroElement({src, positionClassName, delay}: FloatingHeroElementProps) {
  // Decorative float: keep it running under reduced motion, just with a smaller travel distance.
  const prefersReducedMotion = useReducedMotion();
  const travel = prefersReducedMotion ? -6 : -14;

  return (
    <motion.div
      aria-hidden="true"
      animate={{y: [0, travel, 0]}}
      transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay}}
      className={`absolute z-10 hidden h-auto w-14 sm:block lg:w-[86px] ${positionClassName}`}
    >
      <Image src={src} alt="" width={86} height={90} className="h-auto w-full" />
    </motion.div>
  );
}
