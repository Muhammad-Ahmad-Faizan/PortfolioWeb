"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { TEMPLATES } from "@/lib/templates";
import { CoverBackdrop, Coverflow } from "./TemplatesCoverflow";
import RevealWords from "../motion/reveal-words";
import Magnetic from "../motion/magnetic";

/**
 * Home-page templates: the section pins while you scroll and the cards slide sideways
 * (only the middle one is sharp). Hover the middle card to flip it and see what's included.
 */
export function TemplatesShowcase() {
  const n = TEMPLATES.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [0, Math.max(n - 1, 0)]);
  const pos = useSpring(raw, { stiffness: 110, damping: 24, mass: 0.6 });

  useMotionValueEvent(pos, "change", (v) => {
    const k = Math.max(0, Math.min(n - 1, Math.round(v)));
    setActive((a) => (a === k ? a : k));
  });

  // a new centre card always starts un-flipped
  useEffect(() => setFlipped(false), [active]);

  const goTo = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const kk = Math.max(0, Math.min(n - 1, k));
    const top = el.getBoundingClientRect().top + window.scrollY;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * (n > 1 ? kk / (n - 1) : 0), behavior: "smooth" });
  };

  const select = (i: number) => {
    if (i === active) setFlipped((f) => !f); // tap to flip on touch screens
    else goTo(i);
  };

  const t = TEMPLATES[active];

  return (
    <section ref={ref} style={{ height: `${Math.max(n * 75, 150)}dvh` }} className="relative">
      <div
        className="sticky top-0 flex h-dvh flex-col overflow-hidden"
        style={{ paddingTop: "var(--nav-height)" }}
      >
        <div className="blob blob-1 opacity-30" aria-hidden />
        <CoverBackdrop progress={scrollYProgress} ringTop="50%" />

        {/* Heading */}
        <div className="section-container relative w-full pt-3 text-center md:pt-5">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-2 inline-block font-mono text-xs uppercase tracking-wider text-[#5FA8A0]"
          >
            Ready-made websites · ${t.price}
          </motion.span>
          <h2 className="text-2xl font-semibold leading-[1.1] tracking-tight text-[#F5F1EA] md:text-4xl">
            <RevealWords text="Pick a website." />{" "}
            <span className="text-shimmer">
              <RevealWords text="Make it yours." delay={0.25} />
            </span>
          </h2>
        </div>

        {/* Coverflow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onPointerLeave={() => setFlipped(false)}
          onPointerOver={(e) => {
            if (e.pointerType !== "mouse") return;
            setFlipped(!!(e.target as HTMLElement).closest("[data-active-card]"));
          }}
          className="relative mt-4 flex-none md:mt-6"
        >
          <Coverflow
            items={TEMPLATES}
            pos={pos}
            cyclic={false}
            activeIndex={active}
            flipped={flipped}
            showBack
            onSelect={select}
className="mx-auto h-[min(62dvh,640px)] w-full max-w-[1200px]"
          />
        </motion.div>

        {/* Controls */}
        <div className="relative mt-5 flex flex-col items-center gap-2.5 md:mt-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous template"
              onClick={() => goTo(active - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(245,241,234,0.15)] bg-[#17150F] text-[#F5F1EA] transition-colors hover:border-[#E8734A] hover:text-[#E8734A]"
            >
              <ChevronLeft size={17} />
            </button>

            <div className="min-w-[170px] text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-sm font-medium text-[#F5F1EA]">{t.name}</div>
                  <div className="text-xs text-[#A39C90]">{t.category}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label="Next template"
              onClick={() => goTo(active + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(245,241,234,0.15)] bg-[#17150F] text-[#F5F1EA] transition-colors hover:border-[#E8734A] hover:text-[#E8734A]"
            >
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {TEMPLATES.map((x, i) => (
              <button
                key={x.slug}
                type="button"
                aria-label={`Show ${x.name}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#E8734A]" : "w-1.5 bg-[rgba(245,241,234,0.2)] hover:bg-[rgba(245,241,234,0.4)]"
                }`}
              />
            ))}
          </div>

          <div className="mt-1 flex items-center gap-4">
            <Magnetic strength={0.25}>
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F]"
              >
                Browse all templates <ArrowRight size={15} />
              </Link>
            </Magnetic>
            <AnimatePresence>
              {active === 0 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#A39C90] sm:inline-flex"
                >
                  Scroll
                  <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
                    <ChevronDown size={14} />
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TemplatesShowcase;