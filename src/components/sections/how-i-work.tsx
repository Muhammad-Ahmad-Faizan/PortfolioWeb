"use client";

// components/home/how-i-work.tsx  (v2: animated timeline + feature cards)
// Same data as before: processSteps + whyWorkWithMe from "@/content/services".

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Code2,
  MessageCircle,
  PenTool,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import RevealWords from "@/components/motion/reveal-words";
import { processSteps, whyWorkWithMe } from "@/content/services";

const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS = [MessageCircle, PenTool, Code2, ShieldCheck, Rocket];

/** feeds the cursor position to your existing .spotlight-card::before glow */
const trackSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function StepNode({
  i,
  n,
  progress,
}: {
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const t = Math.max(0.03, i / (n - 1));
  const bg = useTransform(progress, [t - 0.05, t], ["#17150F", "#E8734A"]);
  const fg = useTransform(progress, [t - 0.05, t], ["#E8734A", "#12110F"]);
  const glow = useTransform(
    progress,
    [t - 0.05, t],
    ["0 0 0 0 rgba(232,115,74,0)", "0 0 28px 2px rgba(232,115,74,0.55)"]
  );

  return (
    <motion.span
      style={{ backgroundColor: bg, color: fg, boxShadow: glow }}
      className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8734A]/50 font-mono text-sm font-bold"
    >
      {String(i + 1).padStart(2, "0")}
    </motion.span>
  );
}

export default function HowIWork() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 78%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const n = processSteps.length;

  return (
    <section className="relative overflow-hidden py-10 md:py-16">
      <div aria-hidden className="hero-grid absolute inset-0 opacity-40" />
      <div aria-hidden className="blob blob-1 -left-24 top-10 h-64 w-64 bg-[#E8734A]/10" />
      <div aria-hidden className="blob blob-2 -right-24 bottom-10 h-64 w-64 bg-[#5FA8A0]/10" />

      <div className="section-container relative">
        {/* ---------- heading ---------- */}
        <div className="mb-10 md:mb-12">
          <motion.span
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="sh-label mb-3 text-xs font-mono uppercase tracking-wider text-[#5FA8A0]"
          >
            Process
          </motion.span>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-4xl">
            <RevealWords text="How I Work" />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
            className="mt-3 max-w-xl text-sm text-[#A39C90]"
          >
            Five clear steps from first call to launch, with weekly updates so you always know where
            things stand.
          </motion.p>
        </div>

        {/* ---------- timeline ---------- */}
        <div className="relative mb-16 md:mb-20">
          {/* track + drawing line (desktop) */}
          <div
            aria-hidden
            className="absolute left-5 top-5 hidden h-px w-4/5 bg-[rgba(245,241,234,0.1)] lg:block"
          >
            <motion.div
              style={{ scaleX: progress }}
              className="h-px origin-left bg-gradient-to-r from-[#E8734A] to-[#F5B38F]"
            />
          </div>

          <ol
            ref={listRef}
            className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-5"
          >
            {processSteps.map((step, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 44, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: (i % 5) * 0.1 }}
                  className="relative"
                >
                  <div className="mb-4">
                    <StepNode i={i} n={n} progress={progress} />
                  </div>

                  <motion.div
                    onPointerMove={trackSpotlight}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="spotlight-card group relative h-full overflow-hidden rounded-xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-colors duration-300 hover:border-[rgba(232,115,74,0.35)]"
                  >
                    {/* big outlined number */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-1 -top-3 select-none text-7xl font-bold leading-none text-transparent transition-all duration-500 group-hover:-translate-y-1"
                      style={{ WebkitTextStroke: "1px rgba(232,115,74,0.22)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="relative mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8734A]/15 bg-[#E8734A]/10 text-[#E8734A] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-[#E8734A]/20">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>

                    <h3 className="relative mb-1.5 text-sm font-semibold text-[#F5F1EA]">
                      {step.title}
                    </h3>
                    <p className="relative text-xs leading-relaxed text-[#A39C90]">
                      {step.description}
                    </p>

                    {/* bottom accent line */}
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E8734A] to-[#5FA8A0] transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ---------- why work with me ---------- */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-12">
          <div className="lg:sticky lg:top-28">
            <motion.span
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="sh-label mb-3 text-xs font-mono uppercase tracking-wider text-[#5FA8A0]"
            >
              Why me
            </motion.span>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-4xl">
              <RevealWords text="Why Work With Me" />
            </h2>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            >
              <Link
                href="/services"
                className="group/l inline-flex items-center gap-2 rounded-full border border-[#E8734A]/40 px-4 py-2 text-sm text-[#E8734A] transition-colors hover:bg-[#E8734A] hover:text-[#12110F]"
              >
                See services &amp; pricing
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover/l:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {whyWorkWithMe.map((item, i) => (
              <motion.div
                key={item.title}
                onPointerMove={trackSpotlight}
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.1 + Math.floor(i / 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className="spotlight-card group relative flex gap-4 overflow-hidden rounded-xl border border-[rgba(245,241,234,0.08)] bg-[#17150F]/80 p-5 backdrop-blur transition-colors duration-300 hover:border-[rgba(95,168,160,0.4)]"
              >
                {/* check that draws itself */}
                <span className="relative mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[rgba(95,168,160,0.15)] ring-1 ring-[#5FA8A0]/30 transition-all duration-500 group-hover:scale-110 group-hover:bg-[#5FA8A0]/25">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#5FA8A0]" fill="none">
                    <motion.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 + i * 0.1 }}
                    />
                  </svg>
                </span>
                <div className="relative">
                  <h3 className="mb-1 text-sm font-semibold text-[#F5F1EA]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#A39C90]">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}