// @ts-nocheck — seed script talks to generated Payload types loosely
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPayload } from "payload";
import config from "../payload.config";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const seedDir = path.resolve(dirname, "../../public/seed");
const refreshImages = process.argv.includes("--refresh-images");
const refreshHomepage = process.argv.includes("--refresh-homepage");
const refreshContent = process.argv.includes("--refresh-content");
const onlySku = process.argv.find((arg) => arg.startsWith("--sku="))?.slice(6);

const PARTNER_BRANDS = [
  "VKC",
  "Odyssia",
  "Pelabo",
  "Win Heels",
  "Mark",
  "Nexo",
  "Cubix",
  "Xpania",
  "Stylo",
  "Fischer",
];

const STORE_DATA = {
  name: "Savera Footwear — Kozhikode",
  slug: "kozhikode",
  address: "10/278, T.P Building, G.H Road",
  city: "Kozhikode",
  state: "Kerala",
  postalCode: "673004",
  country: "India",
  phone: "+91 98954 18236",
  email: "saverafootwearclt@gmail.com",
  openingHours: "Open daily on G.H Road, Kozhikode.\nCall ahead for festive-hour timings.",
  services: ["Savera own-brand collection", "Multi-brand footwear", "Family footwear"],
  active: true,
};

function partnerBrandRows() {
  return PARTNER_BRANDS.map((name) => ({ name }));
}

function buildRetailPartnersBlock() {
  return {
    blockType: "retailPartners",
    kicker: "VISIT & DISCOVER",
    heading: "Our own collection online. Trusted brands in store.",
    subtitle:
      "Explore Savera footwear here, then visit our Kozhikode showroom for the full range — including leading partner brands for every member of the family.",
    body: "Savera is both a footwear label and a long-standing retail destination on G.H Road. Browse our catalog to discover new silhouettes, or walk in to try styles and shop partner brands in person.",
    brands: partnerBrandRows(),
    highlights: [
      { value: "100%", label: "Facebook recommends" },
      { value: "G.H Road", label: "Kozhikode showroom" },
      { value: "10+", label: "Partner brands" },
    ],
    ctaLabel: "Find our store",
    ctaUrl: "/stores",
    secondaryCtaLabel: "Call +91 98954 18236",
    secondaryCtaUrl: "tel:+919895418236",
  };
}

function packshotPath(sku: string) {
  const dest = path.join(seedDir, `${sku}.png`);
  if (!fs.existsSync(dest)) {
    throw new Error(`Missing packshot ${dest}. Run scripts/process-catalog-images.py first.`);
  }
  return dest;
}

type ProductSeed = {
  name: string;
  sku: string;
  audience: "men" | "women" | "kids";
  productType: string;
  price: number;
  badge?: string;
  rating: number;
  useCases: string[];
  color: string;
  accent: string;
  colors: { name: string; hex: string }[];
  short: string;
  featured?: boolean;
};

