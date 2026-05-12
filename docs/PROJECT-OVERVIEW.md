# Ziphomz — Project overview

This document describes the **NextjsUI** codebase: what the site is, what is implemented, how it is structured, and how to run or deploy it.

---

## 1. Product summary

**Ziphomz** is an **India property search** marketing UI: home discovery, browse-style listing pages, property calculators, explore/marketing pages, and sell/agent flows. Content is largely **static + mock data** (no live backend API in this repo).

**Default site URL (metadata):** `https://ziphomz.com` — configurable via `NEXT_PUBLIC_SITE_URL`.

---

## 2. Technology stack

| Layer | Choice |
|--------|--------|
| Framework | **Next.js** `16.2.3` (App Router) |
| UI | **React** `19.2.4` |
| Styling | **Tailwind CSS** `4.x` (`@import "tailwindcss"` in `src/app/globals.css`) |
| Fonts | **Figtree** (Google Font, `next/font/google`) |
| Lint | **ESLint** + `eslint-config-next` |
| Output | **Static export** (`output: "export"` in `next.config.mjs`) |

**Implications of static export**

- No server-only APIs or dynamic routes that require a Node server at runtime for this config (unless you change export settings).
- Images use `images.unoptimized: true` (typical for static hosting).

---

## 3. Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, Open Graph, JSON-LD, links. Falls back to `https://ziphomz.com` in code when unset. |

---

## 4. How to run and build

```bash
npm install
npm run dev      # development server
npm run build    # production build (static export → `out/`)
npm run start    # serve production build (when not using static hosting only)
npm run lint     # ESLint
```

**Deploy (Surge):** `npm run deploy:surge` runs `next build` then `npx surge out` (see `package.json`).

---

## 5. Repository layout (high level)

```
src/
  app/                    # Next.js App Router: routes, layouts, global CSS
  features/
    auth/                 # Login/sign-up modal + context
    calculators/          # Mortgage, stamp duty, TDSR, MSR, etc.
    home/                 # Landing page sections, header, footer, nav data
    listings/             # Sale/rent listing UI, filters, mock listings
    marketing/            # Explore grids, marketing copy
    sell/                 # Find agent, mock agents, registration-ID helper
public/                   # favicon, manifest, static assets
docs/                     # This documentation
```

**Shared UI:** `src/components/ui/SectionShell.jsx` (section wrapper pattern).

---

## 6. Global app behaviour

- **`src/app/layout.js`** — Root layout: Figtree font, metadata (title template, OG, manifest, icons), `viewport.themeColor`, `AppProviders`.
- **`src/app/providers.jsx`** — Wraps children with **`AuthModalProvider`** (global auth modal).
- **`src/app/globals.css`** — Tailwind v4 import, CSS variables (`--background`, `--foreground`, `--brand-blue`), `@theme inline` tokens (`background`, `foreground` for Tailwind `bg-background` etc.), base `body` styles.
- **SEO on home:** `src/app/HomeJsonLd.jsx` injects **schema.org** JSON-LD (`WebSite`, `Organization`).

---

## 7. Routes (pages)

Below is a functional map of **`page.js` routes** under `src/app`. Deep links may use hash anchors (e.g. rent page `#finder`).

### 7.1 Core & marketing

| Path | Role |
|------|------|
| `/` | Home: hero, promos, keywords, listings grids, stories, SEO blocks, etc. |
| `/about` | About |
| `/contact` | Contact |
| `/careers` | Careers |
| `/help` | Help |
| `/guides` | Guides |
| `/sitemap` | HTML sitemap-style page |
| `/terms` | Terms |
| `/privacy` | Privacy |
| `/cookies` | Cookies |
| `/find-agent` | Agent discovery / directory entry |

### 7.2 User utilities (UI-level)

| Path | Role |
|------|------|
| `/favourites` | Favourites (UI) |
| `/search-history` | Search history (UI) |

### 7.3 India — property flows

| Path | Role |
|------|------|
| `/india/sale` | Residential sale browse hub |
| `/india/sale/[category]` | Category sale listings (flats, villas, plots, builder floors — see `listingCategoryMeta.js`) |
| `/india/rent` | Residential rent browse hub |
| `/india/rent/[category]` | Category rent listings (incl. rooms / PG) |
| `/india/commercial` | Commercial property area |
| `/india/new-launches` | New launches |
| `/india/listing/[id]` | Single listing detail (dynamic segment) |
| `/india/news` | News |

### 7.4 India — sell

