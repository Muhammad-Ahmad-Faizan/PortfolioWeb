"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/** Counts up to a price when scrolled into view. */
export function AnimatedPrice({
  value,
  suffix,
  className,
  suffixClassName = "text-base text-[#A39C90]",
}: {
  value: number;
  suffix?: string;
  className?: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      ${n.toLocaleString()}
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}