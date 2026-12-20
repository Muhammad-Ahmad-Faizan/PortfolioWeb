"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  Globe,
  Server,
  Monitor,
  Smartphone,
  Workflow,
  Bot,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Rocket,
} from "lucide-react";
import { serviceCategories, readyMade, type ServiceCategory } from "@/content/services";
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

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function HomeServices() {
  const cards = serviceCategories.filter((s) => s.id !== "hourly");
  const hourly = serviceCategories.find((s) => s.id === "hourly");

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="blob blob-2 opacity-40" aria-hidden />
      <div className="section-container relative">
        {/* Heading */}
        <div className="mb-10 md:mb-12 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sh-label text-xs font-mono text-[#5FA8A0] uppercase tracking-wider mb-3"
          >
            Services
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F1EA] leading-[1.1]">
            <RevealWords text="Clear services." />
            <br />
            <span className="text-shimmer">
              <RevealWords text="Clear prices." delay={0.25} />
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-[#A39C90] text-base md:text-lg leading-relaxed"
          >
            Pick what you need. Every project gets a fixed quote after a short call, with no hourly surprises.
          </motion.p>
        </div>

        {/* Ready-made banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={spot}
          className="group relative mb-5 overflow-hidden rounded-2xl border border-[#E8734A]/30 bg-gradient-to-br from-[#E8734A]/[0.12] via-[#17150F] to-[#17150F] p-6 md:p-8"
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
                <Rocket  size={12} /> Fastest way to launch
              </span>
              <h3 className="mt-3 text-xl md:text-2xl font-semibold text-[#F5F1EA]">
                {readyMade.title}
                <span className="ml-3 font-mono text-[#E8734A]">
                  <AnimatedPrice value={readyMade.price} />
                </span>
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-[#A39C90]">{readyMade.tagline}</p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {readyMade.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.07 }}
                    className="flex items-center gap-2 text-sm text-[#F5F1EA]/90"
                  >
                    <Check size={15} className="text-[#5FA8A0] shrink-0" />
                    {p}
                  </motion.li>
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

        {/* Service cards */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {cards.map((svc) => {
            const Icon = icons[svc.icon];
            return (
              <motion.div key={svc.id} variants={item} className="h-full">
                <Link
                  href={`/services#${svc.id}`}
                  onPointerMove={spot}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(232,115,74,0.4)]"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(232,115,74,0.12), transparent 60%)",
                    }}
                  />
                  <div className="relative flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(232,115,74,0.1)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon size={21} strokeWidth={1.5} className="text-[#E8734A]" />
                    </div>
                    {svc.popular ? (
                      <span className="rounded-full bg-[#5FA8A0]/15 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#5FA8A0]">
                        Most requested
                      </span>
                    ) : (
                      <ArrowUpRight
                        size={18}
                        className="text-[#A39C90] opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-[#E8734A]"
                      />
                    )}
                  </div>

                  <h3 className="relative mt-4 text-base font-semibold text-[#F5F1EA]">{svc.title}</h3>
                  <p className="relative mt-1.5 mb-5 text-sm leading-relaxed text-[#A39C90]">{svc.short}</p>

                  <div className="relative mt-auto flex items-end justify-between border-t border-[rgba(245,241,234,0.06)] pt-4">
                    <div>
                      <div className="text-[11px] text-[#A39C90]">Starting from</div>
                      <AnimatedPrice value={svc.startingPrice} className="font-mono text-2xl font-bold text-[#F5F1EA]" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#252220] px-2.5 py-1 text-[11px] font-mono text-[#A39C90]">
                      <Clock size={11} /> {svc.timeline}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F]/60 px-5 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[#A39C90]">
            {hourly && (
              <>
                Need ongoing help? Hire me hourly from{" "}
                <span className="font-mono text-[#F5F1EA]">${hourly.startingPrice}/hr</span>. Every project includes{" "}
                <span className="text-[#F5F1EA]">30 days of free bug fixes</span>.
              </>
            )}
          </p>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#E8734A]"
          >
            See all services &amp; pricing
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}