// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import ProjectCard from "@/components/ui/project-card";
// import { featuredProjects } from "@/content/projects";

// export default function FeaturedProjects() {
//   return (
//     <section className="py-10 md:py-14">
//       <div className="section-container">
//         <div className="flex items-end justify-between mb-8 md:mb-10">
//           <div>
//             <span className="sh-label text-xs font-mono text-[#5FA8A0] uppercase tracking-wider mb-3">
//               Case studies
//             </span>
//             <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F1EA]">
//               Selected Work
//             </h2>
//           </div>
//           <Link
//             href="/projects"
//             className="hidden md:inline-flex items-center gap-1.5 text-sm text-[#A39C90] hover:text-[#E8734A] transition-colors"
//           >
//             <span>All projects</span>
//             <ArrowRight size={14} strokeWidth={1.5} />
//           </Link>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {featuredProjects.map((project, i) => (
//             <motion.div
//               key={project.slug}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
//             >
//               <ProjectCard project={project} />
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-8 md:hidden">
//           <Link
//             href="/projects"
//             className="inline-flex items-center gap-1.5 text-sm text-[#A39C90] hover:text-[#E8734A] transition-colors"
//           >
//             <span>All projects</span>
//             <ArrowRight size={14} strokeWidth={1.5} />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

// components/home/featured-projects.tsx  (v3: expanding panels / accordion)
// One project open, the rest collapsed into vertical strips. Hover/tap to open,
// auto-advances with a progress bar (pauses on hover, off for reduced-motion users).
//
// I haven't seen your project data, so field names are read defensively below.
// If something shows blank, adjust the `pick(...)` key lists in the helpers.

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/motion/magnetic";
import { featuredProjects } from "@/content/projects";

/* eslint-disable @typescript-eslint/no-explicit-any */
const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 6000;

const pick = (p: any, keys: string[]) => {
  for (const k of keys) if (p?.[k]) return p[k];
  return undefined;
};
const titleOf = (p: any): string => pick(p, ["title", "name"]) ?? "Project";
const descOf = (p: any): string =>
  pick(p, ["description", "summary", "tagline", "excerpt", "shortDescription"]) ?? "";
const tagOf = (p: any): string => {
  const t = pick(p, ["category", "type", "tags", "stack"]);
  return Array.isArray(t) ? String(t[0] ?? "") : String(t ?? "");
};
const imgOf = (p: any): string | undefined => {
  const v = pick(p, ["image", "cover", "thumbnail", "screenshot", "img"]);
  return typeof v === "string" ? v : v?.src;
};

