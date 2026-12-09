import HomePage from "@/components/HomePage";
import { site } from "@/lib/site";
import "./home.css";

const homeFaqs = [
  [
    "How does the money-back guarantee work?",
    "If you're not happy within 30 days, you get every dollar back. No hoops, no fine print.",
  ],
  [
    "Are there payment plans?",
    "Yes. We'll set up a plan that fits your budget so you can start now.",
  ],
  [
    "What does my business get?",
    "Scroll-stopping video that keeps your brand in front of customers every week, so you look like the obvious choice.",
  ],
  [
    "Do I need to be good on camera?",
    "Nope. We coach you through every take, so you come off confident even if you've never filmed before.",
  ],
  [
    "Do you work with brands outside of Arizona?",
    "Yes. We work with brands across the United States.",
  ],
  [
    "How much does it cost?",
    "We have multiple pricing options to help you get the exact plan that fits you.",
  ],
] as const;

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    url: `${site.url}/#faq`,
    mainEntity: homeFaqs.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };

  return (
    <>
      <link rel="canonical" href="https://www.gtsmediahouse.com/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HomePage />
    </>
  );
}