const products: ProductSeed[] = [
  { name: "Trail Sandal", sku: "SV-M-TS-01", audience: "men", productType: "sandals", price: 1499, badge: "New", rating: 4.8, useCases: ["outdoor", "monsoon", "daily-wear"], color: "#182633", accent: "#c4a574", colors: [{ name: "Ink", hex: "#182633" }, { name: "Clay", hex: "#b36740" }, { name: "Stone", hex: "#d8d6d0" }], short: "Grippy outdoor sandal with a secure strap system.", featured: true },
  { name: "Urban Slide", sku: "SV-M-US-01", audience: "men", productType: "slides", price: 999, badge: "Everyday", rating: 4.6, useCases: ["daily-wear", "travel", "comfort"], color: "#4a5560", accent: "#e8e4dc", colors: [{ name: "Graphite", hex: "#4a5560" }, { name: "Sand", hex: "#d8d6d0" }], short: "Easy recovery slide for indoor-outdoor days.", featured: true },
  { name: "Classic Loafer", sku: "SV-M-CL-01", audience: "men", productType: "loafers", price: 2199, badge: "Signature", rating: 4.9, useCases: ["office", "occasion"], color: "#3b2a22", accent: "#c9a882", colors: [{ name: "Espresso", hex: "#3b2a22" }, { name: "Tan", hex: "#b36740" }], short: "Polished comfort for everyday formal wear.", featured: true },
  { name: "Terrain Mid", sku: "SV-M-TM-01", audience: "men", productType: "boots", price: 2499, rating: 4.7, useCases: ["outdoor", "monsoon"], color: "#2c3a44", accent: "#8b5a3c", colors: [{ name: "Slate", hex: "#2c3a44" }], short: "A mid-cut for changing weather and rough paths." },
  { name: "Everyday Comfort Sandal", sku: "SV-M-EC-01", audience: "men", productType: "sandals", price: 1299, rating: 4.5, useCases: ["daily-wear", "comfort"], color: "#5c4a3a", accent: "#e2d3c2", colors: [{ name: "Oak", hex: "#5c4a3a" }], short: "Cushioned contact for all-day errands." },
  { name: "Grace Wedge", sku: "SV-W-GW-01", audience: "women", productType: "wedges", price: 1799, badge: "Trending", rating: 4.7, useCases: ["occasion", "daily-wear"], color: "#c9a38a", accent: "#8b4a3a", colors: [{ name: "Blush", hex: "#c9a38a" }, { name: "Ink", hex: "#182633" }], short: "Elevated silhouette that still prioritizes ease.", featured: true },
  { name: "Willow Sandal", sku: "SV-W-WS-01", audience: "women", productType: "sandals", price: 1399, rating: 4.6, useCases: ["daily-wear", "travel"], color: "#d4c4b0", accent: "#6b4a3a", colors: [{ name: "Ivory", hex: "#d4c4b0" }], short: "Open, light and easy to wear through warm days." },
  { name: "Everyday Flat", sku: "SV-W-EF-01", audience: "women", productType: "flats", price: 1599, rating: 4.8, useCases: ["office", "daily-wear", "comfort"], color: "#2a2420", accent: "#d8c2a8", colors: [{ name: "Noir", hex: "#2a2420" }], short: "A flexible flat for long indoor hours." },
  { name: "Comfort Slide", sku: "SV-W-CS-01", audience: "women", productType: "slides", price: 899, rating: 4.4, useCases: ["comfort", "travel"], color: "#e7d5c8", accent: "#c06a4a", colors: [{ name: "Rose", hex: "#e7d5c8" }], short: "Soft recovery slide with a quiet profile." },
  { name: "Occasion Sandal", sku: "SV-W-OS-01", audience: "women", productType: "sandals", price: 1899, rating: 4.7, useCases: ["occasion"], color: "#8b3a3a", accent: "#e8c9a8", colors: [{ name: "Wine", hex: "#8b3a3a" }], short: "Refined straps for evenings without stiffness." },
  { name: "Sprint Strap", sku: "SV-K-SS-01", audience: "kids", productType: "sandals", price: 799, badge: "Play", rating: 4.5, useCases: ["school", "daily-wear"], color: "#2f6f7a", accent: "#f3c14b", colors: [{ name: "Aqua", hex: "#2f6f7a" }], short: "Secure straps built for playground pace.", featured: true },
  { name: "Kids Active", sku: "SV-K-KA-01", audience: "kids", productType: "active", price: 999, rating: 4.6, useCases: ["school", "outdoor"], color: "#e4572e", accent: "#1d3557", colors: [{ name: "Volt", hex: "#e4572e" }], short: "Flexible active pair for sports days." },
  { name: "School Sandal", sku: "SV-K-SC-01", audience: "kids", productType: "sandals", price: 749, rating: 4.4, useCases: ["school", "daily-wear"], color: "#1f3a4d", accent: "#c9a227", colors: [{ name: "Navy", hex: "#1f3a4d" }], short: "Uniform-friendly sandal with easy-care straps." },
  { name: "Play Slide", sku: "SV-K-PS-01", audience: "kids", productType: "slides", price: 599, rating: 4.3, useCases: ["comfort", "daily-wear"], color: "#4aa3a8", accent: "#f4d35e", colors: [{ name: "Tide", hex: "#4aa3a8" }], short: "Quick on, quick off, ready for home and park." },
];

