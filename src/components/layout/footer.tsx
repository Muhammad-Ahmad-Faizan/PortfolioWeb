// import Link from "next/link";
// import { Mail, Sparkles } from "lucide-react";
// import { siteConfig } from "@/content/site-config";
// import { navLinks } from "@/content/nav-links";
// import { FaWhatsapp } from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
// import { FileText as Download } from "lucide-react";

// export default function Footer() {
//   const ctaHeading = "Let\u2019s Build Something Together";
//   const ctaText = "Let\u2019s Build";

//   return (
//     <footer className="border-t border-[rgba(245,241,234,0.08)] bg-[#17150F] pt-6">
//       <div className="section-container py-10 md:py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
//           {/* Brand */}
//           <div className="space-y-4">
//             <Link
//               href="/"
//               className="inline-flex items-center gap-2 text-[#F5F1EA]"
//             >
//               <span className="font-mono text-sm font-bold tracking-tight">
//                 {siteConfig.name}
//               </span>
//             </Link>
//             <p className="text-sm text-[#A39C90] max-w-xs leading-relaxed">
//               {siteConfig.description}
//             </p>
//             <p className="text-xs font-mono text-[#A39C90]">
//               <span className="text-[#5FA8A0]">Currently building:</span> {siteConfig.currentlyBuilding}
//             </p>
//             <div className="flex items-center gap-4">
//               <a
//                 href={siteConfig.github}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#A39C90] hover:text-[#F5F1EA] transition-colors"
//                 aria-label="GitHub"
//               >
//                 <svg
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
//                   <path d="M9 18c-4.51 2-5-2-7-2" />
//                 </svg>
//               </a>
//               <a
//                 href={siteConfig.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#A39C90] hover:text-[#F5F1EA] transition-colors"
//                 aria-label="LinkedIn"
//               >
//                 <svg
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
//                   <rect width="4" height="12" x="2" y="9" />
//                   <circle cx="4" cy="4" r="2" />
//                 </svg>
//               </a>
//               <a
//                 href={siteConfig.x}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#A39C90] hover:text-[#F5F1EA] transition-colors"
//                 aria-label="X (Twitter)"
//               >
//                 <FaXTwitter size={16} />
//               </a>
//               <a
//                 href={`mailto:${siteConfig.email}`}
//                 className="text-[#A39C90] hover:text-[#F5F1EA] transition-colors"
//                 aria-label="Email"
//               >
//                 <Mail size={18} strokeWidth={1.5} />
//               </a>
//               <a
//                 href={`https://wa.me/${siteConfig.whatsapp}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-[#A39C90] hover:text-[#F5F1EA] transition-colors"
//                 aria-label="WhatsApp"
//               >
//                 <FaWhatsapp size={16} />
//               </a>
//               <a
//                 href={siteConfig.cvPath}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Resume (PDF)"
//                 className="text-[#A39C90] hover:text-[#E8734A] transition-colors duration-200"
//               >
//                 <Download size={20} strokeWidth={1.5} />
//               </a>
//             </div>
//           </div>

//           {/* Navigation */}
//           <div className="space-y-4">
//             <h3 className="text-sm font-semibold text-[#F5F1EA]">Navigation</h3>
//             <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
//               {[...navLinks, { href: "/contact", label: "Contact", icon: "" }].map((link) => (
//                 <li key={link.href}>
//                   <Link
//                     href={link.href}
//                     className="text-sm text-[#A39C90] hover:text-[#E8734A] transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* CTA */}
//           <div className="space-y-4">
//             <h3 className="text-sm font-semibold text-[#F5F1EA]">
//               {ctaHeading}
//             </h3>
//             <p className="text-sm text-[#A39C90] leading-relaxed">
//               Web app, backend, mobile app or AI agent &mdash; tell me what you&apos;re building.
//             </p>
//             <Link
//               href="/contact"
//               className="inline-flex items-center gap-2 bg-[#E8734A] hover:bg-[#E8734A]/90 text-[#12110F] px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
//             >
//               <Sparkles size={14} strokeWidth={1.5} />
//               <span>{ctaText}</span>
//             </Link>
//           </div>
//         </div>

//         <div className="mt-8 pt-2 pb-2 border-t border-[rgba(245,241,234,0.08)] flex flex-col md:flex-row items-center justify-between gap-2">
//           <p className="text-xs text-[#A39C90]">
//             &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
//           </p>
//           <p className="text-xs text-[#A39C90]">{siteConfig.locationLine} &middot; UTC+5</p>
//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";

