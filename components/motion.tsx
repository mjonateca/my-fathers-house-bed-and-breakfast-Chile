"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

type FadeUpProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  as?: keyof typeof motion;
}>;

export function FadeUp({ children, className, delay = 0, as = "div" }: FadeUpProps) {
  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}

export const MotionDiv = motion.div;
export const MotionButton = motion.button;