async function upsertPackshots(payload, mediaIds = {}) {
  const listed = await payload.find({ collection: "media", limit: 200 });
  for (const p of products) {
    if (onlySku && p.sku !== onlySku) continue;
    const filePath = packshotPath(p.sku);
    const prefix = p.sku.replace(/-\d+$/, "");
    const existing = listed.docs.find((doc) => String(doc.filename || "").startsWith(prefix));
    if (existing) {
      const media = await payload.update({
        collection: "media",
        id: existing.id,
        data: { alt: `${p.name} packshot`, kind: "product-packshot" },
        filePath,
      });
      mediaIds[p.sku] = media.id;
    } else {
      const media = await payload.create({
        collection: "media",
        data: { alt: `${p.name} packshot`, kind: "product-packshot" },
        filePath,
      });
      mediaIds[p.sku] = media.id;
    }
  }
  return mediaIds;
}

function buildHomepageLayout({
  productDocs,
  categoryIds,
  campaigns,
  mediaIds,
}: {
  productDocs: Record<string, string | number>;
  categoryIds: Record<string, string | number>;
  campaigns: { monsoon: string | number; summer: string | number; formal: string | number };
  mediaIds: Record<string, string | number>;
}) {
  const p = (sku: string) => productDocs[sku];
  return [
    {
      blockType: "hero",
      variant: "classic",
      slides: [
        {
          eyebrow: "BUILT FOR EVERY JOURNEY",
          headline: "Step into comfort that keeps moving.",
          supportingText:
            "Discover the Savera footwear collection online, or visit our Kozhikode showroom for trusted multi-brand styles and our own range.",
          ctaLabel: "Explore collection",
          ctaUrl: "/collections",
          secondaryCtaLabel: "Visit our store",
          secondaryCtaUrl: "/stores",
          image: mediaIds["SV-M-TS-01"],
          theme: "peach",
          active: true,
          pills: [
            { title: "All-day ease", subtitle: "Comfort-first design" },
            { title: "Confident grip", subtitle: "Everyday traction" },
          ],
          stats: [
            { value: "Own brand", label: "Savera collection" },
            { value: "10+", label: "partner brands" },
            { value: "G.H Road", label: "Kozhikode store" },
          ],
        },
        {
          eyebrow: "MONSOON EDIT",
          headline: "Made for changing skies.",
          supportingText: "A weather-aware edit focused on secure fits and easy-care materials.",
          ctaLabel: "Monsoon edit",
          ctaUrl: "/seasonal/monsoon-edit",
          image: mediaIds["SV-K-SS-01"],
          theme: "storm",
          active: true,
          pills: [
            { title: "Secure strap systems", subtitle: "Confident fit in changing weather" },
            { title: "Lugged outsole grip", subtitle: "Everyday traction on wet paths" },
          ],
          stats: [
            { value: "Grip", label: "outsole patterns" },
            { value: "Secure", label: "strap systems" },
            { value: "Easy-care", label: "surfaces" },
          ],
        },
        {
          eyebrow: "ELEVATED EVERYDAY",
          headline: "Comfort that looks as good as it feels.",
          supportingText:
            "Refined silhouettes and cushioned contact points — designed for women who move through long days with ease.",
          ctaLabel: "Shop women",
          ctaUrl: "/women",
          secondaryCtaLabel: "View Grace Wedge",
          secondaryCtaUrl: "/products/grace-wedge",
          image: mediaIds["SV-W-GW-01"],
          theme: "rose",
          active: true,
          pills: [
            { title: "Elevated profile", subtitle: "Polished without stiffness" },
            { title: "All-day cushion", subtitle: "Comfort-first footbed" },
          ],
          stats: [
            { value: "Wedges", label: "& sandals" },
            { value: "Office", label: "to occasion" },
            { value: "Blush", label: "& ink tones" },
          ],
        },
        {
          eyebrow: "EVERYDAY FORMAL",
          headline: "Polished without stiffness.",
          supportingText:
            "Refined loafers and formal silhouettes that stay flexible from the first step to the last meeting.",
          ctaLabel: "Explore formal",
          ctaUrl: "/seasonal/everyday-formal",
          secondaryCtaLabel: "Shop men",
          secondaryCtaUrl: "/men",
          image: mediaIds["SV-M-CL-01"],
          theme: "sand",
          active: true,
          pills: [
            { title: "Flexible upper", subtitle: "Moves with your stride" },
            { title: "Signature finish", subtitle: "Espresso & tan leathers" },
          ],
          stats: [
            { value: "Office", label: "ready pairs" },
            { value: "4.9", label: "avg. rating" },
            { value: "Loafers", label: "& formals" },
          ],
        },
        {
          eyebrow: "PLAY READY",
          headline: "Built for playground pace.",
          supportingText:
            "Secure straps, durable outsoles and flexible fits — footwear that keeps up with school days and sports afternoons.",
          ctaLabel: "Shop kids",
          ctaUrl: "/kids",
          secondaryCtaLabel: "View kids range",
          secondaryCtaUrl: "/collections/kids",
          image: mediaIds["SV-K-KA-01"],
          theme: "mint",
          active: true,
          pills: [
            { title: "Secure fit", subtitle: "Strap systems that stay put" },
            { title: "Active grip", subtitle: "Built for sports days" },
          ],
          stats: [
            { value: "School", label: "friendly" },
            { value: "Active", label: "& sandals" },
            { value: "Durable", label: "materials" },
          ],
        },
      ],
    },
    {
      blockType: "categoryGrid",
      kicker: "FIND YOUR PAIR",
      heading: "Footwear for the way life actually moves.",
      subtitle: "Browse by who it is for, then narrow by style, occasion and comfort needs.",
      viewAllLabel: "View all",
      viewAllUrl: "/collections",
      categories: Object.values(categoryIds),
    },
    {
      blockType: "seasonalBanner",
      campaigns: [campaigns.monsoon, campaigns.summer, campaigns.formal],
    },
    {
      blockType: "trendingSpotlight",
      kicker: "IN THE SPOTLIGHT",
      heading: "Pairs people are reaching for right now",
      subtitle: "A spotlight on the catalog styles getting the most attention this season.",
      spotlightProduct: p("SV-M-TS-01"),
      products: [p("SV-M-US-01"), p("SV-M-CL-01"), p("SV-W-GW-01"), p("SV-K-SS-01")].filter(Boolean),
    },
    {
      blockType: "craftHighlights",
      kicker: "CRAFT & COMFORT",
      heading: "Built for real movement, finished with care",
      subtitle: "Materials, grip and fit choices that show up in every Savera silhouette.",
      highlights: [
        {
          title: "Confident outdoor grip",
          body: "Lugged outsoles and secure strap systems for changing terrain.",
          image: mediaIds["SV-M-TS-01"],
          theme: "outdoor",
          span: "wide",
        },
        {
          title: "Elevated everyday ease",
          body: "Refined profiles that stay comfortable from morning to evening.",
          image: mediaIds["SV-W-GW-01"],
          theme: "everyday",
          span: "compact",
        },
        {
          title: "Weather-ready support",
          body: "Mid-cut coverage and practical materials for shifting skies.",
          image: mediaIds["SV-M-TM-01"],
          theme: "weather",
          span: "standard",
        },
        {
          title: "Flexible indoor comfort",
          body: "Soft contact points designed for long hours on your feet.",
          image: mediaIds["SV-W-EF-01"],
          theme: "indoor",
          span: "standard",
        },
        {
          title: "Playground-ready durability",
          body: "Secure fits and easy-care surfaces for active days.",
          image: mediaIds["SV-K-KA-01"],
          theme: "play",
          span: "standard",
        },
      ],
    },
    {
      blockType: "styleCarousel",
      kicker: "FIND YOUR RHYTHM",
      heading: "Pick the pair that matches your day",
      subtitle: "From open sandals to polished loafers — explore footwear built for different moods and moments.",
      products: [
        p("SV-W-WS-01"),
        p("SV-W-CS-01"),
        p("SV-W-OS-01"),
        p("SV-M-EC-01"),
        p("SV-K-PS-01"),
      ].filter(Boolean),
    },
    {
      blockType: "featuredProducts",
      kicker: "CURATED RANGE",
      heading: "Featured footwear",
      subtitle: "Signature Savera styles — browse the collection online, then visit our store to try them on.",
      tabs: [
        { label: "All", audience: "all" },
        { label: "Men", audience: "men" },
        { label: "Women", audience: "women" },
        { label: "Kids", audience: "kids" },
        { label: "Sandals", productType: "sandals" },
        { label: "Casual", productType: "casual" },
      ],
      products: Object.values(productDocs).slice(0, 8),
    },
    buildRetailPartnersBlock(),
    {
      blockType: "brandStory",
      kicker: "WHY SAVERA",
      heading: "Comfort is not an extra. It is the starting point.",
      body: "Every range is organized around fit, flexibility, materials and how the product needs to perform in real everyday conditions.",
      image: mediaIds["SV-M-TS-01"],
      features: [
        { index: "01", title: "Cushioned contact", body: "Soft underfoot structures for daily wear." },
        { index: "02", title: "Flexible movement", body: "Construction that follows natural motion." },
        { index: "03", title: "Confident traction", body: "Outsole patterns selected by use case." },
        { index: "04", title: "Practical materials", body: "Easy-care surfaces suited to repeated wear." },
      ],
      miniCards: [
        { title: "Flexible fit", subtitle: "Moves naturally" },
        { title: "Daily comfort", subtitle: "Cushioned contact" },
      ],
    },
    {
      blockType: "seasonalGrid",
      kicker: "SEASONAL UPDATES",
      heading: "Fresh stories for the current moment.",
      subtitle: "Campaign blocks are fully managed through Payload CMS.",
      campaigns: [campaigns.monsoon, campaigns.summer, campaigns.formal],
    },
  ];
}

