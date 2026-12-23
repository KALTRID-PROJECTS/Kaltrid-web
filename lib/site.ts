/**
 * Central site configuration, leadership entities, and search verification.
 * Contact details and social links remain empty placeholders until confirmed —
 * empty values are hidden automatically in the UI.
 */
export type Leader = {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  focus: string;
  bio: string;
  expertise: string[];
};

const CANONICAL_PRODUCTION_URL = "https://www.kaltrid.com";

function resolveSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  // Never allow localhost URLs to leak into sitemap.xml, robots.txt, canonicals, or JSON-LD
  if (!raw || /localhost|127\.0\.0\.1/i.test(raw)) {
    return CANONICAL_PRODUCTION_URL;
  }
  // Ensure apex kaltrid.com matches Vercel's canonical https://www.kaltrid.com
  if (raw === "https://kaltrid.com" || raw === "http://kaltrid.com") {
    return CANONICAL_PRODUCTION_URL;
  }
  return raw;
}

export const site = {
  name: "Kaltrid Technologies",
  shortName: "Kaltrid",
  legalName: "Kaltrid Technologies",
  tagline: "Calibrated Flow.",
  description:
    "Kaltrid Technologies designs and engineers custom software, business automation, commerce systems, AI-powered workflows and digital infrastructure for businesses across Kottakkal, Calicut, Kerala, UAE, the GCC and the United States.",
  url: resolveSiteUrl(),
  googleSiteVerification: "ao9xZGDjCTKbMW_9YfgXUhq6f-PuGV3iSR66lzR2k5w",
  leadership: [
    {
      id: "ceo-muhammed-siyad",
      name: "Muhammed Siyad",
      role: "Chief Executive Officer (CEO)",
      shortRole: "CEO",
      focus: "Business Strategy, Operational Systems & Product Direction",
      bio: "Leads Kaltrid Technologies with a focus on translating real operational bottlenecks into clear, purposeful digital systems that move businesses forward without unnecessary complexity.",
      expertise: [
        "Business Systems Strategy",
        "Operational Process Optimisation",
        "Commerce Architecture",
        "Digital Product Direction",
        "Client Advisory",
      ],
    },
    {
      id: "cto-muhammed-rashid",
      name: "Muhammed Rashid",
      role: "Chief Technology Officer (CTO)",
      shortRole: "CTO",
      focus: "Systems Architecture, Engineering, Automation & AI Infrastructure",
      bio: "Architects Kaltrid's engineering foundations across custom digital platforms, API integrations, cloud databases, workflow automation and practical AI-powered business systems.",
      expertise: [
        "Systems Architecture",
        "Custom Software Engineering",
        "Business Process Automation",
        "AI Workflow Engineering",
        "Cloud & API Infrastructure",
      ],
    },
  ] as Leader[],
  serviceAreas: [
    "Kottakkal, Kerala, India",
    "Calicut (Kozhikode), Kerala, India",
    "Malappuram, Kerala, India",
    "Kerala, India",
    "United Arab Emirates (Dubai & Abu Dhabi)",
    "Saudi Arabia (Riyadh & Jeddah)",
    "Qatar (Doha)",
    "Kuwait",
    "Oman (Muscat)",
    "Bahrain (Manama)",
    "GCC (Gulf Cooperation Council)",
    "United States (USA)",
  ],
  contact: {
    email: "", // e.g. hello@kaltrid.com
    phone: "", // e.g. +91 00000 00000
    whatsapp: "", // digits only, e.g. 910000000000
    address: "", // leave empty until confirmed
  },
  social: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
    { label: "GitHub", href: "https://github.com/KALTRID-PROJECTS" },
  ],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Our System", href: "/our-system" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
