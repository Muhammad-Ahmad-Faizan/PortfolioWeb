// Edit prices and scope here. The home section AND the /services page read from this file.

export interface ServiceCategory {
  id: string;
  title: string;
  icon: "Globe" | "Server" | "Monitor" | "Smartphone" | "Workflow" | "Bot" | "Clock";
  startingPrice: number; // USD
  priceSuffix?: string; // e.g. "/hr"
  short: string; // one-liner for the home cards
  summary: string;
  timeline: string; // typical delivery time
  popular?: boolean; // shows a "Most requested" badge
  includes: string[];
  stack: string[];
}

// The ready-made website package (sold from /templates). Keep in sync with lib/templates.ts.
export const readyMade = {
  price: 600,
  title: "Ready-made website",
  tagline: "Pick a design, make it yours, go live in days.",
  points: [
    "Admin panel included",
    "1-year domain free",
    "1-year hosting included",
    "SEO built into the code",
  ],
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "web",
    title: "Custom Websites",
    icon: "Globe",
    startingPrice: 400,
    popular: true,
    short: "Business sites, landing pages and web apps, fast and SEO-ready.",
    summary: "Business websites, landing pages and full web applications, fast, responsive and SEO-ready.",
    timeline: "1 to 3 weeks",
    includes: [
      "Responsive Next.js / React build",
      "CMS or admin panel when needed",
      "Multi-language support",
      "Deployment & domain setup",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "Server",
    startingPrice: 400,
    short: "Secure, documented APIs and databases your apps can rely on.",
    summary: "Secure, documented APIs and databases that your web or mobile apps can rely on.",
    timeline: "1 to 3 weeks",
    includes: [
      "REST API with auth (JWT / sessions)",
      "PostgreSQL schema & migrations",
      "Swagger / OpenAPI docs",
      "Automated tests",
    ],
    stack: ["FastAPI", "Django", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "desktop",
    title: "Desktop Applications",
    icon: "Monitor",
    startingPrice: 500,
    short: "Internal tools and desktop apps for Windows and beyond.",
    summary: "Internal tools and desktop apps for Windows and cross-platform use.",
    timeline: "2 to 4 weeks",
    includes: [
      "Windows / cross-platform app",
      "Local or cloud database",
      "Reports & data export",
      "Installer & handover",
    ],
    stack: ["Python", "Electron", "SQLite"],
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    icon: "Smartphone",
    startingPrice: 900,
    short: "Android + iOS from one Flutter codebase, connected to your backend.",
    summary: "Android and iOS apps from a single Flutter codebase, connected to your backend.",
    timeline: "4 to 8 weeks",
    includes: [
      "Flutter app (Android + iOS)",
      "Auth, push notifications",
      "Backend / Firebase integration",
      "Store-ready build",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Supabase"],
  },
  {
    id: "automation",
    title: "AI Automation",
    icon: "Workflow",
    startingPrice: 200,
    short: "Leads, emails, CRM updates and reports that run on their own.",
    summary: "Workflows that remove repetitive work. Leads, emails, CRM updates and reports run on their own.",
    timeline: "2 to 5 days",
    includes: [
      "n8n / Zapier workflow",
      "CRM & email integration",
      "AI-powered steps (classify, write, extract)",
      "Error alerts & documentation",
    ],
    stack: ["n8n", "Zapier", "OpenAI", "Webhooks"],
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    icon: "Bot",
    startingPrice: 700,
    short: "Chatbots, knowledge assistants and voice agents on your own data.",
    summary: "Chatbots, knowledge assistants and voice agents grounded in your own data.",
    timeline: "2 to 4 weeks",
    includes: [
      "RAG over your documents",
      "Tool use (bookings, CRM, APIs)",
      "Guardrails & human hand-off",
      "Voice agent option",
    ],
    stack: ["LangGraph", "LangChain", "Qdrant", "Vapi", "FastAPI"],
  },
  {
    id: "hourly",
    title: "Custom / Hourly",
    icon: "Clock",
    startingPrice: 25,
    priceSuffix: "/hr",
    short: "Ongoing development, maintenance or joining your team.",
    summary: "Ongoing development, maintenance, bug fixes or joining your team on a contract basis.",
    timeline: "Flexible",
    includes: [
      "Flexible weekly hours",
      "Weekly progress updates",
      "Code reviews & fixes",
      "Long-term support",
    ],
    stack: ["Your stack"],
  },
];

export const processSteps = [
  {
    title: "Discovery",
    description: "A short call to understand the problem, users and goals. You get a clear scope, timeline and fixed quote.",
  },
  {
    title: "Design",
    description: "Architecture, data model and UI flow are agreed before any code is written, with no surprises later.",
  },
  {
    title: "Build",
    description: "Development in small milestones with a live preview link, so you can see progress every week.",
  },
  {
    title: "Test",
    description: "Automated tests, manual QA on real devices and a review round with you before launch.",
  },
  {
    title: "Launch & Support",
    description: "Deployment, handover docs and free bug-fix support after launch.",
  },
];

export const communication = [
  "WhatsApp, Slack or email. Whatever your team uses",
  "Weekly progress update with a live preview link",
  "Working hours overlap with Europe, Middle East and US mornings",
];

export const faqs = [
  {
    q: "How do payments work?",
    a: "Usually 50% upfront and 50% on delivery. Larger projects are split into milestones. I accept payment by bank transfer, Payoneer, Wise or through platforms like Upwork.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Once the final payment is made, full ownership of the code, designs and accounts is transferred to you.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Client details are kept private. Confidential projects in this portfolio are shown without names, logos or links.",
  },
  {
    q: "How long does a project take?",
    a: "A business website usually takes 1 to 3 weeks, an automation workflow a few days, and a web or mobile app 3 to 8 weeks depending on scope. You get a timeline with the quote.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes free bug fixes for 30 days after launch. Ongoing maintenance is available hourly or as a monthly plan.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Yes. I regularly work inside existing codebases and with distributed teams, following your Git workflow and code review process.",
  },
  {
    q: "What's the difference between a ready-made and a custom website?",
    a: "A ready-made website starts from a finished design, so it's faster and cheaper. You get your brand, content, admin panel, domain and hosting for one fixed price. A custom website is designed and built around your exact requirements from scratch.",
  },
];

export const whyWorkWithMe = [
  {
    title: "Engineer, not just a coder",
    description: "I think about architecture, testing and long-term maintenance, not only getting a demo to work.",
  },
  {
    title: "End-to-end delivery",
    description: "Frontend, backend, database, AI and deployment. One person who understands the whole system.",
  },
  {
    title: "Clear communication",
    description: "Weekly updates, honest timelines and plain-language explanations for non-technical clients.",
  },
  {
    title: "Remote-ready, worldwide",
    description: "Delivered projects for clients in the USA, UAE, France and Pakistan, across time zones.",
  },
];