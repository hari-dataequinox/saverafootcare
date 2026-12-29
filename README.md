# Savera Footwear

Brand website and product catalog (Phase 1). No cart or checkout.

## Stack

Copied from the organization Next.js template ([shetalks-customer-web](../shetalks-customer-web)):

- Next.js 16.2 (App Router; 16.2.6 for Payload peer range) + React 19 + TypeScript
- Tailwind CSS v4 with `@theme inline` tokens
- ESLint `eslint-config-next` + Vitest

Added for this product (documented deviations):

- `"type": "module"` and Payload CMS 3 in the same Next.js app
- PostgreSQL via Docker (or SQLite locally when Docker ports are unavailable)
- DM Sans instead of Gilroy
- No PWA / Redux / auth app shell

## Setup

```bash
cp .env.example .env
# Optional Postgres (otherwise SQLite file ./savera.db is used):
# docker compose up -d postgres
npm install
npm run generate:types
npm run generate:importmap
npm run seed
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- CMS: [http://localhost:3000/admin](http://localhost:3000/admin)  
  Default login: `admin@savera.local` / `admin`

## Scripts

- `npm run dev` — Turbopack dev server
- `npm run build` — production build
- `npm test` — Vitest
- `npm run lint` — ESLint
- `npm run seed` — catalog + homepage content
- `npm run seed:homepage` — refresh homepage blocks only

## Homepage hero slider variants

Two hero layouts are available:

| Variant | Description |
|---------|-------------|
| **classic** (v1) | Rounded split card with stats row |
| **immersive** (v2) | Full-bleed layout, glass highlight chips, seamless page blend |

**Switch in CMS:** Homepage → Hero block → **Variant**

**Switch via env** (overrides CMS):

```bash
NEXT_PUBLIC_HERO_VARIANT=classic   # back to v1
NEXT_PUBLIC_HERO_VARIANT=immersive # force v2
```

Restart `npm run dev` after changing env vars.

## Routes

`/`, `/collections`, `/men`, `/women`, `/kids`, `/products/[slug]`, `/seasonal`, `/our-story`, `/search`, `/wishlist`, `/stores`

## Environment

| Variable | Purpose |
|----------|---------|
| `DATABASE_URI` | Postgres connection string |
| `PAYLOAD_SECRET` | CMS secret |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin |
| `PREVIEW_SECRET` | Draft preview + revalidate |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 (loads after cookie consent) |
| `S3_*` | Optional object storage for media |
