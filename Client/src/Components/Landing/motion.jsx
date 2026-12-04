import { motion, useReducedMotion } from "motion/react";

// Framer Motion (now published as `motion`) helpers for the landing page.
export const EASE = [0.16, 1, 0.3, 1];

const OFFSETS = {
  up: { y: 48 },
  left: { x: -80 },
  right: { x: 80 },
  scale: { scale: 0.92, y: 24 },
};

/**
 * Slides an element in once as it enters the viewport, then it stays put.
 * `from`: "up" | "left" | "right" | "scale".
 */
export const Reveal = ({ as = "div", from = "up", delay = 0, amount = 0.3, className, children, ...rest }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...OFFSETS[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};
