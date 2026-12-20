"use client";

// components/home/home-faq.tsx
// Chat-style FAQ. Visitor taps a question -> it appears as their message, a typing indicator
// shows, then the answer streams in word by word. Add <HomeFaq /> after <FeaturedNotes />.
//
// Prices are read from @/content/services, so changing a price there updates every answer here.
// Edit FAQS below to change anything. Items marked CONFIRM are policy answers to double-check.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Magnetic from "@/components/motion/magnetic";
import RevealWords from "@/components/motion/reveal-words";
import { siteConfig } from "@/content/site-config";
import { serviceCategories, readyMade } from "@/content/services";

const EASE = [0.22, 1, 0.36, 1] as const;
const AVATAR = "/avatar.webp"; // your photo (already on your site)
const INITIALS = "AF"; // shown if the photo fails to load

type Faq = { q: string; a: string; link?: { label: string; href: string } };

const from = (id: string) => serviceCategories.find((s) => s.id === id)?.startingPrice ?? 0;
const PKG = readyMade.price;

const FAQS: Faq[] = [
  {
    q: "How much does a website cost?",
    a: `Custom business websites start from $${from("web")}, and every project gets a fixed quote after a short discovery call. If you want something ready-made, my website package is $${PKG} with the admin panel, domain and hosting included.`,
    link: { label: "See services & pricing", href: "/services" },
  },
  {
    q: `What's in the $${PKG} website package?`,
    a: "A full website customised to your brand, an admin panel at no extra cost, a free domain for 1 year, 1 year of hosting, and SEO handled in the code itself. Pick a template you like and I'll tailor it to you.",
    link: { label: "Browse the templates", href: "/templates" },
  },
  {
    q: "Ready-made or custom website: which one do I need?",
    a: "A ready-made website starts from a finished design, so it's faster and cheaper. A custom website is designed and built around your exact requirements from scratch. If you're not sure, tell me about your business and I'll recommend the simpler option that works.",
    link: { label: "Tell me about your project", href: "/contact" },
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. Every website package comes with an admin panel, so you can change content, images and listings yourself without a developer.",
  },
  {
    q: "What happens after the first year of domain and hosting?", // CONFIRM your renewal terms
    a: "The domain is yours. After year 1 you can renew it yourself at the registrar's price, or I can handle the renewal and hosting for you. I'll explain the exact costs before you buy.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Your logo and brand colours if you have them, the text and images for your pages, and a short call so I understand your business. If you don't have content yet, I'll help you structure it.",
  },
  {
    q: "How long does a project take?",
    a: "A business website usually takes 1 to 3 weeks, an automation workflow a few days, and a web or mobile app 3 to 8 weeks depending on scope. You get a timeline together with your quote.",
  },
  {
    q: "Do you build multilingual websites?",
    a: "Yes. Multi-language support is part of my web development work, including right-to-left languages like Arabic, so your site can speak to customers in their own language.",
  },
  {
    q: "Do you build AI chatbots and automations?",
    a: `Yes. AI automation (n8n, Zapier, CRM and email workflows) starts from $${from("automation")}, and AI agents and knowledge chatbots grounded in your own data start from $${from("ai-agents")}.`,
    link: { label: "See AI services", href: "/services#ai-agents" },
  },
  {
    q: "How do payments work?",
    a: "Usually 50% upfront and 50% on delivery, with larger projects split into milestones. I accept bank transfer, Payoneer, Wise, or platforms like Upwork.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Once the final payment is made, full ownership of the code, designs and accounts is transferred to you.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes free bug fixes for 30 days after launch. Ongoing maintenance is available hourly or as a monthly plan.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes, most of my work is remote. I've delivered projects for clients in the USA, UAE, France and Pakistan, and my hours overlap with Europe, the Middle East and US mornings.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Client details stay private, and confidential projects in my portfolio are shown without names, logos or links.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Yes. I regularly work inside existing codebases and with distributed teams, following your Git workflow and code review process.",
  },
];

type Msg = {
  id: number;
  role: "bot" | "user";
  text: string;
  link?: Faq["link"];
  stream?: boolean;
};

const WELCOME: Msg = {
  id: 0,
  role: "bot",
  text: "Hi, welcome! Tap any question below and I'll answer it right here.",
};

