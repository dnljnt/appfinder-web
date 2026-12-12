import type { Transition } from "motion/react";

export const snappySpring = {
  type: "spring",
  stiffness: 420,
  damping: 32,
} as const satisfies Transition;

export const softSpring = {
  type: "spring",
  stiffness: 260,
  damping: 26,
} as const satisfies Transition;

export const layoutSpring = {
  type: "spring",
  stiffness: 350,
  damping: 35,
} as const satisfies Transition;

export const springs = {
  snappy: snappySpring,
  soft: softSpring,
  layout: layoutSpring,
} as const;
