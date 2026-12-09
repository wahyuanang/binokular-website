'use client';

import Image from 'next/image';
import {animate, motion, useMotionValue} from 'motion/react';
import {useEffect, useRef} from 'react';

type ClientLogo = {name: string; image: string};

export function ClientLogoMarquee({clients, label}: {clients: readonly ClientLogo[]; label: string}) {
  const x = useMotionValue('0%');
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  // Decorative marquee: intentionally ignores prefers-reduced-motion (it is slow, and
  // hover/focus pauses it). Disabling it made the page look broken on some laptops.

  useEffect(() => {
    animation.current = animate(x, ['0%', '-50%'], {
      duration: 36,
      ease: 'linear',
      repeat: Infinity,
      repeatType: 'loop',
    });
    return () => animation.current?.stop();
  }, [x]);

  const pause = () => animation.current?.pause();
  const resume = () => animation.current?.play();

  return (
    <div
      className="client-logo-marquee"
      role="region"
      aria-label={label}
      tabIndex={0}
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocus={pause}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resume();
      }}
    >
      <motion.div className="client-logo-track" style={{x}}>
        {[false, true].map((isClone) => (
          <div className="client-logo-set" key={isClone ? 'clone' : 'logos'} aria-hidden={isClone}>
            {clients.map((client) => (
              <div key={client.name} className="client-logo-item">
                <Image src={client.image} alt={isClone ? '' : client.name} width={160} height={64} quality={90} className="h-10 w-full object-contain grayscale opacity-70 transition-opacity duration-300 hover:opacity-100" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}