async function refreshBrandContent(payload) {
  const stores = await payload.find({ collection: "stores", limit: 20 });
  const kozhikode = stores.docs.find((s) => s.slug === "kozhikode");
  const legacy = stores.docs.find((s) => s.slug === "kochi");

  if (kozhikode) {
    await payload.update({ collection: "stores", id: kozhikode.id, data: STORE_DATA });
  } else {
    await payload.create({ collection: "stores", data: STORE_DATA });
  }
  if (legacy && legacy.slug !== "kozhikode") {
    await payload.delete({ collection: "stores", id: legacy.id });
  }

  await payload.updateGlobal({
    slug: "website-settings",
    data: {
      siteName: "Savera Footwear",
      tagline: "Own-brand comfort. Trusted retail on G.H Road, Kozhikode.",
      contactEmail: "saverafootwearclt@gmail.com",
      contactPhone: "+91 98954 18236",
      currency: "INR",
      defaultCtaMode: "FIND_STORE",
    },
  });

  await payload.updateGlobal({
    slug: "seo-defaults",
    data: {
      defaultTitle: "Savera Footwear",
      titleTemplate: "%s | Savera Footwear",
      defaultDescription:
        "Explore the Savera footwear collection and visit our Kozhikode showroom for trusted multi-brand styles on G.H Road.",
    },
  });

  await payload.updateGlobal({
    slug: "header",
    data: {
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
    },
  });

  await payload.updateGlobal({
    slug: "footer",
    data: {
      brandSummary:
        "Savera Footwear brings together an own-brand collection and a trusted Kozhikode retail showroom on G.H Road — comfort footwear for every generation.",
      newsletterEyebrow: "STAY IN THE LOOP",
      newsletterHeading: "New Savera styles, seasonal edits and store updates.",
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
            { label: "Privacy", url: "/privacy" },
            { label: "Terms", url: "/terms" },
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
    },
  });

  const productRes = await payload.find({ collection: "products", limit: 1, depth: 1 });
  const primaryImage = productRes.docs[0]?.primaryImage;
  const heroImage =
    primaryImage && typeof primaryImage === "object" && "id" in primaryImage
      ? primaryImage.id
      : primaryImage;

  await payload.updateGlobal({
    slug: "our-story",
    data: {
      eyebrow: "OUR STORY",
      headline: "Own-brand comfort. Retail trust built over years.",
      intro:
        "Savera is both a footwear label and one of Kozhikode’s leading footwear destinations on G.H Road. We design our own collection for everyday movement — and our showroom brings together trusted partner brands for men, women and kids.",
      heroImage,
      values: [
        { index: "01", title: "Savera collection", body: "Own-brand silhouettes built around fit, flexibility and real-world wear." },
        { index: "02", title: "Retail heritage", body: "A trusted G.H Road destination for families choosing footwear in person." },
        { index: "03", title: "Partner brands", body: "Leading names including VKC, Odyssia, Pelabo, Win Heels and more in store." },
        { index: "04", title: "Every generation", body: "Styles for men, women and kids — online discovery and in-store try-on." },
      ],
      splitHeading: "A complete Savera collection, designed to stay useful.",
      splitBody:
        "From monsoon-ready sandals to polished loafers, the Savera catalog is organized around how people actually move through their day — with store try-on available on G.H Road.",
      splitImage: heroImage,
      splitCtaLabel: "Explore the collection",
      splitCtaUrl: "/collections",
      retailHeading: "Visit us for partner brands and in-store guidance.",
      retailBody:
        "Walk into our Kozhikode showroom to compare fits, explore partner-brand shelves and shop the Savera range with the team that knows footwear best.",
      partnerBrands: partnerBrandRows(),
      _status: "published",
    },
  });
}

