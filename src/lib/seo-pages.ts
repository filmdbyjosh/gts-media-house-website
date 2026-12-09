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
    a: "If you're not happy within 30 days, you get every dollar back. No hoops, no fine print.",
  },
  {
    q: "Are there payment plans?",
    a: "Yes. We'll set up a plan that fits your budget so you can start now.",
  },
  {
    q: "What does my business get?",
    a: "Scroll-stopping video that keeps your brand in front of customers every week, so you look like the obvious choice.",
  },
  {
    q: "Do I need to be good on camera?",
    a: "Nope. We coach you through every take, so you come off confident even if you've never filmed before.",
  },
  {
    q: "Do you work with brands outside of Arizona?",
    a: "Yes. We work with brands across the United States.",
  },
  {
    q: "How much does it cost?",
    a: "We have multiple pricing options to help you get the exact plan that fits you.",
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
        a: "Phoenix is home. We help local brands own their market.",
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
        q: "What do I need to do?",
        a: "Show up. We handle the rest.",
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
        a: "Yes, along with Mesa, Chandler, Gilbert and the rest of the Valley.",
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
        q: "Who is this for?",
        a: "Brands that are done blending in.",
      },
      ...shared,
    ],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}
