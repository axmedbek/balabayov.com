import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titleAz,
    template: `%s | ${site.name}`,
  },
  description: site.descriptionAz,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Balabəy Balabəyov",
    "Balabay Balabayov",
    "sədəf",
    "sədəfli tar",
    "mother-of-pearl inlay",
    "xatəmkarlıq",
    "Azərbaycan musiqi alətləri",
    "tar",
    "saz",
    "kamança",
    "Azerbaijani craftsman",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "az-AZ": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: site.url,
    siteName: site.name,
    title: site.titleAz,
    description: site.descriptionAz,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.titleAz,
    description: site.descriptionAz,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  icons: {
    icon: [{ url: "/images/logo-dark.png", type: "image/png" }],
    apple: [{ url: "/images/logo-dark.png" }],
  },
};

/**
 * Person schema, so search engines can attribute the works and the craft to a
 * named artisan rather than to an anonymous portfolio.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Balabay Balabayov",
  url: site.url,
  image: `${site.url}/images/about-portrait.jpg`,
  jobTitle: "Musiqi alətləri ustası və sədəf işləri sənətkarı",
  birthDate: site.birthDate,
  deathDate: site.deathDate,
  birthPlace: {
    "@type": "Place",
    name: site.birthPlace,
  },
  nationality: {
    "@type": "Country",
    name: "Azərbaycan",
  },
  knowsAbout: [
    "Sədəf işləmə (mother-of-pearl inlay)",
    "Xatəmkarlıq",
    "Tar",
    "Saz",
    "Kamança",
  ],
  email: `mailto:${site.email}`,
  telephone: site.phone,
  sameAs: ["https://collections.louvre.fr/en/ark:/53355/cl010316615"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="az" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-canvas">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
