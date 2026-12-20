"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  User,
  Sparkles,
  FileText,
  MapPin,
  Award,
  ArrowRight,
  Target,
  ShieldCheck,
  Bot,
  BookOpen,
  GraduationCap,
  Code2,
  Rocket,
  Globe,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/content/site-config";
import RevealWords from "../motion/reveal-words";
import Magnetic from "../motion/magnetic";
const EASE = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.1, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{n}</span>;
}

function SectionHead({ label, title, shimmer }: { label: string; title: string; shimmer?: string }) {
  return (
    <div className="mb-8 md:mb-10">
      <motion.span
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="sh-label mb-3 font-mono text-xs uppercase tracking-wider text-[#5FA8A0]"
      >
        {label}
      </motion.span>
      <h2 className="text-2xl font-semibold tracking-tight text-[#F5F1EA] md:text-4xl">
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

const orbit = [
  { text: "Next.js", angle: -60 },
  { text: "AI agents", angle: 20 },
  { text: "FastAPI", angle: 110 },
  { text: "Flutter", angle: 200 },
];

function PhotoFrame() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative mx-auto w-full max-w-[340px] [perspective:1000px] md:max-w-[360px]"
    >
      {/* glow disc */}
      <div aria-hidden className="absolute left-1/2 top-[52%] -z-10 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8734A]/15 blur-3xl" />

      {/* orbit ring + orbiting tech chips (large screens) */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[rgba(245,241,234,0.14)] lg:block"
      >
        {orbit.map((o) => (
          <div
            key={o.text}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ transform: `rotate(${o.angle}deg) translateY(-235px)` }}
          >
            <motion.span
              initial={{ rotate: -o.angle }}
              animate={{ rotate: -o.angle - 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute -left-10 -top-4 block"
            >
              <span
                className="block whitespace-nowrap rounded-full border border-[rgba(245,241,234,0.12)] bg-[#17150F]/90 px-3 py-1.5 font-mono text-xs text-[#F5F1EA] shadow-[0_10px_30px_-12px_rgba(232,115,74,0.5)] backdrop-blur"
              >
                {o.text}
              </span>
            </motion.span>
          </div>
        ))}
      </motion.div>

      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        {/* offset outline arch */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border border-[#E8734A]/45"
        />
        {/* photo arch */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-[rgba(245,241,234,0.12)] bg-[#17150F] shadow-[0_30px_80px_-30px_rgba(232,115,74,0.45)]">
          <Image
            src="/Profile.jpg"
            alt={`${siteConfig.name}, software engineer`}
            fill
            priority
            sizes="(max-width: 768px) 340px, 360px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/60 via-transparent to-transparent" />
        </div>

        {/* glass name card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
          style={{ transform: "translateZ(40px)" }}
          className="absolute -bottom-5 -left-4 right-6 rounded-2xl border border-[rgba(245,241,234,0.14)] bg-[#17150F]/75 p-4 backdrop-blur-xl sm:-left-8"
        >
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#5FA8A0]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </div>
          <div className="mt-1 text-base font-semibold text-[#F5F1EA]">{siteConfig.name}</div>
          <div className="text-xs text-[#A39C90]">Software Engineer · Faisalabad, PK</div>
        </motion.div>

        {/* UTC badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: "spring", stiffness: 260, damping: 16 }}
          style={{ transform: "translateZ(30px)" }}
          className="absolute -right-3 top-[18%] rounded-full bg-[#E8734A] px-3 py-1.5 font-mono text-xs font-semibold text-[#12110F] shadow-lg sm:-right-6"
        >
          UTC+5
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

const philosophy = [
  {
    icon: Target,
    title: "Understand the problem before choosing the technology.",
    text: "The best solutions begin with understanding business needs rather than selecting frameworks first.",
  },
  {
    icon: ShieldCheck,
    title: "Build software that is reliable and maintainable.",
    text: "Clean architecture, readable code, and scalable systems create long-term value for both clients and users.",
  },
  {
    icon: Bot,
    title: "Use AI where it creates meaningful impact.",
    text: "Artificial Intelligence should solve real business problems, not be added simply because it's popular.",
  },
  {
    icon: BookOpen,
    title: "Never stop learning.",
    text: "Technology evolves rapidly, so I continuously improve through projects, client work, research, and hands-on experimentation.",
  },
];

const journey = [
  {
    icon: GraduationCap,
    tag: "Education",
    title: "National Textile University, Faisalabad",
    body: (
      <>
        My journey began at{" "}
        <strong className="text-[#F5F1EA]">National Textile University, Faisalabad</strong>, where I completed my
        Bachelor&apos;s degree in Software Engineering. The program provided a strong foundation in software
        engineering principles, algorithms, data structures, databases, software architecture, operating systems,
        computer networks, software testing, and modern application development, preparing me to build scalable,
        real-world software systems.
      </>
    ),
  },
  {
    icon: Globe,
    tag: "Client work",
    title: "Local & international clients",
    body: (
      <>
        Alongside my education, I started working with{" "}
        <strong className="text-[#F5F1EA]">local and international clients</strong>, developing AI-powered
        applications, backend systems, intelligent automation, workflow solutions, and business software. These
        projects allowed me to apply engineering principles to real-world business challenges while improving my
        technical and communication skills.
      </>
    ),
  },
  {
    icon: Code2,
    tag: "Internship",
    title: "Python Developer · SoftBeck Limited",
    body: (
      <>
        I also completed an{" "}
        <strong className="text-[#F5F1EA]">Python Developer Internship at SoftBeck Limited</strong>, where I
        contributed to AI integrations, automation tools, backend development, and production-focused software while
        collaborating in a professional development environment.
      </>
    ),
  },
  {
    icon: Rocket,
    tag: "Today",
    title: "Building full products end to end",
    body: (
      <>
        Today I build full products end to end &mdash; most recently a multilingual Next.js platform with an admin CMS
        for a UAE consultancy, a root-cause investigation agent, and Revenue OS, a multi-tenant B2B sales platform
        &mdash; while continuing to grow as a software engineer.
      </>
    ),
  },
];

export default function AboutView() {
  const tlRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: tlRef, offset: ["start 75%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* ───────── Hero ───────── */}
      <section className="relative">
        <div className="blob blob-1 opacity-40" aria-hidden />
        <div className="section-container relative">
<div className="grid items-center gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16 md:[&>*:first-child]:order-2">            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5FA8A0]"
              >
                <User size={14} strokeWidth={1.5} />
                <span>About</span>
              </motion.div>

              <h1 className="mb-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#F5F1EA] md:text-6xl">
                <RevealWords text="About" />{" "}
                <span className="text-shimmer">
                  <RevealWords text={siteConfig.name} delay={0.15} />
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6 flex items-center gap-2 text-sm text-[#A39C90]"
              >
                <MapPin size={14} strokeWidth={1.5} className="text-[#E8734A]" />
                <span>{siteConfig.locationLine} &middot; UTC+5</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mb-8 max-w-xl text-base leading-relaxed text-[#A39C90] md:text-lg"
              >
                I&apos;m a software engineer who builds complete products: web applications, backend APIs, mobile apps
                and AI-powered systems, from the first architecture sketch to production deployment.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="flex flex-wrap gap-3"
              >
                <Magnetic strength={0.25}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F]"
                  >
                    <MessageCircle size={14} strokeWidth={1.5} /> Discuss Your Project
                  </Link>
                </Magnetic>
                <Link
                  href={siteConfig.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[rgba(245,241,234,0.15)] px-5 py-2.5 text-sm font-medium text-[#F5F1EA] transition-all duration-200 hover:border-[#E8734A] hover:text-[#E8734A]"
                >
                  <FileText size={16} strokeWidth={1.5} /> View Resume
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                transition={{ delayChildren: 0.8 }}
                className="mt-10 grid max-w-xl grid-cols-3 gap-3"
              >
                {[
                  { v: <Count value={4} />, l: "Countries delivered to" },
                  { v: <Count value={4} />, l: "Product areas" },
                  { v: "Remote", l: "Worldwide teams" },
                ].map((s) => (
                  <motion.div
                    key={s.l}
                    variants={rise}
                    className="rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-3.5"
                  >
                    <div className="font-mono text-2xl font-bold text-[#F5F1EA] md:text-3xl">{s.v}</div>
                    <div className="mt-0.5 text-[11px] leading-tight text-[#A39C90]">{s.l}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <PhotoFrame />
          </div>
        </div>
      </section>

      {/* ───────── Bio ───────── */}
      <section className="section-container mt-20 md:mt-28">
        <SectionHead label="Story" title="How I" shimmer="work" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 md:grid-cols-2"
        >
          {[
            <>
              I work across AI engineering, automation, web development and backend systems, from RAG assistants, AI
              agents and automated workflows to web apps, APIs and mobile apps. Whatever the project, I focus on clean
              code, tested systems and using AI where it solves a real problem, not because it&apos;s trendy.
            </>,
            <>
              I hold a Bachelor&apos;s degree in Software Engineering from National Textile University, Faisalabad.
              Alongside my studies, I delivered projects for clients in the USA, UAE, France and Pakistan, including a
              multilingual website for a UAE visa consultancy, Shopify marketing automation for a US store and backend
              work for an international e-commerce platform.
            </>,
          ].map((p, i) => (
            <motion.p
              key={i}
              variants={rise}
              className="rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-6 leading-relaxed text-[#A39C90]"
            >
              {p}
            </motion.p>
          ))}
          <motion.p
            variants={rise}
            className="rounded-2xl border border-[#E8734A]/25 bg-gradient-to-r from-[#E8734A]/10 to-transparent p-6 leading-relaxed text-[#F5F1EA]/90 md:col-span-2"
          >
            I work remotely with teams and founders worldwide, and I&apos;m open to freelance projects, contracts and
            full-time roles.
          </motion.p>
        </motion.div>
      </section>

      {/* ───────── Philosophy ───────── */}
      <section className="section-container mt-20 md:mt-28">
        <SectionHead label="Principles" title="Engineering" shimmer="philosophy" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {philosophy.map((p, i) => (
            <motion.div
              key={p.title}
              variants={rise}
              onPointerMove={spot}
              className="group relative overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(232,115,74,0.4)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(232,115,74,0.11), transparent 60%)",
                }}
              />
              <span
                className="absolute right-4 top-2 select-none font-mono text-6xl font-bold leading-none"
                style={{ WebkitTextStroke: "1px rgba(245,241,234,0.08)", color: "transparent" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(232,115,74,0.1)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                <p.icon size={21} strokeWidth={1.5} className="text-[#E8734A]" />
              </div>
              <h3 className="relative mb-2 text-base font-semibold leading-snug text-[#F5F1EA]">{p.title}</h3>
              <p className="relative text-sm leading-relaxed text-[#A39C90]">{p.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ───────── Career journey ───────── */}
      <section className="section-container mt-20 md:mt-28">
        <SectionHead label="Journey" title="Career" shimmer="journey" />
        <ol ref={tlRef} className="relative ml-4 max-w-3xl space-y-10 md:ml-6">
          <span aria-hidden className="absolute bottom-1 left-0 top-1 w-px bg-[rgba(245,241,234,0.1)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute bottom-1 left-0 top-1 w-px bg-gradient-to-b from-[#E8734A] to-[#5FA8A0]"
          />
          {journey.map((s) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative pl-10"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                className="absolute -left-[17px] top-0 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E8734A]/60 bg-[#17150F]"
              >
                <s.icon size={16} className="text-[#E8734A]" strokeWidth={1.6} />
              </motion.span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#5FA8A0]">{s.tag}</span>
              <h3 className="mb-2 mt-0.5 text-lg font-semibold text-[#F5F1EA]">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[#A39C90] md:text-base">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ───────── Certifications teaser + CTA ───────── */}
      <section className="section-container mt-20 md:mt-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link
            href="/certifications"
            className="group mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[rgba(245,241,234,0.08)] bg-[#17150F] p-5 transition-colors hover:border-[#E8734A]/40"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(232,115,74,0.1)]">
                <Award size={20} strokeWidth={1.5} className="text-[#E8734A]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#F5F1EA]">Certifications &amp; Achievements</p>
                <p className="text-xs text-[#A39C90]">Courses, badges and hackathons</p>
              </div>
            </div>
            <ArrowRight
              size={18}
              className="text-[#A39C90] transition-all group-hover:translate-x-1 group-hover:text-[#E8734A]"
            />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="rounded-2xl border border-[rgba(245,241,234,0.08)] bg-gradient-to-r from-[#E8734A]/10 to-transparent p-6 md:p-10"
        >
          <h2 className="mb-2 text-xl font-semibold text-[#F5F1EA] md:text-2xl">Let&apos;s Build Something Together</h2>
          <p className="mb-6 max-w-lg text-sm text-[#A39C90] md:text-base">
            Have a project in mind? Let&apos;s discuss how we can architect and build it.
          </p>
          <Magnetic strength={0.25}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F]"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              <span>Discuss Your Project</span>
            </Link>
          </Magnetic>
        </motion.div>
      </section>
    </div>
  );
}