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
import { ArrowRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { TEMPLATES } from "@/lib/templates";
import { Coverflow, CoverBackdrop, demoHref } from "@/components/sections/TemplatesCoverflow";
import { AnimatedPrice } from "@/components/motion/animated-price";

export function TemplatesStage() {
  const n = TEMPLATES.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [0, Math.max(n - 1, 0)]);
  const pos = useSpring(raw, { stiffness: 110, damping: 24, mass: 0.6 });

  useMotionValueEvent(pos, "change", (v) => {
    const k = Math.max(0, Math.min(n - 1, Math.round(v)));
    setActive((a) => (a === k ? a : k));
  });

  const goTo = (k: number, smooth = true) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * (n > 1 ? k / (n - 1) : 0), behavior: smooth ? "smooth" : "auto" });
  };

  // Deep link: /templates#beauty-salon jumps to that slide.
  useEffect(() => {
    const slug = window.location.hash.replace("#", "");
    const k = TEMPLATES.findIndex((t) => t.slug === slug);
    if (k > 0) {
      const id = setTimeout(() => goTo(k, false), 150);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const slug = TEMPLATES[active]?.slug;
    if (slug) history.replaceState(null, "", `#${slug}`);
  }, [active]);

  const t = TEMPLATES[active];

  return (
    <section ref={ref} id="browse" style={{ height: `${Math.max(n * 90, 140)}dvh` }} className="relative">
      <div
        className="sticky top-0 flex h-dvh flex-col overflow-hidden"
        style={{ paddingTop: "var(--nav-height)" }}
      >
        <div className="blob blob-2 opacity-30" aria-hidden />
        <CoverBackdrop progress={scrollYProgress} ringTop="38%" chipScale={0.6} />

        {/* Progress row */}
        <div className="section-container relative w-full pt-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#A39C90]">
              <span className="text-[#E8734A]">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-[rgba(245,241,234,0.1)]">
              <motion.div
                style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                className="h-full bg-gradient-to-r from-[#E8734A] to-[#5FA8A0]"
              />
            </div>
            <AnimatePresence>
              {active === 0 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#A39C90] sm:inline-flex"
                >
                  Scroll to browse
                  <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
                    <ChevronDown size={14} />
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Coverflow — moves with scroll, only the middle card is sharp */}
        <Coverflow
          items={TEMPLATES}
          pos={pos}
          cyclic={false}
          activeIndex={active}
          onSelect={(i) => goTo(i)}
          className="relative mx-auto mt-6 mb-6 h-[38dvh] w-full max-w-[1200px] flex-none sm:h-[44dvh] lg:h-[50dvh]"
        />

        {/* Details change per slide */}
        <div className="section-container relative min-h-0 w-full flex-1 pb-6 pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-start gap-x-10 gap-y-4 md:grid-cols-[1.2fr_1.3fr_auto]"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5FA8A0]">{t.category}</div>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">{t.name}</h2>
                <p className="mt-1.5 text-sm text-[#F5F1EA]/90">{t.tagline}</p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A39C90] md:line-clamp-3">
                  {t.description}
                </p>
                <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
                  {t.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#252220] px-2.5 py-0.5 text-xs font-mono text-[#5FA8A0]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="hidden grid-cols-1 gap-x-6 gap-y-2 sm:grid sm:grid-cols-2">
                {t.features.slice(0, 6).map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05 }}
                    className="flex items-start gap-2 text-[13px] leading-snug text-[#F5F1EA]/90"
                  >
                    <Check size={14} className="mt-0.5 shrink-0 text-[#5FA8A0]" />
                    {f}
                  </motion.li>
                ))}
              </ul>

              <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-3">
                <div className="md:text-right">
                  <div className="text-[11px] text-[#A39C90]">Full website package</div>
                  <AnimatedPrice value={t.price} className="font-mono text-3xl font-bold text-[#E8734A] md:text-4xl" />
                </div>
                <div className="flex gap-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F]"
                  >
                    Get this website <ArrowRight size={14} />
                  </Link>
                  <a
                    href={demoHref(t.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(245,241,234,0.2)] px-4 py-2.5 text-sm text-[#F5F1EA] transition-colors hover:border-[#E8734A] hover:text-[#E8734A]"
                  >
                    <MessageCircle size={14} /> Full demo
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default TemplatesStage;