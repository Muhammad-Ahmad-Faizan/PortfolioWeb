"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import SmartImage from "@/components/ui/smart-image";
import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import { Award, ExternalLink, BadgeCheck, ShieldCheck, Layers, Building2, Sparkles } from "lucide-react";
import { certifications, certCategories } from "@/content/certifications";
import RevealWords from "@/components/motion/reveal-words";

const EASE = [0.22, 1, 0.36, 1] as const;

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{n}</span>;
}

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function CertificationsView() {
  const [active, setActive] = useState<string>("All");
  const tabs = ["All", ...certCategories.filter((c) => certifications.some((x) => x.category === c))];
  const list = active === "All" ? certifications : certifications.filter((c) => c.category === active);

  const issuers = useMemo(() => Array.from(new Set(certifications.map((c) => c.issuer))), []);
  const verified = certifications.filter((c) => c.credentialUrl || c.badgeUrl).length;

  const stats = [
    { icon: Award, label: "Credentials", value: certifications.length },
    { icon: Building2, label: "Issuers", value: issuers.length },
    { icon: Layers, label: "Categories", value: tabs.length - 1 },
    { icon: ShieldCheck, label: "Verifiable", value: verified },
  ];

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24">
      {/* ───── Hero ───── */}
      <section className="relative">
        <div className="blob blob-1 opacity-40" aria-hidden />
        <div className="section-container relative">
          <div className="mb-10 max-w-3xl md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5FA8A0]"
            >
              <Award size={14} strokeWidth={1.5} />
              <span>Certifications</span>
            </motion.div>
            <h1 className="mb-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#F5F1EA] md:text-6xl">
              <RevealWords text="Proof behind" />{" "}
              <span className="text-shimmer">
                <RevealWords text="the work." delay={0.2} />
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-base leading-relaxed text-[#A39C90] md:text-lg"
            >
              Licenses, certifications, badges and competitions that back up the projects in my portfolio. Each one
              verifiable where the issuer allows it.
            </motion.p>
          </div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.45 } } }}
            className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                className="rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-4 md:p-5"
              >
                <s.icon size={18} className="mb-3 text-[#E8734A]" strokeWidth={1.5} />
                <div className="font-mono text-3xl font-bold text-[#F5F1EA] md:text-4xl">
                  <Count value={s.value} />
                </div>
                <div className="mt-0.5 text-xs text-[#A39C90]">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Issuer marquee */}
        {issuers.length > 0 && (
          <div className="marquee-mask mb-12 overflow-hidden border-y border-[rgba(245,241,234,0.06)] py-4">
            <div className="animate-marquee flex w-max items-center gap-10">
              {[...issuers, ...issuers, ...issuers, ...issuers].map((name, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-[#A39C90]">
                  {name}
                  <span className="relative flex h-2.5 w-2.5 flex-none">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8734a] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e8734a]" />
              </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="section-container">
        {/* ───── Filter tabs (sliding pill) ───── */}
        <div className="mb-10 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const count = t === "All" ? certifications.length : certifications.filter((c) => c.category === t).length;
            const on = active === t;
            return (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`relative rounded-full border px-3.5 py-1.5 font-mono text-sm transition-colors ${
                  on
                    ? "border-transparent text-[#12110F]"
                    : "border-[rgba(245,241,234,0.08)] bg-[#1C1A17] text-[#A39C90] hover:text-[#F5F1EA]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="cert-pill"
                    className="absolute inset-0 rounded-full bg-[#E8734A]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">
                  {t}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ───── Cards ───── */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.article
                key={c.title}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 8) * 0.045 }}
                onPointerMove={spot}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[rgba(232,115,74,0.4)] hover:shadow-[0_24px_60px_-28px_rgba(232,115,74,0.35)]"
              >
                {/* cursor glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(280px circle at var(--mx,50%) var(--my,50%), rgba(232,115,74,0.10), transparent 60%)",
                  }}
                />

                {/* image stage */}
                <div className="relative overflow-hidden bg-[#201D18]">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-60"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 0%, rgba(232,115,74,0.18), transparent 65%), radial-gradient(circle at 100% 100%, rgba(95,168,160,0.14), transparent 55%)",
                    }}
                  />
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#0D0C0A]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#5FA8A0] backdrop-blur">
                    {c.category}
                  </span>
                  <span className="absolute right-3 top-3 z-10 font-mono text-xs text-[rgba(245,241,234,0.25)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative transition-transform duration-500 group-hover:scale-[1.04]">
                    {c.image ? (
                      <SmartImage
                        src={c.image}
                        alt={`${c.title} — ${c.issuer}`}
                        label={c.title}
                        className="aspect-[16/10]"
                        imgClassName="!object-contain p-6 bg-transparent"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] items-center justify-center">
                        <BadgeCheck size={52} strokeWidth={1} className="text-[#E8734A]/60" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-5">
                  <h2 className="mb-1 text-base font-semibold leading-snug text-[#F5F1EA]">{c.title}</h2>
                  <p className="mb-4 text-sm text-[#A39C90]">
                    {c.issuer}
                    {c.date && <> &middot; {c.date}</>}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span key={s} className="rounded-full bg-[#252220] px-2 py-0.5 font-mono text-xs text-[#5FA8A0]">
                        {s}
                      </span>
                    ))}
                  </div>

                  {(c.credentialUrl || c.badgeUrl) && (
                    <div className="mt-auto flex flex-wrap gap-2">
                      {c.credentialUrl && (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8734A]/30 bg-[#E8734A]/10 px-3 py-1.5 text-xs font-medium text-[#F5F1EA] transition-colors hover:bg-[#E8734A] hover:text-[#12110F]"
                        >
                          <ShieldCheck size={13} /> Verify
                        </a>
                      )}
                      {c.badgeUrl && (
                        <a
                          href={c.badgeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,241,234,0.15)] px-3 py-1.5 text-xs font-medium text-[#A39C90] transition-colors hover:border-[#5FA8A0] hover:text-[#F5F1EA]"
                        >
                          <ExternalLink size={12} /> Credly badge
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* bottom accent line draws in on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#E8734A] to-[#5FA8A0] transition-transform duration-500 group-hover:scale-x-100"
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}