async function refreshHomepageFromDb(payload) {
  const productRes = await payload.find({ collection: "products", limit: 50, depth: 1 });
  const productDocs: Record<string, string | number> = {};
  const mediaIds: Record<string, string | number> = {};
  for (const doc of productRes.docs) {
    if (!doc.sku) continue;
    const sku = String(doc.sku);
    productDocs[sku] = doc.id;
    const image = doc.primaryImage;
    if (image && typeof image === "object" && "id" in image) {
      mediaIds[sku] = image.id as string | number;
    } else if (image) {
      mediaIds[sku] = image as string | number;
    }
  }

  const categoryRes = await payload.find({ collection: "categories", limit: 20 });
  const categoryIds: Record<string, string | number> = {};
  for (const doc of categoryRes.docs) {
    if (doc.slug) categoryIds[String(doc.slug)] = doc.id;
  }

  const campaignRes = await payload.find({ collection: "campaigns", limit: 10 });
  const bySlug = Object.fromEntries(campaignRes.docs.map((c) => [c.slug, c.id]));

  await payload.updateGlobal({
    slug: "homepage",
    data: {
      layout: buildHomepageLayout({
        productDocs,
        categoryIds,
        campaigns: {
          monsoon: bySlug["monsoon-edit"],
          summer: bySlug["warm-weather"],
          formal: bySlug["everyday-formal"],
        },
        mediaIds,
      }),
      _status: "published",
    },
  });
}

