"use client";

// components/home/featured-notes.tsx  (v2: compact animated list)
// Same data as before: notes from "@/content/notes". Shows the 3 latest.

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/motion/magnetic";
import RevealWords from "@/components/motion/reveal-words";
import { notes } from "@/content/notes";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FeaturedNotes() {
  const featuredNotes = notes.slice(0, 3);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden py-8 md:py-12">
      <div aria-hidden className="blob blob-1 -right-24 top-0 h-56 w-56 bg-[#E8734A]/10" />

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
              Writing
            </motion.span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">
              <RevealWords text="Engineering Notes" />
            </h2>
          </div>

          <Magnetic strength={0.25}>
            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,241,234,0.12)] px-4 py-2 text-sm text-[#A39C90] transition-colors hover:border-[#E8734A]/60 hover:text-[#E8734A]"
            >
              <span>All notes</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Magnetic>
        </div>

        {/* ---------- list ---------- */}
        <ul onMouseLeave={() => setHovered(null)} className="relative">
          {featuredNotes.map((note, i) => {
            const on = hovered === note.slug;
            return (
              <motion.li
                key={note.slug}
                initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
                onMouseEnter={() => setHovered(note.slug)}
                className="relative"
              >
                {/* divider that draws itself */}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[rgba(245,241,234,0.1)]"
                />

                {/* sliding hover highlight shared between rows */}
                {on && (
                  <motion.span
                    layoutId="note-hover"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E8734A]/10 via-[#252220]/60 to-transparent"
                  />
                )}

                <Link
                  href={`/notes/${note.slug}`}
                  className="group relative flex items-center gap-4 px-3 py-4 md:gap-8 md:px-5"
                >
                  {/* number */}
                  <span
                    aria-hidden
                    className="w-8 flex-none font-mono text-xl text-transparent transition-all duration-500 md:w-12 md:text-3xl"
                    style={{
                      WebkitTextStroke: on
                        ? "1px rgba(232,115,74,0.9)"
                        : "1px rgba(245,241,234,0.25)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* text */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      {note.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#252220] px-2 py-0.5 font-mono text-[11px] text-[#5FA8A0] transition-colors duration-300 group-hover:bg-[#5FA8A0]/15"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="ml-1 font-mono text-[11px] text-[#A39C90]">{note.date}</span>
                    </div>

                    <h3 className="text-base font-semibold text-[#F5F1EA] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#E8734A] md:text-lg">
                      {note.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#A39C90] transition-colors duration-300 group-hover:text-[#F5F1EA]/80 md:line-clamp-1">
                      {note.summary}
                    </p>
                  </div>

                  {/* arrow */}
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[rgba(245,241,234,0.12)] text-[#A39C90] transition-all duration-500 group-hover:rotate-0 group-hover:border-[#E8734A] group-hover:bg-[#E8734A] group-hover:text-[#12110F] md:-rotate-45">
                    <ArrowRight size={16} strokeWidth={1.75} />
                  </span>
                </Link>

                {/* closing divider on the last row */}
                {i === featuredNotes.length - 1 && (
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE, delay: 0.4 }}
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-[rgba(245,241,234,0.1)]"
                  />
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}