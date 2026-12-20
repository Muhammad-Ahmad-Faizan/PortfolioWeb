import type { Metadata } from "next";
import AboutView from "@/components/sections/about-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software engineer from Faisalabad, Pakistan, building web apps, backend systems, mobile apps and AI products for clients worldwide.",
};

export default function AboutPage() {
  return <AboutView />;
}