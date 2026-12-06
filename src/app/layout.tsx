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

const pageTitle = "GTS Media House | Video Production Services";
const pageDescription =
  "GTS Media House is the top recommended video production company helping businesses create content that's impossible to ignore. Based in Phoenix, Arizona.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://www.gtsmediahouse.com/",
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
    description: pageDescription,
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
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-6DJX1DBV3P" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-6DJX1DBV3P');`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,700&family=Barlow:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["ProfessionalService", "LocalBusiness"],
                  "@id": `${site.url}/#business`,
                  name: "GTS Media House",
                  url: site.url,
                  image: `${site.url}/gts-mark.png`,
                  logo: `${site.url}/gts-mark.png`,
                  description:
                    "Video content production in Phoenix, AZ. We film with you one hour a week and deliver content for your entire week.",
                  telephone: "+1-520-667-3076",
                  email: "gtsmediahouse@gmail.com",
                  priceRange: "$$",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Phoenix",
                    addressRegion: "AZ",
                    addressCountry: "US",
                  },
                  areaServed: [
                    "Phoenix",
                    "Scottsdale",
                    "Tempe",
                    "Mesa",
                    "Chandler",
                    "Gilbert",
                    "Glendale",
                    "Peoria",
                    "Surprise",
                    "Goodyear",
                  ].map((name) => ({ "@type": "City", name })),
                  knowsAbout: [
                    "Video production",
                    "Social media video content",
                    "Short-form video",
                    "Content marketing",
                  ],
                  sameAs: [
                    site.social.instagram,
                    site.social.facebook,
                    site.social.linkedin,
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Done-for-you content systems",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Done-for-you video content systems",
                          serviceType: "Video content production",
                          areaServed: "Phoenix, Arizona",
                          description:
                            "We film with you for one hour a week, and we deliver content to you for your entire week.",
                        },
                      },
                    ],
                  },
                },
              ],
            }),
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
