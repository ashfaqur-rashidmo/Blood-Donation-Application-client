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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      // Same markup on server and client; reduced motion only removes the animation time.
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
