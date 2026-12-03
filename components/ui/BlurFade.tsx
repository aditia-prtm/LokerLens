"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: string;
  inView?: boolean;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.5,
  yOffset = 18,
  blur = "8px",
  inView = true,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  const hidden = prefersReduced
    ? { opacity: 0 }
    : { opacity: 0, y: yOffset, filter: `blur(${blur})` };

  const visible = prefersReduced
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  const transition = {
    duration: prefersReduced ? 0.15 : duration,
    delay: prefersReduced ? 0 : delay,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  if (inView) {
    return (
      <motion.div
        initial={hidden}
        whileInView={visible}
        viewport={{ once: true, amount: 0.12 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hidden}
      animate={visible}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