| Path | Role |
|------|------|
| `/india/sell` | Sell hub (cards to tools) |
| `/india/sell/property-value` | Property value / estimation messaging |
| `/india/sell/owner-listings` | Owner listings |
| `/india/sell/advertise` | Advertise with Ziphomz |

### 7.5 India — explore & tools

| Path | Role |
|------|------|
| `/india/explore` | Explore hub |
| `/india/explore/condos` | Apartments / condos explore |
| `/india/explore/neighbourhoods` | Neighbourhoods |

**Calculators hub:** `/india/tools`

| Calculator route | Slug folder |
|------------------|---------------|
| Eligibility | `/india/tools/eligibility-calculator` |
| Stamp duty | `/india/tools/stamp-duty-calculator` |
| TDSR | `/india/tools/tdsr-calculator` |
| MSR | `/india/tools/msr-calculator` |
| Affordability | `/india/tools/affordability-calculator` |
| Mortgage | `/india/tools/mortgage-calculator` |
| Progressive payments | `/india/tools/progressive-payments-calculator` |

Shared calculator UI patterns live under `src/features/calculators/` (e.g. `ToolBreadcrumbs`, `OtherCalculatorsSidebar`, `CalculatorFAQ`, `moneyMath.js`). Navigation list: `src/features/calculators/data/calculatorNav.js`.

---

## 8. Feature modules (what is built)

### 8.1 Home (`features/home`)

- **Components:** header with mega-menu, footer, hero, promo cards, keyword chips, popular new launches, listing grids (exclusive/popular/video), stories, travel/neighbourhood, value banner, app banner, expert block, mobile drawer, logo, section titles, etc.
- **Data:** `homeData.js`, **`siteNav.js`** — full primary nav (Buy, Rent, Sell, …) with dropdown structures and links aligned to `/india/...` routes.

### 8.2 Listings (`features/listings`)

- Browse heroes, result cards, sale/rent results views, filters, pagination, sidebars.
- **Categories** for sale/rent are defined in `listingCategoryMeta.js` (`SALE_CATEGORY_SLUGS`, `RENT_CATEGORY_SLUGS`).
- **Mock data:** `mockSaleListings.js`, `mockRentListings.js` (demo listings, not a live MLS).

### 8.3 Calculators (`features/calculators`)

- Interactive-style tools for affordability, eligibility, mortgage, MSR, TDSR, stamp duty, progressive payments — backed by `moneyMath.js` and per-tool components (`*Tool.jsx`).

### 8.4 Sell & agents (`features/sell`)

- **Find agent** sections, agent cards, **`mockAgents.js`**, **`agentCea.js`** (registration-ID helper logic for display/validation style behaviour).

### 8.5 Marketing / explore (`features/marketing`)

- **ExploreNavGrid**, **`marketingData.js`** for explore hubs and promo grids.

### 8.6 Auth (`features/auth`)

- **AuthModal**, **AuthModalContext**, **AuthModalProvider** — modal-based sign-in/up UX wired globally via `AppProviders`.

---

## 9. Public assets & PWA hints

- **`public/favicon.svg`**, **`public/apple-touch-icon.svg`**, **`src/app/icon.svg`** — icons.
- **`public/site.webmanifest`** — web app manifest (referenced from layout metadata).

---

## 10. Design tokens (CSS)

In `globals.css`, **`:root`** defines:

- `--background` — page background (used with Tailwind `bg-background` where applied).
- `--foreground` — primary text token.
- `--brand-blue` — brand accent reference.

`@theme inline` maps `--color-background` / `--color-foreground` for Tailwind v4 theme integration.

---

## 11. What this project is *not* (by default)

- **No production API** for live listings, auth, or payments in this repository as described above.
- **Mock/demo data** drives many listing and agent UIs.
- **Static export** — deployment targets flat hosting (e.g. Surge, S3, any static host); choose hosting that matches your Next export constraints.

---

## 12. Maintenance notes

- Follow **`AGENTS.md`** / workspace rules: this repo uses a **Next.js version with possible differences** from older docs; check `node_modules/next/dist/docs/` when using bleeding-edge APIs.
- After adding routes, update marketing/nav (`siteNav.js`) and any hub pages so links stay consistent.

---

## 13. Document history

- Created as a **project overview** for onboarding and stakeholders: routes, features, stack, and boundaries (mock vs real backend).

If you extend this doc, add sections for: **API integration plan**, **auth provider**, **analytics**, and **environment-specific URLs**.
