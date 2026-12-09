export type SeoFaq = { q: string; a: string };

export type SeoPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  body: string;
  city: string;
  areaLabel?: string;
  areas?: string[];
  serviceType: string;
  faqs: SeoFaq[];
};

const shared: SeoFaq[] = [
  {
    q: "How does the money-back guarantee work?",
    a: "The money-back guarantee is valid for 30 days from your booking. If you’re not happy, we’ll refund you in full.",
  },
  {
    q: "Can I buy now and pay later?",
    a: "Yes. You can get started now and pay over time with our buy now, pay later option.",
  },
  {
    q: "What do I get?",
    a: "A brand that stays in front of your customers. Consistent content that makes your business look like the one to call.",
  },
  {
    q: "Do I need experience on camera?",
    a: "No experience on camera is required!",
  },
  {
    q: "How does pricing work?",
    a: "One monthly rate, so your brand stays visible without you managing the content.",
  },
];

export const seoPages: SeoPage[] = [
  {
    slug: "video-production-phoenix",
    title: "Phoenix Video Marketing for Businesses | GTS Media House",
    description:
      "Done-for-you content systems for Phoenix businesses. Buy now, pay later. Call now for details.",
    h1: "Phoenix video marketing for businesses",
    sub: "Done-for-you content systems for Phoenix businesses. Buy now, pay later.",
    body: "Your business should look like the obvious choice before anyone picks up the phone. This is the video presence that gets Phoenix customers to pay attention. Start now and pay over time.",
    city: "Phoenix",
    serviceType: "Video marketing",
    faqs: [
      {
        q: "Do you work with Phoenix businesses?",
        a: "Yes. We’re based in Phoenix, Arizona, and we work with businesses here.",
      },
      ...shared,
    ],
  },
  {
    slug: "social-media-video-phoenix",
    title: "Done-For-You Video Content in Phoenix | GTS Media House",
    description:
      "Better content, every week, without the hassle. 100% money-back guarantee. Call now for details.",
    h1: "Done-for-you video content in Phoenix",
    sub: "Better content, every week, without the hassle.",
    body: "You get a brand that stays visible, without content becoming your job. If you’re not happy, we’ll refund you in full.",
    city: "Phoenix",
    serviceType: "Done-for-you video content",
    faqs: [
      {
        q: "What do I have to do?",
        a: "You don’t run the content. Your brand stays in front of customers, and we handle the system.",
      },
      ...shared,
    ],
  },
  {
    slug: "video-production-scottsdale",
    title: "Business Video Content Phoenix, Scottsdale & Tempe | GTS",
    description:
      "Stand out online with consistent video content. No camera experience needed. Call now for details.",
    h1: "Business video content in Phoenix, Scottsdale, and Tempe",
    sub: "Stand out online with consistent video content. No camera experience needed.",
    body: "Businesses in Phoenix, Scottsdale, and Tempe use this to look sharper than the competition. A brand people remember, and content that keeps you in the conversation.",
    city: "Phoenix",
    areaLabel: "Phoenix, Scottsdale & Tempe",
    areas: ["Phoenix", "Scottsdale", "Tempe"],
    serviceType: "Business video content",
    faqs: [
      {
        q: "Do you work in Scottsdale and Tempe?",
        a: "Yes. We’re based in Phoenix and we work with businesses in Phoenix, Scottsdale, and Tempe.",
      },
      ...shared,
    ],
  },
  {
    slug: "short-form-video-phoenix",
    title: "Content Creation Agency in Phoenix | GTS Media House",
    description:
      "A brand customers can’t scroll past. 100% money-back guarantee. Call now for details.",
    h1: "Content creation agency in Phoenix",
    sub: "A brand that stays visible. Content your customers can’t scroll past.",
    body: "Phoenix businesses come here when they want to look like the company people choose. If you’re not happy, we’ll refund you in full.",
    city: "Phoenix",
    serviceType: "Content creation",
    faqs: [
      {
        q: "What do I get?",
        a: "A content system that keeps your brand in front of customers.",
      },
      ...shared,
    ],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}
