"use client";

// components/motion/reveal-words.tsx
// Word-by-word "slide up from a mask" heading reveal.
// The scroll trigger sits on the visible outer span, so it always fires.
// (Putting whileInView on a word that is hidden inside overflow-hidden never triggers.)

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function RevealWords({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.08,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  return (
    <motion.span
      aria-label={text}
      className={`inline ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {text.split(" ").map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden
          className="mr-[0.25em] inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: 0, rotate: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}