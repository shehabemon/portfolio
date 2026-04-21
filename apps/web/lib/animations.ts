import type { Transition } from "framer-motion";

const transition: Transition = { duration: 0.4, ease: "easeOut" };
const transitionSlow: Transition = { duration: 0.5, ease: "easeOut" };

/**
 * Use alongside animate={isInView ? { opacity: 1, y: 0 } : {}} for
 * scroll-triggered sections. Does not include an `animate` key by design.
 */
export const fadeUpOnView = {
  initial: { opacity: 0, y: 20 },
  transition,
} as const;

export const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition,
} as const;

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: transitionSlow,
} as const;