export default function FeaturedProjects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = featuredProjects.length;

  return (
    <section className="relative overflow-hidden py-8 md:py-10">
      {/* keyframes for the autoplay progress bar */}
      <style>{`@keyframes fpbar{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      <div aria-hidden className="blob blob-2 -right-24 top-0 h-60 w-60 bg-[#5FA8A0]/10" />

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
              Case studies
            </motion.span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">
              {["Selected", "Work"].map((w, i) => (
                <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%", rotate: 4 }}
                    whileInView={{ y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.08 * i }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <Magnetic strength={0.25}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,241,234,0.12)] px-4 py-2 text-sm text-[#A39C90] transition-colors hover:border-[#E8734A]/60 hover:text-[#E8734A]"
            >
              <span>All projects</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Magnetic>
        </div>

        {/* ---------- expanding panels ---------- */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="flex h-[560px] flex-col gap-3 md:h-[360px] md:flex-row"
        >
          {featuredProjects.map((project: any, i: number) => {
            const isActive = i === active;
            const img = imgOf(project);
            const title = titleOf(project);
            const desc = descOf(project);
            const tag = tagOf(project);
            const num = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={project.slug ?? i}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={`Open ${title}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, y: 50, flexGrow: isActive ? 5 : 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                animate={{ flexGrow: isActive ? 5 : 1 }}
                transition={{
                  flexGrow: { type: "spring", stiffness: 110, damping: 20 },
                  default: { duration: 0.8, ease: EASE, delay: i * 0.08 },
                }}
                className={`relative min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden rounded-2xl border bg-[#17150F] transition-colors duration-500 ${
                  isActive
                    ? "border-[#E8734A]/45 shadow-[0_30px_80px_-40px_rgba(232,115,74,0.55)]"
                    : "border-[rgba(245,241,234,0.08)] hover:border-[#E8734A]/30"
                }`}
              >
                {/* background */}
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <motion.img
                    src={img}
                    alt=""
                    animate={{ scale: isActive ? 1.04 : 1.18, opacity: isActive ? 0.55 : 0.18 }}
                    transition={{ duration: 1.2, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-[#0D0C0A]/60 to-[#0D0C0A]/20" />
                <motion.div
                  aria-hidden
                  animate={{ opacity: isActive ? 1 : 0 }}
                  className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#E8734A]/20 blur-3xl"
                />

                {/* ---------- COLLAPSED content ---------- */}
                <motion.div
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 flex items-center justify-between p-4 md:flex-col md:items-start ${
                    isActive ? "pointer-events-none" : ""
                  }`}
                >
                  <span className="font-mono text-lg text-[#F5F1EA]/80 md:text-xl">{num}</span>
                  <span className="mx-4 min-w-0 flex-1 truncate text-sm font-medium text-[#F5F1EA] md:mx-0 md:max-h-[220px] md:flex-none md:[writing-mode:vertical-rl] md:rotate-180">
                    {title}
                  </span>
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[rgba(245,241,234,0.15)] text-[#A39C90]">
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </span>
                </motion.div>

                {/* ---------- EXPANDED content ---------- */}
                <motion.div
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 16 }}
                  transition={{ duration: 0.5, ease: EASE, delay: isActive ? 0.25 : 0 }}
                  className={`absolute inset-0 flex flex-col justify-end p-6 md:w-[600px] md:p-8 ${
                    isActive ? "" : "pointer-events-none"
                  }`}
                >
                  {/* giant outlined number */}
                  <span
                    aria-hidden
                    className="absolute right-5 top-2 select-none text-7xl font-semibold leading-none text-transparent md:right-8 md:text-8xl"
                    style={{ WebkitTextStroke: "1px rgba(245,241,234,0.35)" }}
                  >
                    {num}
                  </span>

                  {tag && (
                    <span className="absolute left-6 top-6 rounded-full bg-[#F5F1EA] px-3 py-1 text-xs font-medium text-[#12110F] md:left-8 md:top-8">
                      {tag}
                    </span>
                  )}

                  <h3 className="max-w-md text-xl font-semibold leading-tight text-[#F5F1EA] md:text-3xl">
                    {title}
                  </h3>
                  {desc && (
                    <p className="mt-2 line-clamp-2 max-w-md text-sm text-[#A39C90] md:text-base">
                      {desc}
                    </p>
                  )}

                  <Link
                    href={`/projects/${project.slug}`}
                    tabIndex={isActive ? 0 : -1}
                    className="group/btn mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-[#F5F1EA] py-1.5 pl-5 pr-1.5 text-sm font-medium text-[#12110F]"
                  >
                    View case study
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8734A] transition-transform duration-300 group-hover/btn:translate-x-0.5">
                      <ArrowRight
                        size={15}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </motion.div>

                {/* autoplay progress */}
                {isActive && (
                  <div className="absolute inset-x-5 bottom-3 h-[3px] rounded-full bg-[rgba(245,241,234,0.12)]">
                    <div
                      key={`${active}`}
                      onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                      className="h-full origin-left rounded-full bg-[#E8734A]"
                      style={{
                        animation: reduce ? "none" : `fpbar ${AUTOPLAY_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                        transform: reduce ? "scaleX(1)" : undefined,
                      }}
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}