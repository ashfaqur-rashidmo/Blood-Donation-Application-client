"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Fade + slide up when the block scrolls into view (once).
// Wrap any section or grid: <Reveal delay={0.1}>...</Reveal>
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      data-motion-reveal=""
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: [0, 1], y: [16, 0] }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut", delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
