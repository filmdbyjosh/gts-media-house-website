import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteChrome from "@/components/SiteChrome";
import { site } from "@/lib/site";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-form",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0c0d",
  width: "device-width",
  initialScale: 1,
};

const pageTitle = "GTS Media House | Video Content Production in Phoenix, AZ";
const pageDescription =
  "Phoenix, AZ video production for businesses. Done-for-you content systems: we film with you one hour a week and deliver content for your entire week. Call 520-667-3076.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  robots: { index: true, follow: true },
  alternates: {
    canonical: site.url,
  },
  other: {
    "geo.region": "US-AZ",
    "geo.placename": "Phoenix",
  },
  icons: {
    icon: [{ url: "/gts-mark.png", type: "image/png" }],
    shortcut: "/gts-mark.png",
    apple: "/gts-mark.png",
  },
  openGraph: {
    type: "website",
    siteName: "GTS Media House",
    title: pageTitle,
    description:
      "Done-for-you content systems for Phoenix businesses. One hour of filming a week, a full week of content.",
    url: site.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,700&family=Barlow:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "GTS Media House",
  "description": "Phoenix video production studio offering done-for-you content systems for businesses. We film with you one hour a week and deliver content for your entire week.",
  "telephone": "+1-520-667-3076",
  "email": "gtsmediahouse@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Phoenix",
    "addressRegion": "AZ",
    "addressCountry": "US"
  },
  "areaServed": [
    { "@type": "City", "name": "Phoenix" },
    { "@type": "City", "name": "Scottsdale" },
    { "@type": "City", "name": "Tempe" },
    { "@type": "City", "name": "Mesa" },
    { "@type": "City", "name": "Chandler" },
    { "@type": "City", "name": "Gilbert" },
    { "@type": "City", "name": "Glendale" },
    { "@type": "City", "name": "Peoria" },
    { "@type": "City", "name": "Surprise" },
    { "@type": "City", "name": "Goodyear" }
  ],
  "priceRange": "$$",
  "knowsAbout": [
    "Video production",
    "Social media video content",
    "Short-form video",
    "Content marketing"
  ]
}`,
          }}
        />
      </head>
      <body className="bg-[#0c0b0a] text-white antialiased">
        <SiteChrome />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
