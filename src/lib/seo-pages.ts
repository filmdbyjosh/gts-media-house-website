export type SeoFaq = { q: string; a: string };

export type SeoPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  body: string;
  city: string;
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
    title: "Video Production in Phoenix, AZ | GTS Media House",
    description:
      "Video production in Phoenix, AZ for businesses. One hour of filming a week, then a full week of content. Call 520-667-3076.",
    h1: "Video production in Phoenix, AZ",
    sub: "A Phoenix video team that films with you for one hour a week and delivers the videos for the rest of the week.",
    body: "This is for owners who need production in Phoenix on a schedule, not a one-off shoot. We come to your business, film the material, and turn that hour into the content for the week.",
    city: "Phoenix",
    serviceType: "Video production",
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
    title: "Social Media Video in Phoenix, AZ | GTS Media House",
    description:
      "Social media video for Phoenix businesses. We film one hour a week and deliver posts for the whole week. Call 520-667-3076.",
    h1: "Social media video in Phoenix, AZ",
    sub: "The videos your Phoenix business can post, filmed in one hour and ready for the rest of the week.",
    body: "Feeds go quiet when every video is its own project. We set a weekly filming hour and use it to cover the social posts you need until the next session.",
    city: "Phoenix",
    serviceType: "Social media video content",
    faqs: [
      {
        q: "Where do the videos go?",
        a: "We deliver the videos for your week. You publish them on the social accounts you already use.",
      },
      ...shared,
    ],
  },
  {
    slug: "short-form-video-phoenix",
    title: "Short-Form Video Production in Phoenix, AZ | GTS Media House",
    description:
      "Short-form video production in Phoenix. Reels and shorts filmed with you one hour a week. Call 520-667-3076.",
    h1: "Short-form video in Phoenix, AZ",
    sub: "Reels, shorts, and other short clips, filmed with you in Phoenix and cut for the week ahead.",
    body: "Short video is how people find a local business. We film several short pieces in one session so you are not booking a new shoot for every post.",
    city: "Phoenix",
    serviceType: "Short-form video",
    faqs: [
      {
        q: "Is this a long commercial?",
        a: "No. This is short video: the clips you can post through the week.",
      },
      ...shared,
    ],
  },
  {
    slug: "video-production-scottsdale",
    title: "Video Production in Scottsdale, AZ | GTS Media House",
    description:
      "Video production for Scottsdale businesses. Based in Phoenix. One hour of filming a week, a full week of content. Call 520-667-3076.",
    h1: "Video production in Scottsdale, AZ",
    sub: "Scottsdale companies get a weekly filming hour and a full week of content. We’re based in Phoenix.",
    body: "You don’t need a separate studio for Scottsdale. We come to you, film for an hour, and deliver the videos you can use across that week.",
    city: "Scottsdale",
    serviceType: "Video production",
    faqs: [
      {
        q: "Do you come to Scottsdale?",
        a: "Yes. We’re based in Phoenix and we film with Scottsdale businesses.",
      },
      ...shared,
    ],
  },
];

export function getSeoPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}
