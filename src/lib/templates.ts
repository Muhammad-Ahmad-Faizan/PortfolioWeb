// lib/templates.ts
// Single source of truth for the home section AND the /templates page.
// To add a website: push one more object into TEMPLATES. Both places update.

export type Template = {
  slug: string;
  name: string;
  category: string;
  image: string; // screenshot in /public/templates/
  tagline: string;
  description: string;
  price: number; // USD
  features: string[]; // template-specific features
  tags: string[]; // tech / stack pills
  demoUrl?: string;
};

export const PACKAGE = {
  // short list shown on the back of the flip cards
  highlights: [
    "Full website, built for your brand",
    "Admin panel included, free",
    "1 year domain free",
    "1 year hosting included",
    "SEO built into the code",
  ],
  // detailed list shown on /templates
  includes: [
    {
      title: "Full custom website",
      text: "Every page, section and animation you see in the demo, rebuilt around your brand.",
    },
    {
      title: "Admin panel, free",
      text: "Update content, images, listings and enquiries yourself. No developer needed.",
    },
    {
      title: "1 year domain, free",
      text: "Your own brand domain (.com / .net / .ae etc.), registered and connected.",
    },
    {
      title: "1 year hosting included",
      text: "Fast, secure hosting with SSL. Deployed and live on day one.",
    },
    {
      title: "SEO done in the code",
      text: "Meta tags, schema, sitemap, clean URLs and Core Web Vitals handled at code level.",
    },
    {
      title: "Customised to your brand",
      text: "Your logo, colours, fonts, copy and sections. Not a copy-paste template.",
    },
  ],
};

export const TEMPLATES: Template[] = [
  {
    slug: "aurelia-estates",
    name: "Aurelia Estates",
    category: "Luxury Real Estate",
    image: "/templates/aurelia-estates.jpg",
    tagline: "A premium property website for agencies and developers.",
    description:
      "Property listings with filters, detail pages, enquiry forms and a polished luxury feel. Built to turn visitors into viewings.",
    price: 600,
    features: [
      "Listings with search & filters",
      "Property detail pages + gallery",
      "Enquiry / WhatsApp lead capture",
      "Multi-currency pricing",
    ],
    tags: ["Next.js", "Tailwind", "Admin Panel", "SEO"],
    demoUrl: "#",
  },
  {
    slug: "beauty-salon",
    name: "Glow Beauty Salon",
    category: "Beauty & Wellness",
    image: "/templates/beauty-salon.jpg",
    tagline: "Soft, elegant site for salons, spas and clinics.",
    description:
      "Services, price lists, before/after gallery and online booking requests, designed to feel as good as the salon itself.",
    price: 600,
    features: [
      "Services & price menu",
      "Booking request form",
      "Gallery & team pages",
      "Multi-currency rates",
    ],
    tags: ["Next.js", "Tailwind", "Admin Panel", "SEO"],
    demoUrl: "#",
  },
  {
    slug: "medical-clinic",
    name: "CareFirst Clinic",
    category: "Medical & Healthcare",
    image: "/templates/medical-clinic.jpg",
    tagline: "Trustworthy, clean website for clinics and doctors.",
    description:
      "Doctors, departments, appointment requests and patient information, structured for trust and local search.",
    price: 600,
    features: [
      "Doctor & department pages",
      "Appointment requests",
      "Local SEO + schema",
      "Multi-language ready",
    ],
    tags: ["Next.js", "Tailwind", "Admin Panel", "SEO"],
    demoUrl: "#",
  },
 {
  slug: "restaurant",
  name: "Ember Kitchen",
  category: "Restaurant & Cafe",
  image: "/templates/restaurant.jpg",
  tagline: "A mouth-watering website for restaurants, cafes and takeaways.",
  description:
    "A full menu with photos, table reservations and WhatsApp ordering, designed to turn hungry visitors into bookings and orders.",
  price: 600,
  features: [
    "Menu with categories & photos",
    "Table reservation form",
    "WhatsApp / online ordering",
    "Opening hours + Google Maps",
    "Gallery & customer reviews",
    "Multi-language ready",
  ],
  tags: ["Next.js", "Tailwind", "Admin Panel", "SEO"],
  demoUrl: "#",
},
];