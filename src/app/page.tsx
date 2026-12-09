import HomePage from "@/components/HomePage";
import { site } from "@/lib/site";
import "./home.css";

const homeFaqs = [
  [
    "How does the money-back guarantee work?",
    "The money-back guarantee is valid for 30 days from your booking. If you’re not happy, we’ll refund you in full.",
  ],
  [
    "Can I buy now and pay later?",
    "Yes. You can get started now and pay over time with our buy now, pay later option.",
  ],
  [
    "What do I get?",
    "A brand that stays in front of your customers. Consistent content that makes your business look like the one to call.",
  ],
  [
    "Do I need experience on camera?",
    "No experience on camera is required!",
  ],
  ["Where are you based?", "We’re based in Phoenix, Arizona."],
  [
    "How does pricing work?",
    "One monthly rate, so your brand stays visible without you managing the content.",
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
