"use client";

// components/home/home-tech-stack.tsx  (v2: marquee + animated tabs, much shorter)
// Same data as before: techCategories + coreStack from "@/content/tech-stack".

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import RevealWords from "@/components/motion/reveal-words";
import { techCategories, coreStack } from "@/content/tech-stack";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiDart,
  SiLangchain,
  SiPytorch,
  SiScikitlearn,
  SiHuggingface,
  SiFastapi,
  SiFlask,
  SiNodedotjs,
  SiPostgresql,
  SiSupabase,
  SiFirebase,
  SiRedis,
  SiDocker,
  SiGithubactions,
  SiVercel,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiFlutter,
  SiFramer,
  SiDjango,
  SiLaravel,
  SiVuedotjs,
  SiMysql,
  SiSqlite,
  SiPhp,
  SiN8N,
  SiZapier,
  SiGooglecloud,
  SiGit,
} from "react-icons/si";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 5000;

const techIconMap: Record<string, React.ReactNode> = {
  Python: <SiPython size={14} />,
  TypeScript: <SiTypescript size={14} />,
  JavaScript: <SiJavascript size={14} />,
  Dart: <SiDart size={14} />,
  LangChain: <SiLangchain size={14} />,
  "Hugging Face": <SiHuggingface size={14} />,
  FastAPI: <SiFastapi size={14} />,
  Flask: <SiFlask size={14} />,
  "Node.js": <SiNodedotjs size={14} />,
  PostgreSQL: <SiPostgresql size={14} />,
  Supabase: <SiSupabase size={14} />,
  Firebase: <SiFirebase size={14} />,
  Redis: <SiRedis size={14} />,
  Docker: <SiDocker size={14} />,
  "GitHub Actions": <SiGithubactions size={14} />,
  Vercel: <SiVercel size={14} />,
  "Next.js": <SiNextdotjs size={14} />,
  React: <SiReact size={14} />,
  "Tailwind CSS": <SiTailwindcss size={14} />,
  Django: <SiDjango size={14} />,
  Laravel: <SiLaravel size={14} />,
  Vue: <SiVuedotjs size={14} />,
  MySQL: <SiMysql size={14} />,
  SQLite: <SiSqlite size={14} />,
  PHP: <SiPhp size={14} />,
  n8n: <SiN8N size={14} />,
  Zapier: <SiZapier size={14} />,
  "Google Cloud": <SiGooglecloud size={14} />,
  Git: <SiGit size={14} />,
  Flutter: <SiFlutter size={14} />,
  "Framer Motion": <SiFramer size={14} />,
  PyTorch: <SiPytorch size={14} />,
  "Scikit-learn": <SiScikitlearn size={14} />,
};

const trackSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function HomeTechStack() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const cats = techCategories;
  const current = cats[active];
  const total = new Set([...coreStack, ...cats.flatMap((c) => c.items)]).size;

  // gentle auto-rotate until the visitor takes control
  useEffect(() => {
    if (!auto || hover || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % cats.length), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [active, auto, hover, reduce, cats.length]);

  return (
    <section className="relative overflow-hidden py-8 md:py-12">
      <div aria-hidden className="blob blob-2 -right-24 top-0 h-60 w-60 bg-[#5FA8A0]/10" />
      <div aria-hidden className="blob blob-1 -left-24 bottom-0 h-60 w-60 bg-[#E8734A]/10" />

      <div className="section-container relative">
        {/* ---------- header ---------- */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="sh-label mb-2 text-xs font-mono uppercase tracking-wider text-[#5FA8A0]"
            >
              Tooling
            </motion.span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">
              <RevealWords text="Tech Stack" />
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            className="hidden font-mono text-xs text-[#A39C90] sm:block"
          >
            <span className="text-lg text-[#E8734A]">{total}+</span> technologies, one engineer
          </motion.p>
        </div>

        {/* ---------- core stack marquee ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="marquee-mask mb-4 overflow-hidden rounded-xl border border-[rgba(232,115,74,0.22)] bg-[#17150F]/80 py-3"
        >
          <ul className="animate-marquee flex w-max items-center gap-3 pr-3" style={{ animationDuration: "32s" }}>
            {[...coreStack, ...coreStack].map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= coreStack.length}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(245,241,234,0.08)] bg-[#252220] px-4 py-1.5 font-mono text-sm text-[#F5F1EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E8734A]/50 hover:shadow-[0_8px_24px_-12px_rgba(232,115,74,0.6)]"
              >
                <span
                  className="floaty inline-flex text-[#E8734A] transition-transform duration-300 group-hover:scale-125 [&>svg]:h-4 [&>svg]:w-4"
                  style={{ animationDelay: `${(i % 6) * 0.35}s` }}
                >
                  {techIconMap[item] ?? <span className="h-1.5 w-1.5 rounded-full bg-[#E8734A]" />}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ---------- tabbed categories ---------- */}
        <motion.div
          layout
          onPointerMove={trackSpotlight}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE, layout: { duration: 0.5, ease: EASE } }}
          className="spotlight-card relative overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-4 md:p-5"
        >
          {/* tabs */}
          <div
            role="tablist"
            className="relative mb-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {cats.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.category}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  className={`relative flex-none whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${
                    on ? "text-[#12110F]" : "text-[#A39C90] hover:text-[#F5F1EA]"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="tech-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E8734A] to-[#F08A63] shadow-[0_6px_20px_-8px_rgba(232,115,74,0.8)]"
                    />
                  )}
                  <span className="relative">
                    {c.category}
                    <sup className={`ml-1 font-mono text-[9px] ${on ? "opacity-70" : "text-[#5FA8A0]"}`}>
                      {c.items.length}
                    </sup>
                  </span>
                </button>
              );
            })}
          </div>

          {/* autoplay progress */}
          <div className="mb-4 h-px w-full bg-[rgba(245,241,234,0.08)]">
            {auto && !reduce && (
              <motion.div
                key={`${active}-${hover}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hover ? 0 : 1 }}
                transition={{ duration: hover ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                className="h-px origin-left bg-[#E8734A]"
              />
            )}
          </div>

          {/* tiles */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={current.category}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.04 } },
                exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
              }}
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {current.items.map((item) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: 18, scale: 0.9 },
                    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } },
                    exit: { opacity: 0, y: -8, scale: 0.95, transition: { duration: 0.15 } },
                  }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-[rgba(245,241,234,0.08)] bg-[#201D18] px-3 py-2.5 font-mono text-xs text-[#F5F1EA] transition-colors duration-300 hover:border-[#5FA8A0]/50"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#5FA8A0]/0 to-[#5FA8A0]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="relative inline-flex flex-none text-[#5FA8A0] transition-all duration-300 group-hover:rotate-[-10deg] group-hover:scale-125 group-hover:text-[#E8734A] [&>svg]:h-[18px] [&>svg]:w-[18px]">
                    {techIconMap[item] ?? <span className="h-1.5 w-1.5 rounded-full bg-[#5FA8A0]" />}
                  </span>
                  <span className="relative truncate">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}