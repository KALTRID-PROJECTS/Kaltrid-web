/**
 * Central site configuration.
 * Contact details and social links are intentionally EMPTY placeholders.
 * Fill them in once confirmed — empty values are hidden automatically in the UI.
 */
export const site = {
  name: "Kaltrid Technologies",
  shortName: "Kaltrid",
  tagline: "Calibrated Flow.",
  description:
    "Kaltrid Technologies designs and engineers custom software, business automation, commerce systems and AI-powered workflows around the real problems businesses face.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    email: "", // e.g. hello@yourdomain.com
    phone: "", // e.g. +91 00000 00000
    whatsapp: "", // digits only, e.g. 910000000000
    address: "", // leave empty until confirmed
  },
  social: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
    { label: "GitHub", href: "" },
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
