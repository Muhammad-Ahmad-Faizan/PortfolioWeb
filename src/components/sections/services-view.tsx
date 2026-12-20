"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Layers,
  Globe,
  Server,
  Monitor,
  Smartphone,
  Workflow,
  Bot,
  Clock,
  Check,
  ArrowRight,
  MessageCircle,
  CalendarDays,
  Plus,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  serviceCategories,
  processSteps,
  communication,
  faqs,
  whyWorkWithMe,
  readyMade,
  type ServiceCategory,
} from "@/content/services";
import { siteConfig } from "@/content/site-config";
import { AnimatedPrice } from "@/components/motion/animated-price";
import RevealWords from "../motion/reveal-words";
import Magnetic from "../motion/magnetic";

const icons: Record<ServiceCategory["icon"], React.ElementType> = {
  Globe,
  Server,
  Monitor,
  Smartphone,
  Workflow,
  Bot,
  Clock,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function SectionHead({ label, title, shimmer }: { label: string; title: string; shimmer?: string }) {
  return (
    <div className="mb-8 md:mb-10">
      <motion.span
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="sh-label text-xs font-mono text-[#5FA8A0] uppercase tracking-wider mb-3"
      >
        {label}
      </motion.span>
      <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#F5F1EA]">
        <RevealWords text={title} />
        {shimmer && (
          <>
            {" "}
            <span className="text-shimmer">
              <RevealWords text={shimmer} delay={0.2} />
            </span>
          </>
        )}
      </h2>
    </div>
  );
}

export default function ServicesView() {
  const paid = serviceCategories.filter((s) => s.id !== "hourly");
  const hourly = serviceCategories.find((s) => s.id === "hourly");
  const cheapest = Math.min(...paid.map((s) => s.startingPrice));

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24">
      {/* ───────── Hero ───────── */}
      <section className="relative">
        <div className="blob blob-1 opacity-40" aria-hidden />
        <div className="section-container relative">
          <div className="mb-10 md:mb-14 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-[#5FA8A0] font-mono text-xs uppercase tracking-wider mb-4"
            >
              <Layers size={14} strokeWidth={1.5} />
              <span>Services</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-[#F5F1EA] leading-[1.05] mb-5">
              <RevealWords text="Services" /> <span className="text-shimmer"><RevealWords text="& Pricing" delay={0.15} /></span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-[#A39C90] text-base md:text-lg leading-relaxed"
            >
              From a business website to a full AI-powered product. Prices below are starting points in USD
              &mdash; every project gets a fixed quote after a short discovery call.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-[#A39C90] mt-3"
            >
              {siteConfig.locationLine}
            </motion.p>

            {/* Quick facts */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.55 } } }}
              className="mt-7 flex flex-wrap gap-2.5"
            >
              {[
                `From $${cheapest}`,
                "Fixed quotes",
                "30 days free support",
                "You own the code",
              ].map((t) => (
                <motion.span
                  key={t}
                  variants={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,241,234,0.1)] bg-[#17150F]/70 px-3 py-1.5 text-xs font-mono text-[#F5F1EA]/90"
                >
                  <Check size={12} className="text-[#5FA8A0]" /> {t}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Quick jump chips */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-mono uppercase tracking-wider text-[#A39C90]">Jump to</span>
            {serviceCategories.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-[rgba(245,241,234,0.1)] bg-[#17150F] px-3 py-1 text-xs text-[#A39C90] transition-colors hover:border-[#E8734A]/50 hover:text-[#F5F1EA]"
              >
                {s.title}
              </a>
            ))}
          </div>

          {/* Ready-made banner */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            onPointerMove={spot}
            className="group relative mb-6 overflow-hidden rounded-2xl border border-[#E8734A]/30 bg-gradient-to-br from-[#E8734A]/[0.12] via-[#17150F] to-[#17150F] p-6 md:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(232,115,74,0.16), transparent 60%)",
              }}
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8734A]/15 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-[#E8734A]">
                  <Sparkles size={12} /> Best value
                </span>
                <h2 className="mt-3 text-xl md:text-2xl font-semibold text-[#F5F1EA]">
                  {readyMade.title}
                  <span className="ml-3 font-mono text-[#E8734A]">
                    <AnimatedPrice value={readyMade.price} />
                  </span>
                </h2>
                <p className="mt-1.5 text-sm md:text-base text-[#A39C90]">
                  {readyMade.tagline} A finished design, customised to your brand.
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {readyMade.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-[#F5F1EA]/90">
                      <Check size={15} className="text-[#5FA8A0] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Magnetic strength={0.25}>
                <Link
                  href="/templates"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8734A] px-6 py-3 text-sm font-medium text-[#12110F] whitespace-nowrap"
                >
                  Browse templates <ArrowRight size={15} />
                </Link>
              </Magnetic>
            </div>
          </motion.div>

          {/* ───────── Pricing cards ───────── */}
          <motion.div
            variants={grid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24"
          >
            {serviceCategories.map((svc) => {
              const Icon = icons[svc.icon];
              const wide = svc.id === "hourly";
              return (
                <motion.div
                  key={svc.id}
                  id={svc.id}
                  variants={item}
                  onPointerMove={spot}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-6 scroll-mt-28 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(232,115,74,0.4)] ${
                    wide ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(232,115,74,0.11), transparent 60%)",
                    }}
                  />

                  <div className="relative mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(232,115,74,0.1)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                        <Icon size={21} strokeWidth={1.5} className="text-[#E8734A]" />
                      </div>
                      <h2 className="text-base font-semibold text-[#F5F1EA]">{svc.title}</h2>
                    </div>
                    {svc.popular && (
                      <span className="rounded-full bg-[#5FA8A0]/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#5FA8A0]">
                        Most requested
                      </span>
                    )}
                  </div>

                  <div className="relative mb-3 flex items-end justify-between">
                    <div>
                      <span className="text-xs text-[#A39C90]">Starting from</span>
                      <div>
                        <AnimatedPrice
                          value={svc.startingPrice}
                          suffix={svc.priceSuffix}
                          className="font-mono text-3xl font-bold text-[#F5F1EA]"
                        />
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#252220] px-2.5 py-1 text-[11px] font-mono text-[#A39C90]">
                      <Clock size={11} /> {svc.timeline}
                    </span>
                  </div>

                  <p className="relative mb-4 text-sm leading-relaxed text-[#A39C90]">{svc.summary}</p>

                  <ul
                    className={`relative mb-5 ${
                      wide ? "grid gap-2 sm:grid-cols-2 lg:grid-cols-4" : "space-y-2"
                    }`}
                  >
                    {svc.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-sm text-[#F5F1EA]/90">
                        <Check size={15} className="mt-0.5 shrink-0 text-[#5FA8A0]" />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mb-6 flex flex-wrap gap-1.5">
                    {svc.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#252220] px-2 py-0.5 text-xs font-mono text-[#5FA8A0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/contact?service=${svc.id}`}
                    className={`relative mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#252220] px-4 py-2.5 text-sm font-medium text-[#F5F1EA] transition-colors hover:bg-[#E8734A] hover:text-[#12110F] ${
                      wide ? "self-start px-6" : ""
                    }`}
                  >
                    Get a quote
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* ───────── Process ───────── */}
          <Process />

          {/* ───────── Why me ───────── */}
          <section className="mb-24">
            <SectionHead label="Why me" title="What you get" shimmer="working with me" />
            <motion.div
              variants={grid}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {whyWorkWithMe.map((w) => (
                <motion.div
                  key={w.title}
                  variants={item}
                  className="flex gap-4 rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-colors hover:border-[rgba(232,115,74,0.3)]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5FA8A0]/10">
                    <ShieldCheck size={18} className="text-[#5FA8A0]" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-semibold text-[#F5F1EA]">{w.title}</h3>
                    <p className="text-sm leading-relaxed text-[#A39C90]">{w.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* ───────── FAQ ───────── */}
          <Faq />

          {/* ───────── CTA ───────── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-gradient-to-r from-[#E8734A]/10 to-transparent p-6 md:p-10"
          >
            <h2 className="mb-2 text-xl md:text-2xl font-semibold text-[#F5F1EA]">Not sure which service fits?</h2>
            <p className="mb-6 max-w-lg text-sm md:text-base text-[#A39C90]">
              Describe what you want to build and I&apos;ll recommend the simplest solution that works.
            </p>
            <div className="flex flex-wrap gap-3">
              <Magnetic strength={0.25}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F]"
                >
                  Tell me about your project <ArrowRight size={14} />
                </Link>
              </Magnetic>
              {siteConfig.bookingUrl && (
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(245,241,234,0.15)] px-5 py-2.5 text-sm text-[#F5F1EA] transition-colors hover:border-[#E8734A]"
                >
                  <CalendarDays size={14} /> Book a free call
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* ───────────────────────── Process ───────────────────────── */

function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <section className="mb-24">
      <SectionHead label="Process" title="From first call" shimmer="to launch" />

      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <ol ref={ref} className="relative ml-3 max-w-3xl space-y-9">
          {/* track + progress */}
          <span aria-hidden className="absolute left-0 top-1 bottom-1 w-px bg-[rgba(245,241,234,0.1)]" />
          <motion.span
            aria-hidden
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-[#E8734A] to-[#5FA8A0]"
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative pl-9"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                className="absolute -left-[13px] top-0 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#E8734A]/60 bg-[#17150F] font-mono text-[11px] text-[#E8734A]"
              >
                {i + 1}
              </motion.span>
              <h3 className="mb-1 text-base font-semibold text-[#F5F1EA]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#A39C90]">{step.description}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="h-fit rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 lg:sticky lg:top-28"
        >
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#F5F1EA]">
            <MessageCircle size={16} className="text-[#E8734A]" /> How we&apos;ll communicate
          </h3>
          <ul className="space-y-3">
            {communication.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-start gap-2 text-sm text-[#A39C90]"
              >
                <span className="text-[#5FA8A0]">&rarr;</span>
                {c}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mb-24 max-w-3xl">
      <SectionHead label="FAQ" title="Frequently asked" shimmer="questions" />
      <div className="divide-y divide-[rgba(245,241,234,0.08)] border-y border-[rgba(245,241,234,0.08)]">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.04 }}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-[#F5F1EA] transition-colors hover:text-[#E8734A]"
              >
                {f.q}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="shrink-0 text-[#E8734A]"
                >
                  <Plus size={20} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm leading-relaxed text-[#A39C90]">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}