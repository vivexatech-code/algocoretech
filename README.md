# AlgoCore Tech

Premium Digital Development & Technology Partner website built with Next.js, TypeScript, Tailwind CSS, Firebase, and Cloudinary.

## Positioning

AlgoCore Tech is presented as a **digital development and technology partner** — helping clients from idea through planning, design, development, launch, SEO, marketing, optimization, security, maintenance, and growth.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Firebase (form submissions)
- Cloudinary (optimized images)
- Framer Motion
- Lucide React
- Zod

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Configure `.env.local` using `.env.example`:

- Firebase public config (`NEXT_PUBLIC_FIREBASE_*`)
- Cloudinary cloud name (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`)
- Site URL (`NEXT_PUBLIC_SITE_URL`)

Without Firebase credentials, contact/quote/newsletter forms still validate and return success in local mode (submissions are logged, not persisted). Without Cloudinary, image components render premium visual placeholders.

## Customize company content

Update centralized data files under `src/data/`:

| File | Purpose |
|------|---------|
| `company.ts` | Name, contact, social, CTAs |
| `services.ts` | Service categories + detail pages |
| `portfolio.ts` | Portfolio projects |
| `caseStudies.ts` | Case studies |
| `testimonials.ts` | Reviews (placeholders until approved) |
| `faqs.ts` | FAQ content |
| `technologies.ts` | Supported technologies |
| `industries.ts` | Industries |
| `trust.ts` | Trust metrics (placeholders until verified) |
| `resources.ts` | Articles/guides |
| `navigation.ts` | Nav/footer links |

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # start production server
npm run lint     # ESLint
```

## Project structure

```
src/
  app/           # Routes, API, SEO (sitemap/robots)
  components/    # Layout, hero, sections, forms, UI
  data/          # Content configuration
  lib/           # Firebase, Cloudinary, SEO, utils
  types/         # Shared TypeScript types
```

## Production checklist

1. Replace placeholder contact details in `src/data/company.ts`
2. Replace trust metrics and testimonials with verified data
3. Configure Firebase and Cloudinary environment variables
4. Upload portfolio/case study images to Cloudinary
5. Review privacy/terms copy with legal counsel
6. Set `NEXT_PUBLIC_SITE_URL` to the production domain
7. Run `npm run build` and deploy
