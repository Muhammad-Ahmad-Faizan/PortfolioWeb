"use client";

// components/home/clients-strip.tsx  (v2: slanted side label + marquee)
// Your cards, borders, glow and marquee are kept. The heading is now an orange slanted
// label on the left (like the reference), and the logos run to its right.

import { motion } from "framer-motion";
import { Factory, Globe2 } from "lucide-react";
import Flag, { type CountryCode } from "@/components/ui/flag";

const clients: { code?: CountryCode; country: string; type: string }[] = [
  { code: "AE", country: "UAE", type: "Visa & Residency Consultancy" },
  { code: "FR", country: "France", type: "Online Tyre Retailer" },
  { country: "International", type: "Steel Fabrication Company" },
  { code: "US", country: "USA", type: "Shopify Store Owner" },
  { code: "PK", country: "Pakistan", type: "FastAPI Backend Maintenance" },
];

export default function ClientsStrip() {
  return (
    <section className="client-universe relative overflow-hidden border-y border-[#F5F1EA]/[0.08] bg-[#17150F] py-5 md:py-6">
      {/* Animated background atmosphere */}
      <div className="client-orb client-orb-one" />
      <div className="client-orb client-orb-two" />
      <div className="client-light-beam" />

      <div className="relative z-10 flex items-stretch">
        {/* ---------- slanted side label ---------- */}
        <motion.div
          className="client-badge-wrap relative z-20 flex-none"
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="client-badge">
            <span className="client-badge-shine" />
            <span className="relative flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 flex-none">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12110F] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#12110F]" />
              </span>
              <span className="flex flex-col text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-[#12110F] sm:text-[12px]">
                <span>Delivering across</span>
                <span className="text-[#12110F]">
                  4 countries
                  <span className="ml-1 inline-block h-[2px] w-6 translate-y-[-3px] bg-[#12110F]/60 align-middle" />
                </span>
              </span>
            </span>
          </div>
        </motion.div>

        {/* ---------- marquee ---------- */}
        <div className="marquee-mask relative -ml-5 min-w-0 flex-1 overflow-hidden py-1">
          <ul className="client-track flex w-max items-center pl-8">
            {[...clients, ...clients].map((c, i) => (
              <li
                key={`${c.type}-${i}`}
                aria-hidden={i >= clients.length}
                className="client-card group relative mx-2.5 flex items-center gap-3 whitespace-nowrap rounded-xl border border-transparent px-4 py-2.5 transition-all duration-500 hover:-translate-y-1 hover:scale-[1.025]"
              >
                <span className="client-border" />
                <span className="client-inner-glow" />

                <span className="client-icon relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                  {c.code ? (
                    <Flag code={c.code} />
                  ) : (
                    <Factory size={17} strokeWidth={1.6} className="text-[#E8734A]" />
                  )}
                </span>

                <span className="relative z-10 flex flex-col gap-0.5">
                  <span className="text-[12px] font-medium tracking-wide text-[#F5F1EA] transition-colors duration-300 group-hover:text-white">
                    {c.type}
                  </span>
                  <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#5FA8A0]">
                    <span className="h-1 w-1 rounded-full bg-[#5FA8A0] shadow-[0_0_7px_#5FA8A0]" />
                    {c.country}
                  </span>
                </span>

                <Globe2
                  size={13}
                  className="relative z-10 ml-1 text-[#E8734A]/40 transition-all duration-500 group-hover:rotate-45 group-hover:scale-125 group-hover:text-[#E8734A]"
                />

                <span className="client-underline" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .client-universe {
          isolation: isolate;
        }

        /* ---------- slanted label ---------- */
        .client-badge-wrap {
          filter: drop-shadow(0 0 18px rgba(232, 115, 74, 0.35));
        }
        .client-badge {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          height: 100%;
          padding: 0.85rem 2.4rem 0.85rem max(1rem, calc((100vw - 1200px) / 2 + 1.5rem));
          background: linear-gradient(110deg, #f08a63 0%, #e8734a 45%, #cf5a31 100%);
          clip-path: polygon(0 0, 100% 0, calc(100% - 26px) 100%, 0 100%);
        }
        .client-badge-shine {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            105deg,
            transparent 35%,
            rgba(255, 255, 255, 0.45) 50%,
            transparent 65%
          );
          transform: translateX(-120%);
          animation: badge-shine 4.5s ease-in-out infinite;
        }
        @media (max-width: 640px) {
          .client-badge {
            padding-right: 1.9rem;
          }
        }

        /* Background lighting */
        .client-orb {
          position: absolute;
          width: 260px;
          height: 160px;
          border-radius: 50%;
          filter: blur(90px);
          pointer-events: none;
          opacity: 0.14;
          animation: orb-float 9s ease-in-out infinite alternate;
        }
        .client-orb-one {
          background: #e8734a;
          top: -100px;
          left: 12%;
        }
        .client-orb-two {
          background: #5fa8a0;
          bottom: -110px;
          right: 12%;
          animation-delay: -4s;
        }
        .client-light-beam {
          position: absolute;
          top: 0;
          bottom: 0;
          left: -30%;
          width: 20%;
          pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(232, 115, 74, 0.035), transparent);
          transform: skewX(-20deg);
          animation: beam-move 12s ease-in-out infinite;
        }

        /* Marquee */
        .client-track {
          animation: client-scroll 34s linear infinite;
          will-change: transform;
        }
        .marquee-mask:hover .client-track {
          animation-play-state: paused;
        }

        /* Card surface */
        .client-card {
          background: linear-gradient(135deg, #211e17, #191710 70%);
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(245, 241, 234, 0.045);
        }

        /* Animated gradient outline */
        .client-border {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(
            110deg,
            rgba(245, 241, 234, 0.04),
            rgba(232, 115, 74, 0.32),
            rgba(95, 168, 160, 0.35),
            rgba(245, 241, 234, 0.04)
          );
          background-size: 250% 100%;
          animation: border-flow 6s linear infinite;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          transition: filter 0.4s ease;
        }
        .client-card:hover .client-border {
          filter: drop-shadow(0 0 5px rgba(232, 115, 74, 0.45));
          animation-duration: 2s;
        }

        /* Interior glow */
        .client-inner-glow {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(circle at 20% 50%, rgba(232, 115, 74, 0.12), transparent 65%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .client-card:hover .client-inner-glow {
          opacity: 1;
        }

        /* Icon */
        .client-icon {
          background: rgba(232, 115, 74, 0.09);
          border: 1px solid rgba(232, 115, 74, 0.13);
          transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .client-card:hover .client-icon {
          transform: rotate(-8deg) scale(1.12);
          background: rgba(232, 115, 74, 0.17);
          border-color: rgba(232, 115, 74, 0.4);
          box-shadow: 0 0 18px rgba(232, 115, 74, 0.16);
        }

        /* Bottom highlight */
        .client-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          height: 1px;
          width: 0;
          background: linear-gradient(90deg, transparent, #e8734a, #5fa8a0, transparent);
          transform: translateX(-50%);
          transition: width 0.5s ease;
        }
        .client-card:hover .client-underline {
          width: 85%;
        }

        /* Animations */
        @keyframes badge-shine {
          0%,
          55% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(120%);
          }
        }
        @keyframes client-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes border-flow {
          from {
            background-position: 100% 50%;
          }
          to {
            background-position: -150% 50%;
          }
        }
        @keyframes orb-float {
          from {
            transform: translate(0, 0) scale(1);
          }
          to {
            transform: translate(70px, 25px) scale(1.3);
          }
        }
        @keyframes beam-move {
          0%,
          100% {
            left: -30%;
            opacity: 0;
          }
          15%,
          75% {
            opacity: 1;
          }
          90% {
            left: 110%;
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-track,
          .client-orb,
          .client-light-beam,
          .client-border,
          .client-badge-shine {
            animation: none !important;
          }
          .client-card,
          .client-icon {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}