"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "framer-motion";
import {
  ArrowRight,
  Check,
  RotateCw,
  LayoutDashboard,
  Search,
  Globe,
  Server,
  Palette,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PACKAGE, type Template } from "@/lib/templates";
import { siteConfig } from "@/content/site-config";

/** WhatsApp link with a pre-filled "full demo" request. */
export const demoHref = (name: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi, I would like to see the full demo of " + name + ".")}`;

/** Wrap a float into [-n/2, n/2) — used for the endless (cyclic) carousel on the home page. */
export const wrap = (v: number, n: number) => ((((v + n / 2) % n) + n) % n) - n / 2;

type CardProps = {
  t: Template;
  i: number;
  n: number;
  pos: MotionValue<number>;
  cyclic: boolean;
  active: boolean;
  flipped: boolean;
  showBack: boolean;
  onSelect: () => void;
};

function CoverCard({ t, i, n, pos, cyclic, active, flipped, showBack, onSelect }: CardProps) {
  // d = signed distance from the centre (0 = the middle card). Everything below derives from it.
  const d = useTransform(pos, (v) => (cyclic ? wrap(i - v, n) : i - v));
  const limit = cyclic ? Math.min(2.5, n / 2) : 2.5;

  const x = useTransform(d, (v) => {
    const a = Math.abs(v);
    const m = Math.min(a, 1) * 58 + Math.max(a - 1, 0) * 30;
    return `calc(-50% + ${Math.sign(v) * m}%)`;
  });
  const rotateY = useTransform(d, (v) => -Math.max(-1.5, Math.min(1.5, v)) * 36);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 2) * 0.13);
  const opacity = useTransform(d, (v) => Math.max(0, Math.min(1, (limit - Math.abs(v)) * 1.5)));
  const filter = useTransform(
    d,
    (v) => `blur(${(Math.min(Math.abs(v), 2) * 2.6).toFixed(2)}px) brightness(${(1 - Math.min(Math.abs(v), 2) * 0.14).toFixed(3)})`,
  );
  const zIndex = useTransform(d, (v) => Math.round(100 - Math.abs(v) * 10));
  const [broken, setBroken] = useState(false);

  return (
    <motion.div
      style={{ x, rotateY, scale, opacity, filter, zIndex }}
      onClick={onSelect}
      data-active-card={active ? "true" : undefined}
      className="absolute left-1/2 top-0 aspect-[4/5] h-full cursor-pointer will-change-transform"
    >
      <motion.div
        animate={{ rotateY: showBack && flipped && active ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {/* ───── Front ───── */}
        <div
          className={`absolute inset-0 overflow-hidden rounded-3xl border bg-[#17150F] transition-[border-color,box-shadow] duration-500 [backface-visibility:hidden] ${
            active
              ? "border-[#E8734A]/50 shadow-[0_30px_80px_-24px_rgba(232,115,74,0.45)]"
              : "border-[rgba(245,241,234,0.1)] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.8)]"
          }`}
        >
          {/* placeholder shows until the screenshot exists in /public/templates */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#3a2217] via-[#1d1713] to-[#12110F]" />
          {!broken && (
            <Image
              src={t.image}
              alt={`${t.name} website template`}
              fill
              sizes="(max-width: 768px) 80vw, 460px"
              className="object-cover object-top"
              draggable={false}
              onError={() => setBroken(true)}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-[#0D0C0A]/35 to-transparent" />

          <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-[#E8734A] to-[#F08A5D] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#12110F] shadow-lg">
            {t.category}
          </span>

          <span className="absolute left-4 top-14 rounded-full border border-[rgba(245,241,234,0.2)] bg-[#0D0C0A]/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F1EA]/80 backdrop-blur-sm">
            Landing page
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5FA8A0]">
              Full website · ${t.price}
            </div>
            <h3 className="text-2xl font-semibold leading-tight text-[#F5F1EA]">{t.name}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {t.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[rgba(245,241,234,0.18)] bg-[#0D0C0A]/40 px-2.5 py-0.5 text-[11px] text-[#F5F1EA]/90 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
            {showBack && active && (
              <div className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F1EA] px-4 py-2 text-sm font-medium text-[#E8734A]">
                See what&apos;s included <RotateCw size={14} />
              </div>
            )}
          </div>
        </div>

        {/* ───── Back (home page only) ───── */}
        {showBack && (
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-[#E8734A]/40 bg-gradient-to-br from-[#241812] via-[#17150F] to-[#17150F] p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5FA8A0]">{t.category}</div>
            <h3 className="mt-1 text-xl font-semibold text-[#F5F1EA]">{t.name}</h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-bold text-[#E8734A]">${t.price}</span>
              <span className="text-xs text-[#A39C90]">one-time · full website</span>
            </div>

            <ul className="mt-4 space-y-2">
              {PACKAGE.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-[13px] leading-snug text-[#F5F1EA]/90">
                  <Check size={14} className="mt-0.5 shrink-0 text-[#5FA8A0]" />
                  {h}
                </li>
              ))}
            </ul>

            <a
              href={demoHref(t.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-3 inline-flex items-center gap-1 text-xs text-[#5FA8A0] transition-colors hover:text-[#E8734A]"
            >
              Want the full demo? Contact me <ArrowRight size={12} />
            </a>

            <div className="mt-auto flex gap-2 pt-3">
              <Link
                href="/contact"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E8734A] px-3 py-2 text-sm font-medium text-[#12110F]"
              >
                Get this <ArrowRight size={14} />
              </Link>
              <Link
                href={`/templates#${t.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center rounded-full border border-[rgba(245,241,234,0.2)] px-3 py-2 text-sm text-[#F5F1EA]"
              >
                Details
              </Link>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Coverflow({
  items,
  pos,
  cyclic,
  activeIndex,
  flipped = false,
  showBack = false,
  onSelect,
  className = "",
}: {
  items: Template[];
  pos: MotionValue<number>;
  cyclic: boolean;
  activeIndex: number;
  flipped?: boolean;
  showBack?: boolean;
  onSelect: (i: number) => void;
  className?: string;
}) {
  return (
    <div className={`relative touch-pan-y select-none [perspective:1400px] ${className}`}>
      {items.map((t, i) => (
        <CoverCard
          key={t.slug}
          t={t}
          i={i}
          n={items.length}
          pos={pos}
          cyclic={cyclic}
          active={i === activeIndex}
          flipped={flipped}
          showBack={showBack}
          onSelect={() => onSelect(i)}
        />
      ))}
    </div>
  );
}


/* ───────────────── Animated backdrop (fills the empty sides) ───────────────── */

type ChipDef = { icon: LucideIcon; text: string; top: string; edge: string; side: "l" | "r"; delay: number };

const CHIPS: ChipDef[] = [
  { icon: LayoutDashboard, text: "Admin panel included", top: "24%", edge: "5%", side: "l", delay: 0 },
  { icon: Search, text: "SEO in the code", top: "47%", edge: "9%", side: "l", delay: 0.9 },
  { icon: Globe, text: "1-year domain free", top: "70%", edge: "4%", side: "l", delay: 1.8 },
  { icon: Server, text: "1-year hosting", top: "26%", edge: "6%", side: "r", delay: 0.5 },
  { icon: Palette, text: "Made for your brand", top: "49%", edge: "10%", side: "r", delay: 1.4 },
  { icon: Zap, text: "Live in days", top: "71%", edge: "5%", side: "r", delay: 2.2 },
];

function FloatChip({ c, progress, i, scale }: { c: ChipDef; progress: MotionValue<number>; i: number; scale: number }) {
  const Icon = c.icon;
  const dir = c.side === "l" ? -1 : 1;
  const x = useTransform(progress, [0, 1], [0, dir * 36]);
  return (
    <motion.div
      style={{ x, top: `calc(${c.top} * ${scale})`, [c.side === "l" ? "left" : "right"]: c.edge }}
      className="absolute hidden xl:block"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + i * 0.12 }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: c.delay }}
          className="flex items-center gap-2.5 rounded-full border border-[rgba(245,241,234,0.1)] bg-[#17150F]/80 py-2 pl-2 pr-4 text-sm text-[#F5F1EA]/90 shadow-[0_10px_40px_-15px_rgba(232,115,74,0.4)] backdrop-blur"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8734A]/15">
            <Icon size={16} className="text-[#E8734A]" />
          </span>
          {c.text}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Pulsing rings, a scroll-driven outlined word band, floating feature chips and drifting dots. */
export function CoverBackdrop({
  progress,
  ringTop = "48%",
  chipScale = 1,
}: {
  progress: MotionValue<number>;
  ringTop?: string;
  /** < 1 squeezes the floating chips towards the top so they stay clear of text below the carousel */
  chipScale?: number;
}) {
  const band = useTransform(progress, [0, 1], ["4%", "-42%"]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* outlined word band that slides with scroll */}
      <motion.div
        style={{
          x: band,
          top: "30%",
          fontSize: "clamp(90px, 15vw, 240px)",
          WebkitTextStroke: "1px rgba(245,241,234,0.09)",
          color: "transparent",
        }}
        className="absolute left-0 select-none whitespace-nowrap font-bold leading-none tracking-tight"
      >
        READY-MADE · ADMIN PANEL · DOMAIN · HOSTING · SEO · READY-MADE · ADMIN PANEL ·
      </motion.div>

      {/* pulsing rings */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{ width: 380, height: 380, top: ringTop, x: "-50%", y: "-50%" }}
          className="absolute left-1/2 rounded-full border border-[#E8734A]/25"
          animate={{ scale: [0.7, 2.6], opacity: [0.55, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: i * 2.3, ease: "easeOut" }}
        />
      ))}

      {/* drifting dots */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: `${(i * 53 + 7) % 100}%`,
            width: 2 + (i % 3),
            height: 2 + (i % 3),
          }}
          className={`absolute rounded-full ${i % 2 ? "bg-[#5FA8A0]" : "bg-[#E8734A]"}`}
          animate={{ y: [0, -24, 0], opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.4 }}
        />
      ))}

      {CHIPS.map((c, i) => (
        <FloatChip key={c.text} c={c} progress={progress} i={i} scale={chipScale} />
      ))}
    </div>
  );
}