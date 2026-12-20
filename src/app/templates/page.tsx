// app/templates/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import TemplatesStage from "@/components/sections/TemplatesStage";
import { PACKAGE } from "@/lib/templates";

export const metadata: Metadata = {
  title: "Website Templates & Packages | Muhammad Ahmad Faizan",
  description:
    "Ready-made, fully customisable websites from $600 with admin panel, 1 year domain and hosting included, and SEO built into the code.",
};

export default function TemplatesPage() {
  return (
    <main>
      {/* ---------- intro ---------- */}
      <section className="relative overflow-hidden pb-10 pt-[calc(var(--nav-height)+3rem)]">
        <div aria-hidden className="hero-grid absolute inset-0" />
        <div aria-hidden className="blob blob-1 -left-24 top-10 h-72 w-72 bg-[#E8734A]/15" />
        <div aria-hidden className="blob blob-2 -right-24 top-24 h-72 w-72 bg-[#5FA8A0]/10" />
        <div className="section-container relative">
          <span className="sh-label font-mono text-xs uppercase tracking-widest text-[#E8734A]">
            Templates &amp; packages
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">
            Full websites, <span className="text-shimmer">built around your brand.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[var(--text-muted)]">
            Scroll to explore each website. Every package is <b className="text-[var(--text-primary)]">$600</b>{" "}
            and includes an admin panel, your domain and hosting for 1 year, and SEO done in the
            code.
          </p>
        </div>
      </section>

      {/* ---------- scroll-driven horizontal showcase ---------- */}
      <TemplatesStage />

      {/* ---------- what every package includes ---------- */}
      <section className="py-24">
        <div className="section-container">
          <span className="sh-label font-mono text-xs uppercase tracking-widest text-[#E8734A]">
            Every package includes
          </span>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-5xl">
            One price. Everything you need to go live.
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGE.includes.map((item, i) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div className="font-mono text-xs text-[#5FA8A0]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-[#E8734A]/30 bg-[var(--bg-surface)] p-8 text-center md:p-14">
            <h2 className="text-2xl md:text-4xl">Want one of these for your business?</h2>
            <p className="mx-auto mt-3 max-w-xl text-[var(--text-muted)]">
              Tell me which website you like and what your brand looks like. I&apos;ll customise
              it and get you live.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-block rounded-lg bg-[#E8734A] px-7 py-3 text-sm font-medium text-[#0D0C0A]"
            >
              Start your project
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}