// app/contact/page.tsx
// Stays a server component so the SEO metadata keeps working.
// All the animation lives in <ContactView /> (client component).

import { Suspense } from "react";
import type { Metadata } from "next";
import ContactForm from "@/components/sections/contact-form";
import ContactView from "@/components/sections/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or discuss a role with Muhammad Ahmad Faizan, software engineer based in Pakistan and available remotely worldwide.",
};

export default function ContactPage() {
  return (
    <ContactView
      form={
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      }
    />
  );
}