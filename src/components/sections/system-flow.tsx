"use client";

// components/home/system-flow.tsx  (v2: compact pipeline + live trace panel)
// Walkthrough of the rca-agent root-cause pipeline. A data packet travels along the line,
// nodes light up, and one panel types out what the current step is doing.
// Hover pauses it, click any node to jump to that step.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Database,
  FileCheck2,
  Lightbulb,
  MessageSquareText,
  SearchX,
  ShieldCheck,
} from "lucide-react";
import RevealWords from "@/components/motion/reveal-words";

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 1900;

const steps = [
  { icon: MessageSquareText, title: "Question", detail: "“Why did revenue fall last week?”", tag: "input" },
  { icon: ShieldCheck, title: "Verify", detail: "Baseline + significance test — is the change real?", tag: "python" },
  { icon: Lightbulb, title: "Hypotheses", detail: "LLM proposes falsifiable explanations", tag: "llm" },
  { icon: Database, title: "Test with data", detail: "Read-only, allow-listed SQL tools only", tag: "sql" },
  { icon: SearchX, title: "Counter-evidence", detail: "Actively tries to disprove each claim", tag: "python" },
  { icon: FileCheck2, title: "Cited report", detail: "Every number checked against the evidence ledger", tag: "output" },
];

const TAG_COLOR: Record<string, string> = {
  input: "#A39C90",
  python: "#5FA8A0",
  llm: "#E8734A",
  sql: "#F5B38F",
  output: "#F5F1EA",
};

/** types text out character by character */
function Typed({ text, instant }: { text: string; instant: boolean }) {
  const [n, setN] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) return;
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, 16);
    return () => clearInterval(id);
  }, [text, instant]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && (
        <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-blink bg-[#E8734A]" />
      )}
    </>
  );
}

export default function SystemFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-120px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(-1); // 0..n-1 = running, n = finished
  const [paused, setPaused] = useState(false);
  const n = steps.length;

  useEffect(() => {
    if (!inView) return;
    setActive((a) => (a < 0 ? 0 : a));
  }, [inView]);

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = setTimeout(
      () => setActive((a) => (a >= n ? 0 : a + 1)),
      active === n ? STEP_MS + 900 : STEP_MS
    );
    return () => clearTimeout(id);
  }, [inView, paused, reduce, active, n]);

  const done = active >= n;
  const idx = Math.min(Math.max(active, 0), n - 1);
  const step = steps[idx];
  const p = idx / (n - 1); // packet position 0..1
  const color = TAG_COLOR[step.tag];

  return (
    <section className="relative overflow-hidden py-8 md:py-12">
      <div aria-hidden className="blob blob-1 -left-24 top-10 h-64 w-64 bg-[#E8734A]/10" />

      <div className="section-container relative">
        {/* ---------- header ---------- */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="sh-label mb-2 text-xs font-mono uppercase tracking-wider text-[#5FA8A0]"
            >
              System in motion
            </motion.span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">
              <RevealWords text="How one of my systems thinks" />
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
              className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A39C90]"
            >
              A root-cause investigation agent: code does the math, the LLM does the reasoning, and
              every claim must cite evidence.
            </motion.p>
          </div>
          <Link
            href="/projects/rca-root-cause-agent"
            className="group/l inline-flex shrink-0 items-center gap-1.5 text-sm text-[#E8734A]"
          >
            Read the case study
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover/l:translate-x-1"
            />
          </Link>
        </div>

        {/* ---------- pipeline panel ---------- */}
        <motion.div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-gradient-to-b from-[#1C1A17] to-[#14120F] p-5 md:p-6"
        >
          <div aria-hidden className="hero-grid absolute inset-0 opacity-30" />

          {/* nodes + line */}
          <div className="relative">
            {/* line runs centre-to-centre of the first and last node */}
            <div className="absolute left-6 right-6 top-6 h-px bg-[rgba(245,241,234,0.1)]">
              <motion.div
                className="h-px bg-gradient-to-r from-[#E8734A] to-[#F5B38F]"
                animate={{ width: `${(done ? 1 : p) * 100}%` }}
                transition={{ duration: 0.8, ease: EASE }}
              />
              {/* travelling data packet */}
              {active >= 0 && !done && (
                <motion.span
                  aria-hidden
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5B38F] shadow-[0_0_16px_4px_rgba(232,115,74,0.7)]"
                  animate={{ left: `${p * 100}%` }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              )}
            </div>

            <ol className="relative flex justify-between">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const isDone = i < active || done;
                const isActive = i === active;
                return (
                  <li key={s.title} className="flex w-12 flex-col items-center gap-2 sm:w-20">
                    <motion.button
                      type="button"
                      aria-label={`Step ${i + 1}: ${s.title}`}
                      onClick={() => setActive(i)}
                      animate={{
                        backgroundColor: isDone || isActive ? "rgba(232,115,74,0.16)" : "rgba(37,34,32,1)",
                        borderColor: isDone || isActive ? "rgba(232,115,74,0.7)" : "rgba(245,241,234,0.1)",
                        scale: isActive ? 1.12 : 1,
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.35 }}
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border"
                    >
                      {isActive && !reduce && (
                        <span className="absolute inset-0 animate-ping rounded-xl border border-[#E8734A]/60" />
                      )}
                      {isDone && !isActive ? (
                        <Check size={20} strokeWidth={2} className="text-[#E8734A]" />
                      ) : (
                        <Icon
                          size={21}
                          strokeWidth={1.5}
                          className={isActive ? "text-[#E8734A]" : "text-[#A39C90]"}
                        />
                      )}
                    </motion.button>
                    <span
                      className={`hidden text-center text-[11px] font-medium leading-tight transition-colors duration-300 sm:block ${
                        isDone || isActive ? "text-[#F5F1EA]" : "text-[#A39C90]"
                      }`}
                    >
                      {s.title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* live trace panel */}
          <div className="relative mt-5 overflow-hidden rounded-xl border border-[rgba(245,241,234,0.08)] bg-[#0D0C0A]/80 px-4 py-3.5 font-mono">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-[#A39C90]">
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-[#E8734A]/70" />
                <span className="h-2 w-2 rounded-full bg-[#A39C90]/40" />
                <span className="h-2 w-2 rounded-full bg-[#5FA8A0]/60" />
              </span>
              rca-agent · trace
              <span className="ml-auto">
                {done ? "complete" : `step ${String(idx + 1).padStart(2, "0")}/${String(n).padStart(2, "0")}`}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={done ? "done" : step.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex min-h-[44px] flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
              >
                {done ? (
                  <>
                    <span className="flex items-center gap-2 text-sm text-[#5FA8A0]">
                      <Check size={15} /> all claims cited
                    </span>
                    <span className="text-xs text-[#A39C90] sm:text-sm">
                      every number matched to the evidence ledger
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-2 text-sm text-[#F5F1EA]">
                      <span className="text-[#E8734A]">›</span>
                      {step.title}
                      <span
                        className="rounded px-1.5 py-0.5 text-[10px]"
                        style={{ color, backgroundColor: `${color}22` }}
                      >
                        {step.tag}
                      </span>
                    </span>
                    <span className="text-xs text-[#A39C90] sm:text-sm">
                      <Typed text={step.detail} instant={!!reduce} />
                    </span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}