async function run() {
  const payload = await getPayload({ config });

  if (refreshHomepage) {
    await refreshHomepageFromDb(payload);
    console.log("Homepage layout refreshed.");
    process.exit(0);
  }

  if (refreshContent) {
    await refreshBrandContent(payload);
    await refreshHomepageFromDb(payload);
    console.log("Brand content and homepage refreshed.");
    process.exit(0);
  }

  const already = await payload.find({ collection: "products", limit: 1 });
  if (already.totalDocs > 0 && refreshImages) {
    await upsertPackshots(payload);
    console.log("Catalog packshots refreshed.");
    process.exit(0);
  }
  if (already.totalDocs > 0) {
    console.log("Catalog already seeded. Skipping. Use --refresh-images to replace packshots.");
    process.exit(0);
  }

  const existing = await payload.find({ collection: "users", limit: 1 });
  if (existing.totalDocs === 0) {
    await payload.create({
      collection: "users",
      data: {
        email: process.env.PAYLOAD_ADMIN_EMAIL || "admin@savera.local",
        password: process.env.PAYLOAD_ADMIN_PASSWORD || "admin",
        role: "super-admin",
        name: "Savera Admin",
      },
    });
  }

  const mediaIds: Record<string, string | number> = await upsertPackshots(payload);

  const catDefs = [
    { name: "Men", slug: "men", audience: "men", subtitle: "Built for daily movement", theme: "blue", sku: "SV-M-TS-01" },
    { name: "Women", slug: "women", audience: "women", subtitle: "Comfort with an elevated finish", theme: "rose", sku: "SV-W-GW-01" },
    { name: "Kids", slug: "kids", audience: "kids", subtitle: "Flexible, playful and durable", theme: "mint", sku: "SV-K-SS-01" },
    { name: "Casual", slug: "casual", audience: "unisex", subtitle: "Easy pairs for everyday life", theme: "sand", sku: "SV-M-US-01" },
  ] as const;

  const categoryIds: Record<string, string | number> = {};
  for (const [i, c] of catDefs.entries()) {
    const created = await payload.create({
      collection: "categories",
      data: {
        name: c.name,
        slug: c.slug,
        audience: c.audience,
        subtitle: c.subtitle,
        theme: c.theme,
        cardImage: mediaIds[c.sku],
        heroImage: mediaIds[c.sku],
        isActive: true,
        sortOrder: i,
      } as never,
    });
    categoryIds[c.slug] = created.id;
  }

  const monsoon = await payload.create({
    collection: "collections",
    data: {
      name: "Monsoon Edit",
      slug: "monsoon-edit",
      eyebrow: "SEASON 01",
      headline: "Made for changing skies.",
      description: "Secure fits, confident grip and easy-care materials.",
      heroImage: mediaIds["SV-M-TS-01"],
      isActive: true,
    },
  });

  const productDocs: Record<string, string | number> = {};
  for (const p of products) {
    const catKey = p.audience === "men" ? "men" : p.audience === "women" ? "women" : "kids";
    const created = await payload.create({
      collection: "products",
      data: {
        name: p.name,
        slug: p.name.toLowerCase().replace(/\s+/g, "-"),
        sku: p.sku,
        status: "catalog",
        shortDescription: p.short,
        description: `${p.short} Designed in the Savera comfort system with practical materials and a stable stride.`,
        audience: p.audience,
        productType: p.productType,
        categories: [categoryIds[catKey]],
        collections: p.useCases.includes("monsoon") ? [monsoon.id] : [],
        primaryImage: mediaIds[p.sku],
        images: [{ image: mediaIds[p.sku] }],
        displayPrice: p.price,
        currency: "INR",
        colors: p.colors,
        sizes: [{ label: "6" }, { label: "7" }, { label: "8" }, { label: "9" }, { label: "10" }],
        features: [
          { label: "Cushioned contact" },
          { label: "Flexible movement" },
          { label: "Easy-care materials" },
        ],
        materials: "Synthetic upper, cushioned footbed, rubber outsole.",
        careInstructions: "Wipe clean. Air dry away from direct heat.",
        useCases: p.useCases,
        badge: p.badge,
        rating: p.rating,
        isFeatured: Boolean(p.featured),
        commerce: { ctaMode: "FIND_STORE" },
        _status: "published",
      } as never,
    });
    productDocs[p.sku] = created.id;

    await payload.create({
      collection: "product-variants",
      data: {
        product: created.id,
        sku: `${p.sku}-8`,
        color: p.colors[0].name,
        size: "8",
        price: p.price,
        status: "catalog",
      },
    });
  }

  const monsoonCampaign = await payload.create({
    collection: "campaigns",
    data: {
      title: "Monsoon Edit",
      slug: "monsoon-edit",
      campaignType: "seasonal",
      eyebrow: "SEASON 01 / MONSOON",
      headline: "Made for changing skies.",
      body: "A weather-aware edit focused on secure fits, confident grip and easy-care materials.",
      desktopImage: mediaIds["SV-M-TS-01"],
      ctaLabel: "Explore the edit",
      ctaDestination: "/seasonal/monsoon-edit",
      theme: "navy",
      active: true,
      priority: 3,
      _status: "published",
    },
  });
  const summer = await payload.create({
    collection: "campaigns",
    data: {
      title: "Warm weather",
      slug: "warm-weather",
      campaignType: "seasonal",
      eyebrow: "WARM WEATHER",
      headline: "Light days, easy comfort",
      body: "Open silhouettes and fresh materials designed for warmer days.",
      desktopImage: mediaIds["SV-W-WS-01"],
      ctaLabel: "Explore",
      ctaDestination: "/seasonal/warm-weather",
      theme: "aqua",
      active: true,
      priority: 2,
      _status: "published",
    },
  });
  const formal = await payload.create({
    collection: "campaigns",
    data: {
      title: "Everyday formal",
      slug: "everyday-formal",
      campaignType: "seasonal",
      eyebrow: "EVERYDAY FORMAL",
      headline: "Polished without stiffness",
      body: "Refined silhouettes that still prioritize flexible comfort.",
      desktopImage: mediaIds["SV-M-CL-01"],
      ctaLabel: "Explore",
      ctaDestination: "/seasonal/everyday-formal",
      theme: "sand",
      active: true,
      priority: 1,
      _status: "published",
    },
  });

  await payload.create({
    collection: "stores",
    data: STORE_DATA,
  });

  await payload.updateGlobal({
    slug: "website-settings",
    data: {
      siteName: "Savera Footwear",
      tagline: "Own-brand comfort. Trusted retail on G.H Road, Kozhikode.",
      contactEmail: "saverafootwearclt@gmail.com",
      contactPhone: "+91 98954 18236",
      currency: "INR",
      defaultCtaMode: "FIND_STORE",
    },
  });

  await payload.updateGlobal({
    slug: "seo-defaults",
    data: {
      defaultTitle: "Savera Footwear",
      titleTemplate: "%s | Savera Footwear",
      defaultDescription:
        "Explore the Savera footwear collection and visit our Kozhikode showroom for trusted multi-brand styles on G.H Road.",
    },
  });

  await payload.updateGlobal({
    slug: "header",
    data: {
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
    },
  });

  await payload.updateGlobal({
    slug: "footer",
    data: {
      brandSummary:
        "Savera Footwear brings together an own-brand collection and a trusted Kozhikode retail showroom on G.H Road — comfort footwear for every generation.",
      newsletterEyebrow: "STAY IN THE LOOP",
      newsletterHeading: "New Savera styles, seasonal edits and store updates.",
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
            { label: "Privacy", url: "/privacy" },
            { label: "Terms", url: "/terms" },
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
    },
  });

  await payload.updateGlobal({
    slug: "our-story",
    data: {
      eyebrow: "OUR STORY",
      headline: "Own-brand comfort. Retail trust built over years.",
      intro:
        "Savera is both a footwear label and one of Kozhikode’s leading footwear destinations on G.H Road. We design our own collection for everyday movement — and our showroom brings together trusted partner brands for men, women and kids.",
      heroImage: mediaIds["SV-M-TS-01"],
      values: [
        { index: "01", title: "Savera collection", body: "Own-brand silhouettes built around fit, flexibility and real-world wear." },
        { index: "02", title: "Retail heritage", body: "A trusted G.H Road destination for families choosing footwear in person." },
        { index: "03", title: "Partner brands", body: "Leading names including VKC, Odyssia, Pelabo, Win Heels and more in store." },
        { index: "04", title: "Every generation", body: "Styles for men, women and kids — online discovery and in-store try-on." },
      ],
      splitHeading: "A complete Savera collection, designed to stay useful.",
      splitBody:
        "From monsoon-ready sandals to polished loafers, the Savera catalog is organized around how people actually move through their day — with store try-on available on G.H Road.",
      splitImage: mediaIds["SV-M-CL-01"],
      splitCtaLabel: "Explore the collection",
      splitCtaUrl: "/collections",
      retailHeading: "Visit us for partner brands and in-store guidance.",
      retailBody:
        "Walk into our Kozhikode showroom to compare fits, explore partner-brand shelves and shop the Savera range with the team that knows footwear best.",
      partnerBrands: partnerBrandRows(),
      _status: "published",
    },
  });

  await payload.updateGlobal({
    slug: "homepage",
    data: {
      layout: buildHomepageLayout({
        productDocs,
        categoryIds,
        campaigns: {
          monsoon: monsoonCampaign.id,
          summer: summer.id,
          formal: formal.id,
        },
        mediaIds,
      }),
      _status: "published",
    },
  });

  console.log("Seed complete. Admin:", process.env.PAYLOAD_ADMIN_EMAIL || "admin@savera.local");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
