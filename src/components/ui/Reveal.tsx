"use client";

import { motion, type HTMLMotionProps } from "motion/react";

interface RevealProps extends HTMLMotionProps<"div"> {
  /** Seconds before the animation starts (use for manual staggering). */
  delay?: number;
  /** Distance in px to slide up from. */
  y?: number;
}

/**
 * Fades + slides content in once when it scrolls into view.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">,
 * which drops the transform and keeps only the opacity change.
 */
export function Reveal({ delay = 0, y = 32, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
