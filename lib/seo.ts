import { site, absoluteUrl } from "./site";
import { solutions, type Solution } from "./content";
import type { LocationPage } from "./locations";
import type { Insight } from "./insights";

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

/** Site-wide linked Knowledge Graph (@graph) for Google, ChatGPT, Gemini & Perplexity. */
export function organizationGraph() {
  const people = site.leadership.map((leader) => ({
    "@type": "Person",
    "@id": `${site.url}/#${leader.id}`,
    name: leader.name,
    jobTitle: leader.role,
    description: leader.bio,
    worksFor: { "@id": ORG_ID },
    knowsAbout: leader.expertise,
    url: absoluteUrl("/about"),
  }));

  const org = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: ["Kaltrid", "KALTRID TECHNOLOGIES"],
    legalName: site.legalName,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/kaltrid-logo-black.png"),
      width: 725,
      height: 701,
    },
    image: absoluteUrl("/opengraph-image.png"),
    slogan: site.tagline,
    description: site.description,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    founder: people.map((p) => ({ "@id": p["@id"] })),
    member: people.map((p) => ({ "@id": p["@id"] })),
    sameAs: site.social.map((s) => s.href).filter(Boolean),
    areaServed: [
      { "@type": "City", name: "Kottakkal", containedInPlace: { "@type": "State", name: "Kerala" } },
      { "@type": "City", name: "Kozhikode (Calicut)", containedInPlace: { "@type": "State", name: "Kerala" } },
      { "@type": "State", name: "Kerala", containedInPlace: { "@type": "Country", name: "India" } },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "Bahrain" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: [
      "Custom Software Development",
      "Custom Digital Platforms",
      "Business Process Automation",
      "Connected Commerce & E-commerce Systems",
      "AI-Powered Business Workflows",
      "Business Management Systems & CRM",
      "Digital Infrastructure & API Engineering",
      "Next.js Web Applications",
      "PostgreSQL & Cloud Architecture",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kaltrid Technologies Engineering Disciplines",
      itemListElement: solutions.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: absoluteUrl(`/solutions/${s.slug}`),
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, ...people, website],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function serviceJsonLd(solution: Solution) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    serviceType: solution.seo.title,
    description: solution.lead,
    url: absoluteUrl(`/solutions/${solution.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: site.serviceAreas,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${solution.title} Capabilities`,
      itemListElement: solution.builds.map((b) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: b.title, description: b.text },
      })),
    },
  };
}

export function locationJsonLd(loc: LocationPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Custom Software, Automation & AI Systems in ${loc.name}`,
    serviceType: "Custom Software & Business Systems Engineering",
    description: loc.seo.description,
    url: absoluteUrl(`/locations/${loc.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "Place",
      name: loc.geoName,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Engineered Solutions for ${loc.shortName}`,
      itemListElement: loc.priorities.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: p.title, description: p.text },
      })),
    },
  };
}

export function articleJsonLd(insight: Insight) {
  const author = site.leadership.find((l) => l.id === insight.authorId) ?? site.leadership[0];
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: insight.title,
    description: insight.summary,
    datePublished: insight.publishedAt,
    dateModified: insight.publishedAt,
    inLanguage: "en",
    keywords: insight.keywords.join(", "),
    url: absoluteUrl(`/insights/${insight.slug}`),
    mainEntityOfPage: absoluteUrl(`/insights/${insight.slug}`),
    image: absoluteUrl("/opengraph-image.png"),
    author: { "@id": `${site.url}/#${author.id}` },
    publisher: { "@id": ORG_ID },
  };
}
