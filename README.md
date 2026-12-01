# Beverage & Bar — Headless Publishing Platform

A multilingual editorial publishing platform built with **Next.js App Router** (React 19, TypeScript, Tailwind CSS v4) and **Strapi 5** as a headless CMS. Supports English (`LTR`) and Arabic (`RTL`), dynamic SEO metadata, draft preview mode, and tag-based on-demand cache revalidation.

## Project Structure

```text
publishing-platform/
├── backend/              # Strapi 5 CMS (schemas, i18n, SQLite config, CORS)
│   ├── config/
│   └── src/api/          # article, category, author, page content types
└── frontend/             # Next.js App Router storefront
    ├── src/
    │   ├── app/[locale]/ # Localized routes (home, articles, categories, search)
    │   ├── app/api/      # Draft preview & Strapi webhook revalidation routes
    │   ├── components/   # Editorial UI components
    │   ├── lib/          # Strapi client, dictionaries, seed fallback data
    │   └── proxy.ts      # Locale detection & routing middleware
    └── tests/
```

## Key Features

- **Multilingual & RTL Routing**: Middleware (`src/proxy.ts`) detects preferred locale via cookie or `Accept-Language` and routes between `/en` (`LTR`) and `/ar` (`RTL`) with localized typography (`Playfair Display` and `Amiri`).
- **Server Components & Caching**: Pages fetch content on the server using Next.js `fetch` caching (`revalidate: 60` + `articles` cache tags) with automatic fallback to local seed data if the CMS is offline.
- **On-Demand Revalidation**: `POST /api/revalidate` validates a bearer token from Strapi webhooks and invalidates `articles` tags and localized article paths.
- **Draft Preview Mode**: `GET /api/preview` verifies a preview secret, enables Next.js `draftMode()`, and fetches unpublished entries (`publicationState=preview`) with an exit banner (`GET /api/exit-preview`).
- **Dynamic SEO**: `generateMetadata` outputs per-article titles, descriptions, canonical URLs, `hreflang` alternates, Open Graph, and Twitter Card tags.
- **Resilient UX**: Route-level `loading.tsx` skeletons, `error.tsx` recovery boundary, and localized `not-found.tsx`.

## Getting Started

### 1. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (redirects to `/en` or `/ar`).

To run verification tests and production build:

```bash
npm test
npm run build
```

### 2. Backend (Strapi 5)

```bash
cd backend
cp .env.example .env
npm install
npm run develop
```

Strapi admin runs at `http://localhost:1337/admin`. Once your content types are populated:
1. Enable public `find` / `findOne` permissions (or create a Read-Only API Token and place it in `frontend/.env.local` as `STRAPI_API_TOKEN`).
2. Configure a Strapi Webhook pointing to `http://localhost:3000/api/revalidate` with header `Authorization: Bearer <REVALIDATE_SECRET>` to purge cache on publish/update.

## Preview Mode Usage

To test draft mode locally:

```text
http://localhost:3000/api/preview?secret=<PREVIEW_SECRET>&slug=art-of-classic-cocktails-timeless-recipes&locale=en
```
