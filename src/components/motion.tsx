"use client";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: [12, 0] }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduced ? 0 : 0.44,
        delay: Math.min(delay, 0.28),
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
