import HomePage from "@/components/HomePage";
import { site } from "@/lib/site";
import "./home.css";

const homeFaqs = [
  [
    "Is there a money-back guarantee?",
    "Yes. We offer a 100% money-back guarantee. If you’re not happy with the work, we’ll refund you in full.",
  ],
  [
    "Can I buy now and pay later?",
    "Yes. You can get started now and pay over time with our buy now, pay later option.",
  ],
  [
    "How does it work?",
    "We film with you for one hour a week, and we deliver content to you for your entire week.",
  ],
  [
    "Do I need experience on camera?",
    "No experience on camera is required!",
  ],
  ["Where are you based?", "We’re based in Phoenix, Arizona."],
  [
    "How does pricing work?",
    "We price on a monthly flat rate to keep your content consistent.",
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
