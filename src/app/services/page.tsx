import type { Metadata } from "next";
import { faqs } from "@/content/services";
import ServicesView from "@/components/sections/services-view";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Websites, backend APIs, desktop and mobile apps, AI automation and AI agents — starting prices in USD. Ready-made websites from $600. Based in Pakistan, available remotely worldwide.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesView />

      {/* FAQ structured data for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}