// components/layout/footer.tsx  (v2: framer-motion)
// Now a client component (needed for animation). Everything else works as before:
// links still come from siteConfig + navLinks, so "Templates" shows up on its own.

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { FileText as Download } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { siteConfig } from "@/content/site-config";
import { navLinks } from "@/content/nav-links";
import Magnetic from "@/components/motion/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

const col = (i: number) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE, delay: i * 0.12 },
});

const iconClass =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(245,241,234,0.08)] text-[#A39C90] transition-colors duration-200 hover:border-[#E8734A]/50 hover:text-[#E8734A]";

function Social({
  href,
  label,
  children,
  external = true,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -4, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
      className={iconClass}
    >
      {children}
    </motion.a>
  );
}

export default function Footer() {
  const ctaHeading = "Let\u2019s Build Something Together";
  const ctaText = "Let\u2019s Build";
  const links = [...navLinks, { href: "/contact", label: "Contact", icon: "" }];

  return (
    <footer className="relative overflow-hidden border-t border-[rgba(245,241,234,0.08)] bg-[#17150F] pt-6">
      {/* animated light sweeping along the top border */}
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#E8734A] to-transparent"
        animate={{ x: ["-100%", "320%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      <div aria-hidden className="blob blob-1 -left-24 top-10 h-72 w-72 bg-[#E8734A]/10" />
      <div aria-hidden className="blob blob-2 -right-24 bottom-0 h-72 w-72 bg-[#5FA8A0]/10" />

      {/* giant outlined watermark */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-6 select-none text-center text-[17vw] font-semibold leading-none tracking-tighter text-transparent"
        style={{ WebkitTextStroke: "1px rgba(245,241,234,0.05)" }}
      >
        {ctaText}
      </motion.div>

      <div className="section-container relative py-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {/* ---------- Brand ---------- */}
          <motion.div {...col(0)} className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 text-[#F5F1EA] transition-colors hover:text-[#E8734A]">
              <span className="font-mono text-sm font-bold tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#A39C90]">{siteConfig.description}</p>
            

            <div className="flex flex-wrap items-center gap-2.5">
              <Social href={siteConfig.github} label="GitHub">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </Social>
              <Social href={siteConfig.linkedin} label="LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </Social>
              <Social href={siteConfig.x} label="X (Twitter)">
                <FaXTwitter size={15} />
              </Social>
              <Social href={`mailto:${siteConfig.email}`} label="Email" external={false}>
                <Mail size={17} strokeWidth={1.5} />
              </Social>
              <Social href={`https://wa.me/${siteConfig.whatsapp}`} label="WhatsApp">
                <FaWhatsapp size={16} />
              </Social>
              <Social href={siteConfig.cvPath} label="Resume (PDF)">
                <Download size={18} strokeWidth={1.5} />
              </Social>
            </div>
          </motion.div>

          {/* ---------- Navigation ---------- */}
          <motion.div {...col(1)} className="space-y-4">
            <h3 className="text-sm font-semibold text-[#F5F1EA]">Navigation</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.25 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="group/link inline-flex items-center gap-1.5 text-sm text-[#A39C90] transition-colors hover:text-[#E8734A]"
                  >
                    <ArrowRight
                      size={12}
                      className="-ml-4 opacity-0 transition-all duration-300 group-hover/link:ml-0 group-hover/link:opacity-100"
                    />
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#E8734A] transition-transform duration-300 group-hover/link:scale-x-100" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* ---------- CTA ---------- */}
          <motion.div {...col(2)} className="space-y-4">
            <h3 className="text-sm font-semibold text-[#F5F1EA]">{ctaHeading}</h3>
            <p className="text-sm leading-relaxed text-[#A39C90]">
              Web app, backend, mobile app or AI agent &mdash; tell me what you&apos;re building.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.3}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8734A] px-5 py-2.5 text-sm font-medium text-[#12110F] transition-all duration-200 hover:bg-[#E8734A]/90"
                >
                  <Sparkles size={14} strokeWidth={1.5} />
                  <span>{ctaText}</span>
                </Link>
              </Magnetic>

              <Link
                href="/templates"
                className="group/t inline-flex items-center gap-1.5 text-sm text-[#A39C90] transition-colors hover:text-[#F5F1EA]"
              >
                Ready-made websites from $600
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover/t:-translate-y-0.5 group-hover/t:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ---------- bottom bar ---------- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[rgba(245,241,234,0.08)] pb-2 pt-4 md:flex-row"
        >
          <p className="text-xs text-[#A39C90]">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xs text-[#A39C90]">{siteConfig.locationLine} &middot; UTC+5</p>
            <motion.button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(245,241,234,0.08)] text-[#A39C90] transition-colors hover:border-[#E8734A]/50 hover:text-[#E8734A]"
            >
              <ArrowUp size={15} strokeWidth={1.5} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}