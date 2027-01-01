# ShelNova Labs — Website

Website for **ShelNova Labs Ltd.**, a product studio in Nairobi, Kenya building mobile apps, games, websites and AI tools.

Live at [shelnovalabs.com](https://shelnovalabs.com). Founder portfolio at [shelnovalabs.com/shamolah](https://shelnovalabs.com/shamolah).

## Products

Live on Google Play (developer page "ShelNova Labs"): Sancta, BibleWise, Kadi Classic, PupGrid (Puppy Sudoku), WordNova (Four of a Kind), Wash Rush, Nyimbo za Jeshi la Wokovu (Salvation Army Songs), SDA Worship & Hymnal, AI Interview Coach, Etymon, US Citizenship Test 2026 and Jobfind. Also live: JiraniFy (jiranify.com) and CareerOps (open source on GitHub). Coming soon: Cargo Jam: Color Sort Puzzle and Tidy Garden: Arrange & Sort.

Project content, real Google Play download brackets and icons live in `data/projectsData.ts`; site-wide totals are computed in `data/stats.ts`. Never add usage numbers that can't be verified.

## Store policy pages

These URLs are linked from Google Play / App Store listings. **Do not move, rename or delete them.**

- `/privacy` (index of all policies), `/privacy/biblewise`
- `/sancta/privacy`, `/sancta/terms`, `/sancta/delete-account`
- `/pupgrid/privacy`, `/pupgrid/terms`
- `/wordnova/privacy`, `/wordnova/terms`
- `/wash-rush/privacy`, `/wash-rush/terms`
- `/jobfind/*`, `/ai-interview/*`, `/sda/*`, `/etymon/*`, `/us-citizenship-test/*`, `/tea254/*`
- `/apps/cargo-jam/privacy`, `/apps/cargo-jam/terms`
- `/apps/tidy-garden/privacy`, `/apps/tidy-garden/terms`, `/apps/tidy-garden/trader`, `/apps/tidy-garden/delete-data`

## Brand

The Nova monogram kit (December 2026) lives in `public/brand/`: SVG masters for the Primary, Dark, Monochrome and White lockups and the standalone Nova icon. The kit's notes are in `assets/brand/README.txt`.

- **Palette:** Nova Cobalt `#2855F5`, Midnight `#0B1020`, Nova Blue `#7897FF` (cobalt on dark surfaces) and White. These are the `--color-snl-accent`, `--color-snl-ink`/`text` and `--color-snl-nova-blue` tokens in `app/globals.css`.
- **Which lockup:** Primary on light sections, Dark on dark ones. Keep the horizontal lockup at 160 px wide or more and use the icon alone below that.
- **Rules:** leave one sparkle-width of clear space, and never skew, stretch, recolour or add effects.
- **Icons:** `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png` and the `public/icon-*.png` manifest icons are generated from `public/brand/nova-icon.svg`. Regenerate them from that master rather than editing them by hand.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, hosted on Vercel.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Structure

```
app/
  page.tsx            # Studio homepage (styles: studio.module.css)
  llms.txt/           # Generated summary for AI assistants
  shamolah/page.tsx   # Founder portfolio
  projects/           # Work index, case studies, per-project OG images
  services/           # Service pages
  insights/           # Articles
  contact/            # Contact form (POST /api/contact)
  <app>/privacy|terms # Store policy pages
components/           # Navbar, Footer, ContactForm, ContactCTA, insights articles
data/                 # projectsData.ts, stats.ts, insightsData.ts
assets/               # Font + icon copies used to render OG images (not served)
docs/website-audit.md # Benchmark, audit and what was built
```

## Environment variables

- `RESEND_API_KEY` or `WEB3FORMS_ACCESS_KEY` — contact form email delivery
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics (optional). When set, CTA clicks and contact submissions are sent as events (see `components/ClickTracker.tsx`).
