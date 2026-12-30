/** Brand-level details. Start here when replacing the template copy. */
export const site = {
  name: "Mayen",
  tagline: "Considered clothing for women and men.",
  description:
    "Mayen is a modern clothing house: caftans, dresses, two-piece sets and jumpsuits.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "NGN",
  locale: "en-NG",
  /** Fill these in and they appear on the contact page and in the footer. */
  email: "",
  phone: "",
  instagram: "",
};

export const announcement = {
  text: "The new season has arrived",
  cta: "Shop new in",
  href: "/shop/new",
};

export type NavItem = {
  label: string;
  href: string;
  image?: string;
  links?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "New in", href: "/shop/new" },
  {
    label: "Women",
    href: "/shop/women",
    image: "/images/editorial/women-midnight-wave.jpg",
    links: [
      { label: "All women", href: "/shop/women" },
      { label: "Dresses", href: "/shop/dresses" },
      { label: "Caftans", href: "/shop/caftans" },
      { label: "Two-piece sets", href: "/shop/sets" },
      { label: "Jumpsuits", href: "/shop/jumpsuits" },
      { label: "Evening", href: "/shop/evening" },
      { label: "Skirts and trousers", href: "/shop/womens-bottoms" },
      { label: "Outerwear", href: "/shop/womens-outerwear" },
    ],
  },
  {
    label: "Men",
    href: "/shop/men",
    image: "/images/editorial/men.jpg",
    links: [
      { label: "All men", href: "/shop/men" },
      { label: "Tailoring", href: "/shop/tailoring" },
      { label: "Shirts and knits", href: "/shop/mens-tops" },
      { label: "Outerwear", href: "/shop/mens-outerwear" },
    ],
  },
  { label: "Our story", href: "/our-story" },
];

export const footerNav = [
  {
    title: "Shop",
    links: [
      { label: "New in", href: "/shop/new" },
      { label: "Women", href: "/shop/women" },
      { label: "Men", href: "/shop/men" },
      { label: "Evening", href: "/shop/evening" },
      { label: "Everything", href: "/shop" },
    ],
  },
  {
    title: "Mayen",
    links: [
      { label: "Our story", href: "/our-story" },
      { label: "Contact", href: "/contact" },
      { label: "Saved pieces", href: "/saved" },
    ],
  },
  {
    title: "Client care",
    links: [
      { label: "Shipping", href: "/info/shipping" },
      { label: "Returns", href: "/info/returns" },
      { label: "Size guide", href: "/info/size-guide" },
      { label: "Garment care", href: "/info/garment-care" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/info/privacy" },
      { label: "Terms", href: "/info/terms" },
    ],
  },
];

/** Policy pages. `todo` lists what needs deciding before launch. */
export const infoPages: Record<string, { title: string; todo: string[] }> = {
  shipping: {
    title: "Shipping",
    todo: ["Where you ship", "Delivery times", "Shipping costs", "Duties and taxes"],
  },
  returns: {
    title: "Returns",
    todo: ["Return window", "Condition of returned items", "Refunds and exchanges", "How to start a return"],
  },
  "size-guide": {
    title: "Size guide",
    todo: ["Women's measurements", "Men's measurements", "How to measure", "Fit notes"],
  },
  "garment-care": {
    title: "Garment care",
    todo: ["Wool and outerwear", "Silk and evening wear", "Denim and cotton", "Repairs"],
  },
  privacy: {
    title: "Privacy",
    todo: ["What data you collect", "How it is used", "Cookies", "How to request deletion"],
  },
  terms: {
    title: "Terms",
    todo: ["Orders and pricing", "Payment", "Liability", "Governing law"],
  },
};
