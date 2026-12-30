import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Categories } from "./collections/Categories";
import { Collections } from "./collections/Collections";
import { Products } from "./collections/Products";
import { ProductVariants } from "./collections/ProductVariants";
import { Campaigns } from "./collections/Campaigns";
import { Stores } from "./collections/Stores";
import { NewsletterSignups } from "./collections/NewsletterSignups";
import { ProductInterests } from "./collections/ProductInterests";
import { Enquiries } from "./collections/Enquiries";
import { Header } from "./globals/Header";
import { Footer } from "./globals/Footer";
import { WebsiteSettings } from "./globals/WebsiteSettings";
import { SeoDefaults } from "./globals/SeoDefaults";
import { Homepage } from "./globals/Homepage";
import { OurStory } from "./globals/OurStory";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const databaseUri = process.env.DATABASE_URI || "file:./savera.db";

function databaseAdapter() {
  if (databaseUri.startsWith("postgres")) {
    return postgresAdapter({
      pool: { connectionString: databaseUri },
    });
  }
  return sqliteAdapter({
    client: { url: databaseUri },
  });
}

const s3Enabled = Boolean(process.env.S3_BUCKET);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " — Savera",
    },
  },
  collections: [
    Users,
    Media,
    Categories,
    Collections,
    Products,
    ProductVariants,
    Campaigns,
    Stores,
    NewsletterSignups,
    ProductInterests,
    Enquiries,
  ],
  globals: [WebsiteSettings, Header, Footer, SeoDefaults, Homepage, OurStory],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "dev-secret",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: databaseAdapter(),
  sharp,
  plugins: [
    seoPlugin({
      collections: ["products", "categories", "collections", "campaigns"],
      globals: ["homepage", "our-story"],
      uploadsCollection: "media",
      generateTitle: ({ doc }) =>
        (doc as { name?: string; title?: string }).name ||
        (doc as { title?: string }).title ||
        "Savera Footwear",
      generateURL: ({ doc, collectionSlug, globalSlug }) => {
        const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
        const slug = (doc as { slug?: string }).slug;
        if (globalSlug === "homepage") return base;
        if (globalSlug === "our-story") return `${base}/our-story`;
        if (!slug) return base;
        if (collectionSlug === "products") return `${base}/products/${slug}`;
        if (collectionSlug === "categories") return `${base}/collections/${slug}`;
        if (collectionSlug === "collections") return `${base}/collections/${slug}`;
        if (collectionSlug === "campaigns") return `${base}/seasonal/${slug}`;
        return base;
      },
    }),
    redirectsPlugin({
      collections: ["products", "categories", "collections", "campaigns"],
    }),
    ...(s3Enabled
      ? [
          s3Storage({
            collections: { media: true },
            bucket: process.env.S3_BUCKET as string,
            signedDownloads: true,
            config: {
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
              },
              region: process.env.S3_REGION,
              endpoint: process.env.S3_ENDPOINT,
              forcePathStyle: true,
            },
          }),
        ]
      : []),
  ],
});