/** Reveals text word by word */
function Stream({
  text,
  on,
  onTick,
}: {
  text: string;
  on: boolean;
  onTick: () => void;
}) {
  const words = text.split(" ");
  const [n, setN] = useState(on ? 0 : words.length);

  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => {
      setN((v) => {
        if (v >= words.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, 32);
    return () => clearInterval(id);
  }, [on, words.length]);

  useEffect(() => {
    onTick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  return (
    <>
      {words.slice(0, n).join(" ")}
      {n < words.length && (
        <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-blink bg-[#E8734A]" />
      )}
    </>
  );
}

function Avatar({ size = 40, dot = false }: { size?: number; dot?: boolean }) {
  return (
    <span
      className="relative flex flex-none items-center justify-center rounded-full bg-gradient-to-br from-[#E8734A] to-[#B8512D] font-mono text-xs font-bold text-[#12110F] ring-2 ring-[#E8734A]/40"
      style={{ width: size, height: size }}
    >
      {INITIALS}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AVATAR}
        alt={siteConfig.name}
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full rounded-full object-cover"
      />
      {dot && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#17150F] bg-[#25D366]"
          style={{ animation: "ringPulse 1.8s ease-out infinite" }}
        />
      )}
    </span>
  );
}

export default function HomeFaq() {
  const reduce = useReducedMotion();
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [asked, setAsked] = useState<Set<number>>(new Set());
  const [typing, setTyping] = useState(false);
  const idRef = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const box = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const [showDown, setShowDown] = useState(false);

  const toBottom = useCallback((smooth = true) => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  }, []);

  const onScroll = () => {
    const el = box.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    atBottom.current = near;
    setShowDown(!near);
  };

  // a new message always jumps to the bottom; streaming ticks only follow if you haven't scrolled up
  useEffect(() => toBottom(), [msgs, typing, toBottom]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (i: number) => {
    if (typing) return;
    const f = FAQS[i];
    setAsked((s) => new Set(s).add(i));
    setMsgs((m) => [...m, { id: idRef.current++, role: "user", text: f.q }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [
        ...m,
        { id: idRef.current++, role: "bot", text: f.a, link: f.link, stream: true },
      ]);
    }, 900);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setAsked(new Set());
    setMsgs([WELCOME]);
  };

  const remaining = FAQS.map((f, i) => ({ f, i })).filter(({ i }) => !asked.has(i));
  const whatsapp = `https://wa.me/${siteConfig.whatsapp}`;

  return (
    <section id="faq" className="relative overflow-hidden py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ambient */}
      <div aria-hidden className="blob blob-1 -left-24 top-10 h-72 w-72 bg-[#E8734A]/10" />
      <div aria-hidden className="blob blob-2 -right-24 bottom-0 h-72 w-72 bg-[#5FA8A0]/10" />
      {[
        "left-[4%] top-[14%] text-5xl",
        "right-[6%] top-[8%] text-6xl",
        "left-[46%] bottom-[6%] text-4xl",
      ].map((pos, i) => (
        <motion.span
          key={pos}
          aria-hidden
          animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none absolute select-none font-semibold text-[#E8734A]/10 ${pos}`}
        >
          ?
        </motion.span>
      ))}

      <div className="section-container relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* ================= LEFT ================= */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(245,241,234,0.12)] bg-[#17150F] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#A39C90]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#E8734A]"
              style={{ animation: "ringPulse 1.8s ease-out infinite" }}
            />
            FAQs
          </motion.span>

          <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#F5F1EA] md:text-6xl">
            <RevealWords text="Frequently asked" />
            <span className="relative inline-block overflow-visible italic text-[#E8734A]">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
              >
                questions
              </motion.span>
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
                aria-hidden
              >
                <motion.path
                  d="M2 8 C 40 2, 80 12, 120 6 S 190 4, 198 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeInOut", delay: 0.7 }}
                />
              </svg>
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
            className="mt-6 max-w-md text-[#A39C90]"
          >
            Everything you need to know before we start working together. Can&apos;t find your
            answer? Ask me directly.
          </motion.p>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="relative mt-8 overflow-hidden rounded-2xl border border-[rgba(245,241,234,0.08)] bg-gradient-to-br from-[#201D18] to-[#12110F] p-6"
          >
            <motion.div
              aria-hidden
              className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#E8734A] to-transparent"
              animate={{ x: ["-100%", "320%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <h3 className="text-lg font-semibold text-[#F5F1EA]">Still have questions?</h3>
            <p className="mt-1 text-sm text-[#A39C90]">
              Message me on WhatsApp, or book a free call to talk about your project.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <Magnetic strength={0.15}>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-[#0B2A16] transition-transform hover:scale-[1.02]"
                >
                  <FaWhatsapp size={17} /> Chat on WhatsApp
                </a>
              </Magnetic>
              <Link
                href="/contact"
                className="group/b flex items-center justify-center gap-2 rounded-full bg-[#E8734A] px-5 py-3 text-sm font-medium text-[#12110F]"
              >
                Book a free call
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover/b:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT: chat ================= */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="overflow-hidden rounded-3xl border border-[rgba(245,241,234,0.1)] bg-[#17150F] shadow-[0_40px_100px_-50px_rgba(232,115,74,0.5)]"
        >
          {/* header */}
          <div className="flex items-center gap-3 border-b border-[rgba(245,241,234,0.08)] bg-gradient-to-r from-[#201D18] to-[#17150F] px-5 py-4">
            <Avatar size={44} dot />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#F5F1EA]">{siteConfig.name}</p>
              <p className="truncate text-xs text-[#A39C90]">
                Quick answers to the questions I hear most
              </p>
            </div>
            <motion.button
              type="button"
              onClick={reset}
              aria-label="Restart chat"
              whileHover={{ rotate: -180 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[rgba(245,241,234,0.12)] text-[#A39C90] transition-colors hover:border-[#E8734A]/60 hover:text-[#E8734A]"
            >
              <RotateCcw size={15} strokeWidth={1.5} />
            </motion.button>
          </div>

          {/* messages (scrollable) */}
          <div className="relative">
          <div
            ref={box}
            data-lenis-prevent
            onScroll={onScroll}
            className="h-[330px] space-y-4 overflow-y-auto overscroll-contain bg-[radial-gradient(circle_at_1px_1px,rgba(245,241,234,0.05)_1px,transparent_0)] [background-size:18px_18px] px-5 py-5 [scrollbar-color:rgba(232,115,74,0.45)_transparent] [scrollbar-width:thin] md:h-[360px] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#E8734A]/40 [&::-webkit-scrollbar-track]:bg-transparent"
          >
            <AnimatePresence initial={false}>
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  layout="position"
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={`flex items-end gap-2.5 ${m.role === "user" ? "justify-end" : ""}`}
                >
                  {m.role === "bot" && <Avatar size={30} />}
                  <div className={`flex max-w-[85%] flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "rounded-br-md bg-gradient-to-br from-[#E8734A] to-[#C95A33] font-medium text-[#12110F] shadow-[0_10px_30px_-12px_rgba(232,115,74,0.7)]"
                          : "rounded-bl-md border border-[rgba(245,241,234,0.08)] bg-[#201D18] text-[#F5F1EA]"
                      }`}
                    >
                      {m.role === "bot" ? (
                        <Stream
                          text={m.text}
                          on={!!m.stream && !reduce}
                          onTick={() => atBottom.current && toBottom(false)}
                        />
                      ) : (
                        m.text
                      )}
                    </div>
                    {m.link && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduce ? 0 : m.text.split(" ").length * 0.032 + 0.1,
                          duration: 0.4,
                        }}
                      >
                        <Link
                          href={m.link.href}
                          className="mt-2 inline-flex items-center gap-1 text-xs text-[#5FA8A0] hover:text-[#E8734A]"
                        >
                          {m.link.label} <ArrowUpRight size={12} />
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-end gap-2.5"
                >
                  <Avatar size={30} />
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[rgba(245,241,234,0.08)] bg-[#201D18] px-4 py-3.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-[#A39C90]"
                        animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <AnimatePresence>
            {showDown && (
              <motion.button
                type="button"
                onClick={() => toBottom()}
                aria-label="Scroll to latest message"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                className="absolute bottom-3 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#E8734A] text-[#12110F] shadow-lg"
              >
                <ArrowDown size={16} />
              </motion.button>
            )}
          </AnimatePresence>
          </div>

          {/* question chips */}
          <div className="border-t border-[rgba(245,241,234,0.08)] px-5 pb-5 pt-4">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#A39C90]">
                Ask another question
              </span>
              <div className="h-px flex-1 bg-[rgba(245,241,234,0.08)]">
                <motion.div
                  className="h-px origin-left bg-[#E8734A]"
                  animate={{ scaleX: asked.size / FAQS.length }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
              <span className="font-mono text-[11px] text-[#A39C90]">
                {asked.size}/{FAQS.length}
              </span>
            </div>

            <div
              data-lenis-prevent
              className="flex max-h-[132px] flex-wrap content-start gap-2 overflow-y-auto overscroll-contain pr-1.5 [scrollbar-color:rgba(232,115,74,0.45)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#E8734A]/40 [&::-webkit-scrollbar-track]:bg-transparent"
            >
              <AnimatePresence mode="popLayout">
                {remaining.map(({ f, i }, idx) => (
                  <motion.button
                    key={f.q}
                    type="button"
                    layout
                    disabled={typing}
                    onClick={() => ask(i)}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: typing ? 0.5 : 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.35, ease: EASE, delay: idx * 0.03 }}
                    whileHover={typing ? undefined : { y: -2 }}
                    whileTap={typing ? undefined : { scale: 0.96 }}
                    className="group/c inline-flex items-center gap-1.5 rounded-full border border-[rgba(245,241,234,0.12)] bg-[#201D18] px-3.5 py-1.5 text-left text-xs text-[#F5F1EA] transition-colors hover:border-[#E8734A]/60 hover:bg-[#E8734A]/10"
                  >
                    {f.q}
                    <ArrowUpRight
                      size={12}
                      className="flex-none text-[#E8734A] transition-transform duration-300 group-hover/c:translate-x-0.5 group-hover/c:-translate-y-0.5"
                    />
                  </motion.button>
                ))}

                {remaining.length === 0 && (
                  <motion.a
                    key="done"
                    layout
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-medium text-[#0B2A16]"
                  >
                    <FaWhatsapp size={14} /> That&apos;s everything. Still curious? Chat on WhatsApp
                  </motion.a>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}