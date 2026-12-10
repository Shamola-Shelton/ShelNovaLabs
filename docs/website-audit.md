# shelnovalabs.com: website audit & redesign notes

Benchmark: [peerpush.com](https://peerpush.com) (reviewed December 2026).
Scope: the whole repo, with the homepage, navigation, footer and shared styling redesigned on this branch.

---

## 1. What PeerPush does well (and what we took from it)

| PeerPush pattern | Why it works | What we did |
|---|---|---|
| **One-line promise with a coloured phrase.** "Get Found by **People and AI**" | You know what it is in 2 seconds | "Apps, games & AI products, **made in Nairobi.**" Location is our identity, so it is the highlight |
| **Verifiable proof directly under the hero.** "1,588,635 monthly visits · Measured by Cloudflare", avatar stack "Join 73,000+ builders" | Proof beats adjectives | Product-thumbnail stack + "9 products shipped, 7 live on Google Play". Counted from `projectsData.ts` at build time, so it can never drift from the truth |
| **Black pill primary CTA**, quiet secondary | Clear hierarchy, feels premium | `.snl-btn--ink` / `.snl-btn--line` used site-wide |
| **Product cards**: icon, name, one-liner, colour-coded pill chips (Free / Trending / Rating) | Scannable, information-dense, friendly | "The catalog": every product with type / status / platform chips, store link and policy links, filterable by Games / Apps / AI / Web |
| **Ranked, tabbed lists** ("Today Top 4", Top / Recent / Updated tabs) | Gives a sense of a living catalogue | Numbered catalog with filter tabs |
| **FAQ accordion** near the bottom | Handles objections, and is great for SEO and AI answers | Six-question FAQ, marked up as `FAQPage` JSON-LD |
| **Big multi-column footer** (Discover / Integrate / Resources / Company / Legal / Social) | Makes a small site feel substantial and helps crawl depth | Brand + Products / Services / Studio / Social columns |
| Light, airy surfaces, thin borders, soft shadows, generous radius | Calm and trustworthy | Warm paper `#FAFAF7` + ink `#0B0B0F` |

What we deliberately did **not** copy: PeerPush's purple, its three-column directory layout and its ad slots. We are a studio, not a directory, so the page leads with our own work.

## 2. What makes ours unique

- **Cobalt `#1D3BF0`, taken from the logo's nova star**, is the only accent. PeerPush owns purple, and the cobalt makes this site recognisably ours.
- **Real product screens in the hero**: PupGrid, Kadi Classic and WordNova fanned out on an orbit (the orbit carries over the "nova" motif from the old site). No other studio can show these, because they are our products.
- **Bento cards tinted with each product's own `accentColor`**, so every product keeps its personality.
- A ✦ nova-star glyph as a recurring detail (eyebrows, footer).

## 3. Audit findings on the previous site

| # | Severity | Finding |
|---|---|---|
| 1 | 🔴 Critical | **Placeholder metrics are live on case-study pages.** `data/projectsData.ts` marks them `// PLACEHOLDER`, e.g. Kadi "500K+ matches / 25K+ active players", BibleWise "150K+ AI conversations", ratings like "4.9 ★". If they are not real, they are a credibility and store-policy risk. **Not changed on this branch. Needs your decision (see §5).** |
| 2 | 🟠 High | Every `.jpg` on the site was forced to grayscale by a global CSS rule, which hid our most attractive asset: colourful game art. *Fixed.* |
| 3 | 🟠 High | The homepage read as a personal dev blog: a 744px column, 9–12px monospace text, `/featured-work` terminal headings, and most of a 1440px screen empty. *Fixed.* |
| 4 | 🟠 High | No social proof or trust signals on the homepage. *Partly fixed* (shipped count, live store links). Reviews and testimonials are still missing (§5). |
| 5 | 🟡 Medium | Three styling generations stacked up: dark Tailwind classes → `[data-snl-page]` attribute overrides → `!important`. ~180 hardcoded hex classes. *Fixed:* the hexes became tokens, and the override layer shrank to a small light layer for width and rhythm only. |
| 6 | 🟡 Medium | `text-snl-violet` was used 41× but never defined, so those elements silently fell back. *Fixed* (token added). |
| 7 | 🟡 Medium | The nav was not sticky, had no logo, and used a 10px dashed "Let's talk" CTA. *Fixed.* |
| 8 | 🟡 Medium | The footer was a single line, with no product or service links. *Fixed.* |
| 9 | 🟢 Low | Dead code: `components/home/HomeProjects.tsx`, `NowBuilding.tsx`, `CommandPalette.tsx` (+ its CSS module) are imported nowhere. Safe to delete. |
| 10 | 🟢 Low | `og.png` is the old dark artwork and no longer matches the brand. |
| 11 | 🟢 Low | Copy says "expensive-looking" in two service descriptions and in `teamMembers`. It reads oddly to clients; "polished" or "premium" is better. |

## 4. What changed on this branch

- `app/globals.css`: a new light design system (tokens, buttons, chips, nav, footer, CTA band, inner-page and legal-page layers). Every text colour passes WCAG AA.
- `app/page.tsx` + `app/studio.module.css`: the new homepage. Hero → tech marquee → selected work bento → filterable catalog → services → process → founder → writing → FAQ → CTA.
- `components/home/Catalog.tsx`: the filterable product catalog (client component).
- `components/Navbar.tsx`: sticky and blurred, with logo, active state, pill CTA and accessible mobile menu.
- `components/Footer.tsx`: multi-column footer.
- `components/ContactCTA.tsx`: the banner is now the ink CTA panel. The modal logic is unchanged.
- 18 page files: hardcoded dark hex classes were replaced with design tokens (mechanical; no content changes).
- **Unchanged:** every store-policy URL and its text, `/shamolah` (kept as Shelton's personal dark page on purpose), and all data files.

## 5. Round two: every recommendation, built

Real figures were copied from the public Google Play listings (developer page "ShelNova Labs", December 2026).

| Recommendation | Status |
|---|---|
| Replace placeholder metrics | **Done.** Every `// PLACEHOLDER` block is gone. Metrics are now the real Play install bracket plus product facts. No app shows a public star rating yet, so no rating is claimed anywhere. Each case study notes where its download figure comes from. |
| Broken store link | **Fixed.** BibleWise linked to `com.shelnovalabs.biblewise`, which returns 404 on Google Play. It now points to the live `com.biblewise.biblewise`. |
| Missing products | **Added.** SDA Worship & Hymnal, AI Interview Coach, Etymon and US Citizenship Test 2026 are live on Play but were missing from the site. Jobfind was marked "in development" but is live. Store titles that differ from the site name (e.g. WordNova → "Four of a Kind: Word Links") are shown on the case study. |
| Real social proof | **Done, honestly.** The homepage, Work page, OG image and `llms.txt` use computed totals (`data/stats.ts`): 12 apps on Google Play and 5,500+ downloads (sum of bracket lower bounds, rounded down). The most-downloaded app (Salvation Army Songs, 5K+) is featured. Reviews and testimonials still need to be collected from real users before they can be shown. |
| Proper app icons | **Done.** All 12 Play icons are in `public/images/icons/` and used by the catalog, Work grid, case studies and the proof strip. |
| New `og.png` | **Done.** It matches the new brand. Every case study also gets its own generated share card (`app/projects/[slug]/opengraph-image.tsx`) with icon, tagline and real downloads. |
| Found by AI | **Done.** `/llms.txt` is generated from the same data. Each case study has `SoftwareApplication`/`WebApplication` JSON-LD with `installUrl` and `sameAs` (and no `aggregateRating` until real ratings exist). The homepage has `FAQPage` schema, and the organization schema links the Play developer page. |
| Case-study redesign | **Done.** Icon-led hero with a phone or browser frame on the product's tint, a facts bar with source, a challenge/approach/result story, a phone-frame gallery, "Built with", related services and "More from the studio". The Work index groups Live vs In progress with real stats. |
| Conversion tracking | **Done.** `components/ClickTracker.tsx` sends `click_start_project`, `click_whatsapp`, `click_email` and `click_play_store` (plus `contact_submit` from both forms) to GA when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. Mark them as conversions in GA. |
| Dead code and copy | **Done.** Removed `HomeProjects`, `NowBuilding`, `CommandPalette` and the unused `teamMembers` data; "expensive-looking" is now "polished". |
| `/shamolah` | **Moved to the light system**, keeping its personal one-column layout and skill orbit. |

## 6. Still worth doing (needs you, not code)

1. **Collect two or three real reviews or testimonials** (Play reviews you have permission to quote, or client quotes). There is a natural slot for them under the homepage proof strip.
2. **Ask happy users for Play ratings.** Once an app shows a public rating, add `aggregateRating` to its JSON-LD and a rating chip to its catalog row.
3. **Refresh the Play figures** in `data/projectsData.ts` when brackets move up (update `PLAY_DATA_CHECKED` too); every total recomputes itself.
4. **Add screenshots** for the products that have none yet (Sancta, Wash Rush, Nyimbo, SDA, AI Interview, Etymon, US Citizenship). Their pages currently feature the icon.
5. Decide whether the WordNova case study should be renamed to match its new store title, "Four of a Kind: Word Links".
