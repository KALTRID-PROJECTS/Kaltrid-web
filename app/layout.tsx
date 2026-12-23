import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationGraph } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kaltrid Technologies — Custom Software, Automation & AI Systems",
    template: "%s — Kaltrid Technologies",
  },
  description: site.description,
  applicationName: site.name,
  authors: site.leadership.map((l) => ({ name: `${l.name} (${l.shortRole})`, url: `${site.url}/about` })),
  creator: site.name,
  publisher: site.name,
  category: "Technology",
  keywords: [
    "Kaltrid Technologies",
    "custom software development",
    "business automation",
    "AI-powered business systems",
    "e-commerce development",
    "custom web applications",
    "business management platforms",
    "digital infrastructure",
    "software company Kottakkal",
    "software company Calicut Kozhikode",
    "custom software Kerala",
    "custom software UAE Dubai",
    "business automation GCC",
    "custom software engineering USA",
    "Muhammed Siyad CEO Kaltrid",
    "Muhammed Rashid CTO Kaltrid",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    google: site.googleSiteVerification,
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Kaltrid Technologies — We Solve Real Business Problems",
    description: site.description,
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kaltrid Technologies — Calibrated Flow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaltrid Technologies — We Solve Real Business Problems",
    description: site.description,
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-black text-white">
        <JsonLd data={organizationGraph()} />
        <Header />
        <main id="main" className="overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
