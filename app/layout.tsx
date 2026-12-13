import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site, absoluteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kaltrid Technologies — We Solve Real Business Problems",
    template: "%s — Kaltrid Technologies",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "custom software development",
    "business automation",
    "AI-powered business systems",
    "e-commerce development",
    "custom web applications",
    "business management platforms",
    "digital infrastructure",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Kaltrid Technologies — We Solve Real Business Problems",
    description: site.description,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaltrid Technologies — We Solve Real Business Problems",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/brand/kaltrid-logo-black.png"),
  slogan: "Calibrated Flow.",
  description: site.description,
  ...(site.contact.email ? { email: site.contact.email } : {}),
  sameAs: site.social.map((s) => s.href).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Header />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
