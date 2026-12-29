import type { HeaderData, FooterData } from "@/types/catalog";

export const DEFAULT_HEADER: HeaderData = {
  navItems: [
    { label: "Collections", url: "/collections" },
    { label: "Men", url: "/men" },
    { label: "Women", url: "/women" },
    { label: "Kids", url: "/kids" },
    { label: "Seasonal", url: "/seasonal" },
    { label: "Stores", url: "/stores" },
    { label: "Our Story", url: "/our-story" },
  ],
  showSearch: true,
  showWishlist: true,
};

export const DEFAULT_FOOTER: FooterData = {
  brandSummary:
    "Savera Footwear brings together an own-brand collection and a trusted Kozhikode retail showroom on G.H Road — comfort footwear for every generation.",
  newsletterEyebrow: "STAY IN THE LOOP",
  newsletterHeading: "New collections, seasonal edits and store updates.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Collections", url: "/collections" },
        { label: "Men", url: "/men" },
        { label: "Women", url: "/women" },
        { label: "Kids", url: "/kids" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Our story", url: "/our-story" },
        { label: "Stores", url: "/stores" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Size guide", url: "/our-story" },
        { label: "FAQ", url: "/our-story" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Facebook", url: "https://www.facebook.com/saverafootwearclt/" },
        { label: "Email us", url: "mailto:saverafootwearclt@gmail.com" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy", url: "/privacy" },
    { label: "Terms", url: "/terms" },
  ],
  socialLinks: [{ label: "Facebook", url: "https://www.facebook.com/saverafootwearclt/" }],
  copyright: "© 2026 Savera Footwear, Kozhikode.",
};
