"use client";

// components/sections/contact-view.tsx
// Animated, explained contact page. Your <ContactForm /> is passed in untouched.
//
// Layout: hero -> 3 contact channels -> "what happens next" steps -> form + info sidebar.

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Cpu,
  FileText,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageSquareText,
  Rocket,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import RevealWords from "@/components/motion/reveal-words";
import { siteConfig } from "@/content/site-config";

const EASE = [0.22, 1, 0.36, 1] as const;

const trackSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

/** my local time, ticking, so visitors in other time zones know when I'm around */
function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date())
      );
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return <>{t || "--:--"}</>;
}

const steps = [
  {
    icon: Send,
    title: "You send your idea",
    text: "A few lines are enough: what you're building, when you need it, and a rough budget.",
  },
  {
    icon: MessageSquareText,
    title: "I reply with a plan",
    text: `Within ${"24 hours"} you get my thoughts, the simplest way to build it, and next steps.`,
  },
  {
    icon: Rocket,
    title: "Fixed quote, then we build",
    text: "After a short call you get a clear scope, timeline and fixed quote. Work starts with weekly milestones.",
  },
];

export default function ContactView({ form }: { form: React.ReactNode }) {
  const whatsapp = `https://wa.me/${siteConfig.whatsapp}`;

  const channels = [
    {
      key: "wa",
      href: whatsapp,
      external: true,
      icon: FaWhatsapp,
      title: "WhatsApp",
      desc: "Fastest way to reach me. Best for quick or urgent questions.",
      cta: "Start a chat",
      badge: "Fastest",
      accent: "#25D366",
    },
    {
      key: "mail",
      href: `mailto:${siteConfig.email}`,
      external: false,
      icon: Mail,
      title: "Email",
      desc: "Best for project details, briefs and attachments.",
      cta: siteConfig.email,
      accent: "#E8734A",
    },
    siteConfig.bookingUrl
      ? {
          key: "call",
          href: siteConfig.bookingUrl,
          external: true,
          icon: CalendarDays,
          title: "Book a free call",
          desc: "15 minutes to talk through your idea. No pressure, no commitment.",
          cta: "Pick a time",
          accent: "#5FA8A0",
        }
      : {
          key: "tpl",
          href: "/templates",
          external: false,
          icon: Layers,
          title: "Ready-made websites",
          desc: "Skip the wait: full websites from $600 with admin panel, domain and hosting.",
          cta: "Browse templates",
          accent: "#5FA8A0",
        },
  ];

  const info = [
    { icon: Clock, label: "Response time", value: siteConfig.responseTime },
    { icon: Cpu, label: "Preferred projects", value: siteConfig.preferredProjects },
    { icon: Globe, label: "Location", value: `${siteConfig.location} · remote worldwide` },
    { icon: MapPin, label: "Time zone", value: siteConfig.timezone },
  ];

  const socials = [
    { href: siteConfig.github, icon: FaGithub, label: "GitHub" },
    { href: siteConfig.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    { href: siteConfig.x, icon: FaXTwitter, label: "X" },
    { href: whatsapp, icon: FaWhatsapp, label: "WhatsApp" },
  ];

  return (
    <div className="relative overflow-hidden pb-16 pt-24 md:pb-24 md:pt-32">
      <div aria-hidden className="hero-grid absolute inset-x-0 top-0 h-[600px] opacity-60" />
      <div aria-hidden className="blob blob-1 -left-24 top-20 h-80 w-80 bg-[#E8734A]/12" />
      <div aria-hidden className="blob blob-2 -right-24 top-64 h-80 w-80 bg-[#5FA8A0]/10" />

      <div className="section-container relative">
        {/* ================= HERO ================= */}
        <div className="mb-10 max-w-3xl md:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="sh-label mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5FA8A0]"
          >
            <Mail size={14} strokeWidth={1.5} />
            <span>Contact</span>
          </motion.div>

          <h1 className="mb-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#F5F1EA] md:text-6xl">
            <RevealWords text={"Let\u2019s Build Something"} />
            <RevealWords text="Together" wordClassName="text-shimmer" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
            className="mb-6 text-base leading-relaxed text-[#A39C90] md:text-lg"
          >
            Need a web app, backend, mobile app or AI agent, or hiring for your team? Tell me what
            you&apos;re building and I&apos;ll get back to you with a plan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#5FA8A0]/30 bg-[#5FA8A0]/10 px-4 py-1.5 text-sm text-[#F5F1EA]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5FA8A0] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5FA8A0]" />
            </span>
            {siteConfig.availability}
          </motion.div>
        </div>

        {/* ================= CHANNELS ================= */}
        <div className="mb-14 grid gap-4 md:grid-cols-3">
          {channels.map((c, i) => {
            const Icon = c.icon;
            const content = (
              <>
                {c.badge && (
                  <span
                    className="absolute right-4 top-4 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#12110F]"
                    style={{ backgroundColor: c.accent }}
                  >
                    {c.badge}
                  </span>
                )}
                <span
                  className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                  style={{
                    color: c.accent,
                    borderColor: `${c.accent}40`,
                    backgroundColor: `${c.accent}14`,
                  }}
                >
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <h3 className="relative mb-1 text-base font-semibold text-[#F5F1EA]">{c.title}</h3>
                <p className="relative mb-4 text-sm leading-relaxed text-[#A39C90]">{c.desc}</p>
                <span
                  className="relative mt-auto inline-flex items-center gap-1.5 truncate font-mono text-xs"
                  style={{ color: c.accent }}
                >
                  <span className="truncate">{c.cta}</span>
                  <ArrowUpRight
                    size={14}
                    className="flex-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span
                  className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: c.accent }}
                />
              </>
            );

            const cls =
              "spotlight-card group relative flex flex-col overflow-hidden rounded-xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-colors duration-300 hover:border-[rgba(232,115,74,0.35)]";

            return (
              <motion.div key={c.key} {...rise(i * 0.1)} whileHover={{ y: -6 }}>
                {c.external || c.href.startsWith("mailto:") ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onPointerMove={trackSpotlight}
                    className={`${cls} h-full`}
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={c.href} onPointerMove={trackSpotlight} className={`${cls} h-full`}>
                    {content}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ================= WHAT HAPPENS NEXT ================= */}
        <div className="mb-14">
          <motion.div {...rise()} className="mb-6">
            <span className="sh-label mb-2 text-xs font-mono uppercase tracking-wider text-[#5FA8A0]">
              What happens next
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-3xl">
              <RevealWords text="From message to kickoff" />
            </h2>
          </motion.div>

          <div className="relative">
            {/* drawing connector (desktop) */}
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
              className="absolute left-[16%] right-[16%] top-7 hidden h-px origin-left bg-gradient-to-r from-[#E8734A] via-[#F5B38F] to-[#5FA8A0] md:block"
            />
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.li
                    key={s.title}
                    {...rise(0.15 + i * 0.15)}
                    className="relative flex gap-4 md:flex-col md:items-center md:text-center"
                  >
                    <span className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-2xl border border-[#E8734A]/40 bg-[#17150F] text-[#E8734A] shadow-[0_0_30px_-8px_rgba(232,115,74,0.5)]">
                      <Icon size={22} strokeWidth={1.5} />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#E8734A] font-mono text-[10px] font-bold text-[#12110F]">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-[#F5F1EA]">{s.title}</h3>
                      <p className="text-sm leading-relaxed text-[#A39C90] md:mx-auto md:max-w-[17rem]">
                        {s.text}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* ================= FORM + SIDEBAR ================= */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* ---------- form ---------- */}
          <motion.div {...rise()} className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-6 md:p-8">
              <motion.div
                aria-hidden
                className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#E8734A] to-transparent"
                animate={{ x: ["-100%", "320%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              />

              <div className="mb-6">
                <h2 className="mb-1 flex items-center gap-2 text-xl font-semibold text-[#F5F1EA]">
                  <FileText size={18} className="text-[#E8734A]" strokeWidth={1.6} />
                  Tell me about your project
                </h2>
                <p className="mb-4 text-sm text-[#A39C90]">
                  The more I know, the better my first reply will be. If you can, mention:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["What you're building", "Your timeline", "Rough budget", "Links or references"].map(
                    (chip, i) => (
                      <motion.span
                        key={chip}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.3 + i * 0.08 }}
                        className="rounded-full border border-[rgba(245,241,234,0.1)] bg-[#252220] px-3 py-1 font-mono text-[11px] text-[#5FA8A0]"
                      >
                        {chip}
                      </motion.span>
                    )
                  )}
                </div>
              </div>

              {form}
            </div>
          </motion.div>

          {/* ---------- sidebar ---------- */}
          <div className="lg:col-span-2">
            <div className="space-y-4 lg:sticky lg:top-28">
              <motion.div
                {...rise(0.1)}
                onPointerMove={trackSpotlight}
                className="spotlight-card relative space-y-5 overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-6"
              >
                <h3 className="text-sm font-semibold text-[#F5F1EA]">How to reach me</h3>

                {/* live clock */}
                <div className="flex items-center justify-between rounded-xl border border-[#E8734A]/20 bg-[#E8734A]/[0.06] px-4 py-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#A39C90]">
                      My local time
                    </p>
                    <p className="font-mono text-xl text-[#F5F1EA]">
                      <LocalTime />
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#E8734A]">UTC+5</span>
                </div>

                <ul className="space-y-4">
                  {info.map((row, i) => {
                    const Icon = row.icon;
                    return (
                      <motion.li
                        key={row.label}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.1 }}
                        className="group flex items-start gap-3"
                      >
                        <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-[#E8734A]/10 text-[#E8734A] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E8734A]/20">
                          <Icon size={15} strokeWidth={1.5} />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#F5F1EA]">{row.label}</p>
                          <p className="text-xs leading-relaxed text-[#A39C90]">{row.value}</p>
                        </div>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="border-t border-[rgba(245,241,234,0.08)] pt-4">
                  <p className="mb-3 text-xs leading-relaxed text-[#A39C90]">
                    I typically respond within 24 hours. For urgent inquiries, WhatsApp is the
                    fastest way to reach me.
                  </p>
                  <div className="flex gap-2">
                    {socials.map((s) => {
                      const Icon = s.icon;
                      return (
                        <motion.a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          whileHover={{ y: -4, scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                          transition={{ type: "spring", stiffness: 380, damping: 18 }}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(245,241,234,0.1)] text-[#A39C90] transition-colors hover:border-[#E8734A]/50 hover:text-[#E8734A]"
                        >
                          <Icon size={15} />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* pricing nudge */}
              <motion.div {...rise(0.2)}>
                <Link
                  href="/services"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-colors hover:border-[#E8734A]/40"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5F1EA]">Want to see prices first?</p>
                    <p className="text-xs text-[#A39C90]">Services start from $150, websites from $400.</p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="flex-none text-[#A39C90] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E8734A]"
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}