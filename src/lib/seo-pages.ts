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
    a: "The money-back guarantee is valid for 30 days from your booking. If you are not satisfied with the result, we refund you in full.",
  },
  {
    q: "Are there payment plan options?",
    a: "Yes. We do offer payment plans to fit your exact needs.",
  },
  {
    q: "What will my business receive?",
    a: "Your business receives a consistent presence that keeps your brand in front of the right customers. The content is designed so you look like the company people choose.",
  },
  {
    q: "Do I need on-camera experience?",
    a: "No. On-camera experience is not required. We guide the conversation so you present your business with confidence and clarity.",
  },
  {
    q: "How does pricing work?",
    a: "You work with us on one monthly rate. It keeps your brand visible on a consistent schedule, so the content is handled for you and your business stays in front of customers.",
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
        a: "Yes. We are based in Phoenix, Arizona, and we work with businesses that want a stronger presence in this market.",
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
        q: "What is required from my business?",
        a: "Your business provides the expertise. We handle the content, so your brand stays visible without it becoming another responsibility for you.",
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
        a: "Yes. We are based in Phoenix, and we work with businesses in Phoenix, Scottsdale, and Tempe.",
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
        q: "Who is this built for?",
        a: "This is built for Phoenix businesses that want their brand to be the one customers remember and choose.",
      },
      ...shared,
    ],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}
