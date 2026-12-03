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
    q: "Is there a money-back guarantee?",
    a: "Yes. We offer a 100% money-back guarantee. If you’re not happy with the work, we’ll refund you in full.",
  },
  {
    q: "Can I buy now and pay later?",
    a: "Yes. You can get started now and pay over time with our buy now, pay later option.",
  },
  {
    q: "How does it work?",
    a: "We film with you for one hour a week, and we deliver content to you for your entire week.",
  },
  {
    q: "Do I need experience on camera?",
    a: "No experience on camera is required!",
  },
  {
    q: "How does pricing work?",
    a: "We price on a monthly flat rate to keep your content consistent.",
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
    body: "We film with you for one hour a week and deliver the video marketing for your entire week. You can get started now and pay over time.",
    city: "Phoenix",
    serviceType: "Video marketing",
    faqs: [
      {
        q: "Do you film in Phoenix?",
        a: "Yes. We’re based in Phoenix, Arizona, and we film with businesses here.",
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
    body: "You show up for one hour. We film with you and deliver the content for the rest of the week. If you’re not happy with the work, we’ll refund you in full.",
    city: "Phoenix",
    serviceType: "Done-for-you video content",
    faqs: [
      {
        q: "What do I have to do?",
        a: "Show up for one hour of filming a week. We deliver the content for your entire week.",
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
    body: "We film with businesses in Phoenix, Scottsdale, and Tempe. One hour a week covers the content for the entire week.",
    city: "Phoenix",
    areaLabel: "Phoenix, Scottsdale & Tempe",
    areas: ["Phoenix", "Scottsdale", "Tempe"],
    serviceType: "Business video content",
    faqs: [
      {
        q: "Do you film in Scottsdale and Tempe?",
        a: "Yes. We’re based in Phoenix and we film with businesses in Phoenix, Scottsdale, and Tempe.",
      },
      ...shared,
    ],
  },
  {
    slug: "short-form-video-phoenix",
    title: "Content Creation Agency in Phoenix | GTS Media House",
    description:
      "One hour a week. Content for your whole week. 100% money-back guarantee. Call now for details.",
    h1: "Content creation agency in Phoenix",
    sub: "One hour a week. Content for your whole week.",
    body: "GTS Media House films with Phoenix businesses for one hour a week and delivers the content for the entire week. If you’re not happy with the work, we’ll refund you in full.",
    city: "Phoenix",
    serviceType: "Content creation",
    faqs: [
      {
        q: "How much time do I need?",
        a: "One hour a week. We deliver content to you for your entire week.",
      },
      ...shared,
    ],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}
