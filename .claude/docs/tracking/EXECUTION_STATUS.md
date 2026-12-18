# EXECUTION_STATUS — Aamontron (আমন্ত্রণ)

> **Audit date:** 2026-12-18
> **Branch:** `main` tracking `origin/main`
> **Latest commit:** `886571c` — "Refactor home component layout with Angular Material" (2026-12-09)
> **Working tree:** SEO optimization (Phases 1-2) + image optimization pipeline + NgOptimizedImage integration complete (build verified)
>
> Statuses: `DONE` = implemented and verified in code · `PARTIAL` = partially implemented ·
> `PLANNED` = described but not built · `BLOCKER` = cannot proceed without a decision ·
> `UNVERIFIED` = inferred from code, not exercised at runtime.

---

## 1. Implementation status

### 1.1 DONE (verified in source)

| ID | Feature | Evidence |
|---|---|---|
| F-01 | Home page: hero, categories, featured grid, how-to | `src/app/features/home/` |
| F-02 | Catalogue: search, category filter chips, card grid, empty state | `src/app/features/catalogue/` |
| F-03 | Card detail: breadcrumb, gallery + thumbnails, specs, description, tags, actions | `src/app/features/invitation-detail/` |
| F-04 | Enquiry form: reactive form, 5 fields, validation, WhatsApp handoff, popup-blocked recovery | `src/app/features/enquiry/` |
| F-05 | WhatsApp URL construction (`wa.me/917488580857`) | `src/app/services/whats-app.service.ts` |
| F-06 | Catalogue filtering + search (title, code, tags) | `src/app/services/catalogue.service.ts` |
| F-07 | Angular Material theme (`rose-red.css`) + Material Icons font | `src/styles.scss`, `src/index.html` |
| F-08 | Header with Bengali brand logo `আমন্ত্রণ` + English `Aamontron` | `src/app/app.html` |
| F-09 | Footer with contact info (+91 74885 80857) and social links (Facebook, Instagram) | `src/app/app.html` |
| F-10 | 4 routes + wildcard redirect + SPA `404.html` fallback | `src/app/app.routes.ts`, workflow |
| F-11 | GitHub Pages deploy via `peaceiris/actions-gh-pages@v4`, `permissions: contents: write`, `--base-href=/` | `.github/workflows/deploy.yml` |
| F-12 | 6 invitation cards + 10 categories in JSON | `src/app/data/` |
| F-13 | Centralised WhatsApp number config | `src/app/environments/environment*.ts` |
| F-14 | All content in English (brand logo excepted) | verified across all templates |
| F-15 | Responsive breakpoints (500 / 600 / 768 / 900 px) | component SCSS files |
| F-16 | README documents live site, repo, org, owner | `README.md` |
| F-17 | Customer testimonial carousel on Home (before footer) | `src/app/features/testimonial/`, `src/app/data/testimonials.json` |
| F-27 | Social media links (Facebook, Instagram) in footer | `src/app/app.html` |
| F-28 | Build-time image optimization: sharp WebP pipeline (q80, 400/800/1200w variants), source/optimized folder segregation, mtime-based incremental skip, chained before `ng build` in `npm run build` and in deploy workflow | `scripts/optimize-images.js`, `package.json`, `.github/workflows/deploy.yml` |
| F-29 | Actual product photos for cards 1–5 (replacing Unsplash placeholders) | `public/assets/images/source/cards/`, `src/app/data/invitations.json` |
| F-30 | `NgOptimizedImage` on all content images (`ngSrc` + plain `srcset` with pre-generated variant paths; `ngSrcset` never used — static hosting); shared `optimizedUrl`/`optimizedSrcset` pipes; hero `priority` preload | `src/app/shared/pipes/optimized-url.pipe.ts`, home/catalogue/enquiry/invitation-detail templates |
| F-31 | **SEO: Dynamic meta tags service** (`SeoService`) with per-page title, description, OG, Twitter Cards, canonical, robots | `src/app/core/services/seo.service.ts`, all page components |
| F-32 | **SEO: JSON-LD structured data** — Organization, WebSite, LocalBusiness (home); Product + BreadcrumbList (card detail); ItemList (catalogue); HowTo (home) | `src/app/core/services/seo.service.ts`, component `ngOnInit()` |
| F-33 | **SEO: Build-time sitemap generation** with 9 URLs (3 static + 6 card detail) + image sitemap entries, dynamic `lastmod` | `scripts/generate-sitemap.js`, `public/sitemap.xml`, `package.json` |
| F-34 | **SEO: Enhanced robots.txt** with explicit allow/disallow, crawl-delay, host directive | `public/robots.txt` |
| F-35 | **SEO: Performance hints in index.html** — preconnect, dns-prefetch, font-display:swap, speculation rules, canonical fallback | `src/index.html` |
| F-36 | **SEO: Bengali font loading** via Google Fonts with preload and font-display:swap | `src/index.html` |

### 1.2 PARTIAL

