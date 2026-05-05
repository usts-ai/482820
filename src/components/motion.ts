import { type Transition } from 'framer-motion';

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const t = {
  fast: { duration: 0.35, ease: easeOutExpo } satisfies Transition,
  base: { duration: 0.6, ease: easeOutExpo } satisfies Transition,
  slow: { duration: 0.9, ease: easeOutExpo } satisfies Transition,
};

