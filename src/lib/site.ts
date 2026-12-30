/** Site-wide content & contact config — edit here first */

export const site = {
  name: "Evergreen Reach",
  tagline: "For the businesses that build communities.",
  url: "https://www.evergreen-reach.com",
  email: "hello@evergreen-reach.com",
  facebook: "https://www.facebook.com/profile.php?id=61595454471213",
  phone: "(208) 269-5369",
  phoneHref: "tel:2082695369",
  hours: "Mon–Fri, 8am–5pm Pacific",
  formspree: "https://formspree.io/f/mrevjdrq",
  gaId: "G-3DYZH734MD",
} as const;

export const shareImage = {
  path: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Evergreen Reach — digital care for small and rural businesses",
} as const;

/** Homepage canonical is the host with no trailing slash, matching sitemap loc. */
export const homeUrl = site.url;

export const shareOpenGraphImages = [
  {
    url: shareImage.path,
    width: shareImage.width,
    height: shareImage.height,
    alt: shareImage.alt,
  },
];

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const navLinks = [
  { href: "/#story", label: "Story" },
  { href: "/#services", label: "What We Do" },
  { href: "/#process", label: "How It Works" },
  { href: "/plans", label: "Plans" },
  { href: "/notes", label: "Field Notes" },
  { href: "/porch", label: "Front Porch" },
] as const;

export const behind = {
  path: "/behind",
  heading: "Who's behind this",
  paragraphs: [
    "I'm Daniel, and I'm based in Lakeside. I look after the online side of small East County shops, keeping Google listings, hours, phone numbers, and websites straight so neighbors find the right door at the right time.",
    "Everything's online now, whether we like it or not, and not every owner has the time or know-how to keep up with it. Helping with that matters to me, and honestly, digging into how a shop shows up online is fun.",
    "Anything you share about your shop stays private, and I won't pass it along without asking you first.",
  ],
} as const;

export const fieldNotes = {
  path: "/notes",
  title: "Field Notes",
  eyebrow: "From the caretaker bench",
  intro:
    "Practical writing about Google listings, websites that quietly rot, and getting found by the right people nearby. No funnels. Just notes from the work.",
  teaser:
    "We write down the useful stuff. A few short notes from the work, if you want to sit with them.",
} as const;

export const servicesIntro =
  "No bloated packages. No mystery retainers. Just steady online care, so a good local shop shows up honestly and stays that way.";

export const services = [
  {
    title: "Google listing",
    tag: "Every plan",
    description:
      "Your Google listing is usually the first thing people nearby see. We keep it honest and current, not half-finished or forgotten.",
    items: [
      "We help you claim it if it isn't yet, then keep your hours, phone, and address right.",
      "Current photos, plus a post when something real happens.",
      "Leftover pins and wrong details we spot get cleaned up, or flagged to Google when they aren't yours to change.",
      "Monthly Watch Report: Each month, we send you a one-page sheet, in plain words, showing what we checked, what we fixed, and what we caught.",
    ],
    icon: "map" as const,
  },
  {
    title: "Website Care",
    tag: "Standard Care and Premium Care",
    description:
      "Your website shouldn't be one more thing on your plate. We walk it every month and keep it telling the truth while you run the business.",
    items: [
      "Every month we check links, hours, phone, and anything that's stopped being true.",
      "We look at it on a phone, the way a lot of your customers will.",
      "Then we make one fix or small improvement you can see.",
      "That might be a refreshed page, a new photo, an updated services list, or a clearer contact page.",
    ],
    icon: "desktop" as const,
  },
  {
    title: "Local eyes",
    tag: "Strongest on Premium Care",
    description:
      "Most of what goes wrong online happens quietly. A stranger edits your hours, a second listing pops up, an old address hangs around. We keep watch, so you hear it from us first.",
    items: [
      "On every plan, we keep an eye out for wrong hours, stray listings, and old addresses.",
      "On Premium Care, each month we tell you about one thing we caught before you did, and what we did about it.",
      "Once a quarter on Premium Care, we take a real look at what's working and send you a short written review you can read on a break.",
    ],
    icon: "chart" as const,
  },
] as const;

export const steps = [
  {
    num: "01",
    title: "We walk your digital front porch",
    body: "Listing, hours, photos, leftover pins. What we see goes on a plain sheet.",
  },
  {
    num: "02",
    title: "You get that sheet",
    body: "No score out of a hundred. Just what we saw and one next move each.",
  },
  {
    num: "03",
    title: "We handle the work",
    body: "If you want us to keep tending, pick a plan. Every plan covers your Google listing. Standard Care and Premium Care add your website.",
  },
  {
    num: "04",
    title: "Simple check-ins",
    body: "Each month we send a Monthly Watch Report on what we tended. Not a strategy deck. Email us anytime. On Premium Care, you can text us too.",
  },
] as const;

export const plansPath = "/plans";

export const plansHome = {
  heading: "Plans",
  intro:
    "Start with a free Front Porch walk. If you'd like us to keep things tended after that, there are three ways to do it.",
  more: "See what each month looks like",
} as const;

export const plansPage = {
  heading: "What each month looks like",
  intro:
    "Every plan starts with a free Front Porch walk. We take a slow look at how your shop shows up online and write down what a neighbor would notice. If you'd like us to keep it tended after that, here's what we do each month.",
  underCards: [
    "Start with a free Front Porch walk.",
    "Up to 3 porch fixes, done for $149 flat.",
    "Start with the $149 fix sprint. If you start Monthly Care within 30 days of when we deliver the sprint, your first month of Basic Care is on us (or $149 off Month 1 of Standard or Premium).",
  ],
  addOnsHeading: "Add-ons",
  addOnsIntro: "One-time help, no plan needed.",
  addOnsUnder:
    "Other listings, like Apple Maps, Bing, or Yelp, out of date? Ask us. We'll sort them out with you, and tell you what's involved before we start.",
} as const;

