"use client";
import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

/**
 * Smoothly cross-fades text/content when `swapKey` (typically the active language) changes.
 */
export function FadeSwap({ swapKey, as = "span", y = 4, className = "", children }) {
  const MotionTag = motion[as] ?? motion.span;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <MotionTag
        key={swapKey}
        initial={{ opacity: 0, y, filter: "blur(2px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -y, filter: "blur(2px)" }}
        transition={{ duration: 0.18, ease: EASE }}
        className={className}
      >
        {children}
      </MotionTag>
    </AnimatePresence>
  );
}

/**
 * Scroll-triggered entrance wrapper using consistent easing and viewport margin.
 */
export function Reveal({ delay = 0, y = 24, className = "", children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
