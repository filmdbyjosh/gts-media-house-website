import HomePage from "@/components/HomePage";
import { site } from "@/lib/site";
import "./home.css";

const homeFaqs = [
  [
    "How does the money-back guarantee work?",
    "The money-back guarantee is valid for 30 days from your booking. If you are not satisfied with the result, we refund you in full.",
  ],
  [
    "Are there payment plan options?",
    "Yes. We do offer payment plans to fit your exact needs.",
  ],
  [
    "What will my business receive?",
    "Your business receives a consistent presence that keeps your brand in front of the right customers. The content is designed so you look like the company people choose.",
  ],
  [
    "Do I need on-camera experience?",
    "No. On-camera experience is not required. We guide the conversation so you present your business with confidence and clarity.",
  ],
  [
    "Where are you based?",
    "We are based in Phoenix, Arizona. We work with businesses that want a stronger presence in the Phoenix market.",
  ],
  [
    "How does pricing work?",
    "You work with us on one monthly rate. It keeps your brand visible on a consistent schedule, so the content is handled for you and your business stays in front of customers.",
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