export const plans = [
  {
    name: "Basic Care",
    slug: "basic-care",
    price: 99,
    blurb:
      "For a shop that already has a website and wants its Google card kept honest.",
    features: [
      "We keep your hours, phone, and address right on Google.",
      "We add new photos and a post when something real happens, whether you tell us or we spot it.",
      "Review-Request Kit: When we start, we make you a kit for your shop with ready-to-send text and email messages, your direct Google review link, a printable QR card, three reply templates, and a one-page guide. Each month, we send you draft replies to new reviews on your Google listing.",
      "Monthly Watch Report: Each month, we send you a one-page sheet, in plain words, showing what we checked, what we fixed, and what we caught.",
    ],
  },
  {
    name: "Standard Care",
    slug: "standard-care",
    price: 169,
    blurb: "For a shop whose website is starting to go stale.",
    features: [
      "Everything in Basic Care.",
      "Every month we walk your site: links, hours, phone, and anything that's stopped being true, plus how it looks on a phone.",
      "Then we make one fix or small improvement you can see, like a refreshed page, a new photo, an updated services list, or a clearer contact page.",
    ],
  },
  {
    name: "Premium Care",
    slug: "premium-care",
    price: 249,
    blurb: "For a shop that wants a person they can text.",
    features: [
      "Everything in Standard Care.",
      "Text our line anytime, and we'll reply the same business day.",
      "Once a quarter, we take a real look at what's working and send you a short written review you can read on a break.",
      "In your Monthly Watch Report, we include one thing we caught before you did, and what we did about it, like a stranger's edit that changed your hours on your Google listing, a second listing for your shop that shouldn't be there, or a new review worth a reply.",
    ],
  },
] as const;

export type AddOn = {
  name: string;
  blurb: string;
  features: readonly string[];
  after?: string | readonly string[];
  priceFrom?: number;
  price?: number;
  priceCaption?: string;
  priceAsk?: boolean;
  secondary?: boolean;
};

export const addOns: readonly AddOn[] = [
  {
    name: "Fix sprint",
    price: 149,
    priceCaption: "flat, one time",
    blurb: "Up to 3 porch fixes, done for $149 flat.",
    features: [
      "We agree with you by email on up to three fixes from your free Front Porch walk, then we take care of them within a week once we have access.",
      "That could mean correcting the hours, phone, or address on your Google listing, helping you claim the listing, or sorting out wrong or dated photos. We take down photos you've posted yourself and flag other photos to Google.",
      "This is a one-time job. You don't need a monthly plan.",
    ],
    after: [
      "Need more than three fixes? We'll quote the bigger job before we start.",
      "Start with the $149 fix sprint. If you start Monthly Care within 30 days of when we deliver the sprint, your first month of Basic Care is on us (or $149 off Month 1 of Standard or Premium).",
    ],
  },
  {
    name: "Photo tune-up",
    priceFrom: 79,
    blurb:
      "Send us the pictures you've got. We pick the good ones, clean them up, and put them where people actually look.",
    features: [
      "We go through what you send, keep the sharp ones, and set aside anything blurry or out of date.",
      "Light touch-ups: straightened, cropped, brightened, and sized right for Google and your site.",
      "Each one goes where it does some work: the outside so people can find your door, the inside, your crew, and the real work. On your site, they replace stale or stock shots.",
      "We take down old, duplicate, or wrong photos you've posted and flag the rest to Google. Each new one gets a short plain description so Google and screen readers can tell what's in it.",
    ],
    after:
      "Up to about 20 photos. If you have more, we'll quote it before we start. No good photos yet? We'll send a short list of what to snap on your phone. Send good pictures, we take care of the rest.",
  },
  {
    name: "Seasonal pass",
    priceFrom: 49,
    blurb:
      "For the stretches when your week changes, like holidays, fire season, or harvest.",
    features: [
      "We write one post about what's different, in plain words.",
      "We check that your hours on Google and your site match the season.",
    ],
    after:
      "It's for shops not on a plan, or for anyone who wants one more post than their plan covers. It's a one-time pass, not another subscription.",
  },
  {
    name: "Mini site refresh",
    priceAsk: true,
    secondary: true,
    blurb: "A small refresh for a website you already have.",
    features: [
      "We start with a 5-minute check of where your site is hosted, then send you a quote.",
      "You need working login access to your host/CMS before we can start.",
      "This doesn't include rebuilding an online store or a booking system.",
    ],
  },
];

export const quotes = [
  {
    text: "I've talked to a couple agencies. Same pitch every time: pushy, full of buzzwords, and I leave more confused than when I started. This felt different. Like they actually get what it's like to run a small shop.",
  },
  {
    text: "I don't need the moon. I need someone who shows up, tells me the truth, and handles the online stuff I keep putting off. That's all I'm looking for.",
  },
  {
    text: "No long contract and I can cancel anytime? Honestly that alone made it easier to just send the message and see if we're a fit.",
  },
] as const;

export const values = [
  {
    title: "Rooted in honesty",
    body: "We tell you exactly what's happening and what's possible. No fluff. Ever.",
    icon: "check" as const,
  },
  {
    title: "Grown together",
    body: "Your success is our success. We celebrate your wins like they're our own.",
    icon: "people" as const,
  },
  {
    title: "Reaching further",
    body: "We make sure what neighbors find online matches the shop they'll walk into.",
    icon: "arrow" as const,
  },
] as const;
