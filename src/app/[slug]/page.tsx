import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoLanding from "@/components/SeoLanding";
import { getSeoPage, seoPages } from "@/lib/seo-pages";
import { site } from "@/lib/site";
import "../home.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};

  const url = `${site.url}/${page.slug}`;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "GTS Media House",
      title: page.title,
      description: page.description,
      url,
      locale: "en_US",
    },
  };
}

export default async function SeoRoute({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  const url = `${site.url}/${page.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.h1,
        serviceType: page.serviceType,
        description: page.description,
        url,
        areaServed: (page.areas ?? [page.city]).map((name) => ({
          "@type": "City",
          name,
        })),
        provider: { "@id": `${site.url}/#business` },
      },
      {
        "@type": "FAQPage",
        url: `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SeoLanding page={page} />
    </>
  );
}
