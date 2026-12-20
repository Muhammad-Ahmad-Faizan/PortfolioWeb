// src/components/seo/json-ld.tsx
// Structured data that tells Google who you are and what you offer.
// Add <JsonLd /> once inside <body> in app/layout.tsx.
import { siteConfig } from "@/content/site-config";

export default function JsonLd() {
  const url = siteConfig.url;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: siteConfig.name,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: siteConfig.name,
        url,
        image: `${url}/Profile.jpg`,
        jobTitle: "Software Engineer",
        description:
          "Software engineer from Faisalabad, Pakistan, building web apps, backend systems, mobile apps and AI products for clients worldwide.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Faisalabad",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: "National Textile University" },
        knowsAbout: [
          "Software engineering",
          "Next.js",
          "React",
          "Python",
          "FastAPI",
          "AI agents",
          "AI automation",
          "Flutter",
          "Web development",
        ],
        // Add your LinkedIn URL here too — these links help Google connect your profiles to this site.
        sameAs: ["https://github.com/Muhammad-Ahmad-Faizan", "https://x.com/ahmadfaizan_dev"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#service`,
        name: `${siteConfig.name} — Software Development`,
        url,
        image: `${url}/Profile.jpg`,
        founder: { "@id": `${url}/#person` },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Faisalabad",
          addressCountry: "PK",
        },
        serviceType: [
          "Website development",
          "Backend and API development",
          "Mobile app development",
          "AI automation",
          "AI agents and chatbots",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}