| ID | Feature | What's missing |
|---|---|---|
| F-17 | Accessibility (NFR-05) | Semantic HTML and `mat-label`/`mat-error` present, but **no accessibility audit performed**. Keyboard-only flow, screen-reader output, and colour-contrast ratios are `UNVERIFIED` |
| F-18 | Bengali font support | **RESOLVED** — Noto Sans Bengali now loaded via Google Fonts in `index.html` with preload and `font-display:swap` |
| F-19 | `titleEnglish` data | Model field and template exist; `invitations.json` has **no `titleEnglish` values**. The detail page renders a blank italic line |

### 1.3 PLANNED (described, not built)

| ID | Feature | Source |
|---|---|---|
| F-21 | Image-failure fallback (`[error]` handler or placeholder) | not implemented; broken images show the native icon |
| F-22 | Skeleton / loading states | not implemented; grids render only after observables emit |
| F-23 | Error handling for failed JSON loads | not implemented |
| F-24 | Real `404` page content | `404.html` is a copy of `index.html` — unknown routes show the home page |
| F-25 | Noto Sans Bengali font loading via Google Fonts | **RESOLVED** (F-36) |
| F-26 | Design-token consolidation (spacing, colour, type scale) | `PROPOSED` in `UI_SPEC.md` |

### 1.4 UNRESOLVED / BLOCKERS

| ID | Issue | Blocking decision needed |
|---|---|---|
| B-01 | `@angular/cdk` is a dependency but imported **nowhere** in `src/` | Remove it? |
| B-02 | Zero test files exist (`tsconfig.spec.json` + Vitest configured, `0` spec files). `ng test` runs nothing | Do you want any tests? |
| B-03 | `app.config.ts` exports `appConfig` but is **never imported** — dead code | Remove it? |
| B-04 | `brandName` in `environment.*` is declared but **never read** | Remove it? |
| B-05 | `$breakpoint-mobile` (576 px) and `$breakpoint-desktop` (1024 px) are declared but **never referenced** | Remove or use them? |
| B-06 | `slug` field on categories is never used at runtime | Remove it? |
| B-07 | Enquiry payload passes `category: card.categoryId` (e.g. `"cat-1"`) to WhatsApp, not a human-readable name | Fix the payload? |
| B-08 | `index.html` `<title>` is hardcoded `AamontronSite` | Update to `Aamontron`? |
| B-09 | Local `dist/` is stale (Oct 26 00:34, predates the Material theme fix at 20:48) | Rebuild locally? (documentation-only task — not done) |

---

## 2. Tests actually executed

**Build verification (2026-12-12):** `npm run build -- --configuration=production --base-href=/`
executed locally with exit code 0. The image pipeline ran (first run generated 20 WebP variants;
subsequent runs skipped all 20 via mtime caching). The exact CI command from
`.github/workflows/deploy.yml` was reproduced. No `ng test` (0 spec files), no runtime browser
verification of the deployed site.

**Earlier audits (before 2026-12-12):** documentation-only, no build executed.

---

## 3. Technical debt

| Item | Location | Note |
|---|---|---|
| Dead code: `app.config.ts` | `src/app/app.config.ts` | exported `appConfig`, never imported |
| Dead config: `brandName` | `src/app/environments/environment*.ts` | declared, never read |
| Dead tokens: `$breakpoint-mobile`, `$breakpoint-desktop` | `src/styles/variables.scss` | declared, never referenced |
| Dead dependency: `@angular/cdk` | `package.json` | imported nowhere |
| Empty model field: `titleEnglish` | `src/app/models/invitation.model.ts` + `src/app/data/invitations.json` | model/template exist, data absent |
| Stale build output | `dist/aamontron-site/browser/` | predates the Material theme fix |
| Hardcoded media queries | all component SCSS | raw pixels instead of `$breakpoint-*` tokens |
| Inline colours | all component SCSS | not in the token file |

---

## 4. Known issues

1. **Card-6 still uses Unsplash.** Cards 1–5 use local optimized WebP; card-6 (Golden Anniversary)
   has no local source photo and falls back to the card-1 optimized image. Add a product photo for
   card-6 to `public/assets/images/source/cards/` to fix.
2. **No SEO metadata.** No description, OG, robots.txt, or sitemap. The site is discoverable only
   by its `<title>`.
3. **Bengali logo has no loaded font.** Renders in the browser's default Bengali font.
4. **SPA `404.html` is not a real 404.** Deep links render the home page.
5. **No loading or error states.** Failed JSON loads surface as a runtime error.
6. **WhatsApp `category` field sends a raw ID** (`cat-1`), not a category name.

---

## 5. Next steps (unprioritised, not approved)

1. Decide on B-01–B-09 (remove dead code/config/tokens, fix the `category` payload, update the title).
2. Decide whether to implement F-20 (SEO metadata) — it is in an early plan's mandatory
   checklist but was never built.
3. Decide whether to load Noto Sans Bengali (F-18/F-25).
4. Decide whether to populate or remove `titleEnglish` (F-19).
5. Decide whether to create any tests (B-02).
6. Rebuild `dist/` locally if a fresh local build is needed.

**No step above is approved or scheduled.**

---

*Audit date: 2026-10-27. Branch: `main` @ `2a178b7`. No runtime verification performed.*

