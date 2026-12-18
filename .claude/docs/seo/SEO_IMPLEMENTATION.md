# SEO Implementation Guide — Aamontron (আমন্ত্রণ)

> **Version:** 1.0  
> **Date:** 2026-12-18  
> **Status:** Phase 1 & 2 Complete  
> **Reference Plan:** `/Users/sayansamanta/.claude/plans/now-i-want-to-cheeky-mango.md`

---

## Overview

This document describes the SEO optimizations implemented for the Aamontron invitation card catalogue site (https://aamontron.github.io/). The goal was to improve search engine discoverability and rankings for a site that previously had minimal SEO beyond basic meta tags.

### What Was Missing Before

| Area | Before | After |
|------|--------|-------|
| Meta Tags | Static in `index.html` only | Dynamic per-page via `SeoService` |
| Structured Data | None | JSON-LD: Organization, WebSite, LocalBusiness, Product, ItemList, BreadcrumbList, HowTo |
| Canonical Tags | None | Dynamic on all pages |
| Sitemap | 3 static URLs | 9 URLs (3 static + 6 card detail) with image entries |
| Robots.txt | Basic (allow all) | Explicit allow/disallow, crawl-delay, host |
| Font Loading | Standard Google Fonts | Preconnect + `font-display: swap` + preload |
| Performance Hints | None | dns-prefetch, speculation rules |

---

## Architecture

### Core Service: `SeoService`

**Location:** `src/app/core/services/seo.service.ts`

The `SeoService` is a singleton service (provided in root) that manages all SEO concerns:

```typescript
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly baseUrl = 'https://aamontron.github.io';
  // ...
}
```

#### Key Methods

| Method | Purpose | Called From |
|--------|---------|-------------|
| `setMetaTags(config)` | Core method - sets title, description, OG, Twitter, canonical, robots | All page components |
| `setHomeMeta()` | Home page specific meta | `HomeComponent.ngOnInit()` |
| `setCatalogueMeta(category?, searchTerm?)` | Catalogue page meta with filter context | `CatalogueComponent.loadCards()` |
| `setCardDetailMeta(card, categoryName?)` | Product page meta + Product JSON-LD | `InvitationDetailComponent.ngOnInit()` |
| `setEnquiryMeta(card)` | Enquiry page meta (noindex) | `EnquiryComponent.ngOnInit()` |
| `injectOrganizationSchema()` | Organization + WebSite + LocalBusiness | `HomeComponent.ngOnInit()` |
| `injectCatalogueSchema(cards, categoryName?)` | ItemList schema for catalogue | `CatalogueComponent.loadCards()` |
| `injectProductSchema(card, categoryName?)` | Product schema for card detail | `setCardDetailMeta()` |
| `injectBreadcrumbSchema(items)` | BreadcrumbList schema | `InvitationDetailComponent.ngOnInit()` |
| `injectHowToSchema()` | HowTo schema for ordering process | `HomeComponent.ngOnInit()` |
| `updateCanonical(href)` | Dynamic canonical link tag | `setMetaTags()` |

#### SEO Config Interface

```typescript
interface SeoConfig {
  url?: string;                    // Relative path (e.g., '/card/card-1')
  title: string;                   // Page title
  description: string;             // Meta description
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;                // Relative image path
  twitterCard?: 'summary' | 'summary_large_image';
  keywords?: string;               // Comma-separated keywords
  robots?: string;                 // 'index, follow' | 'noindex, follow'
}
```

---

## Structured Data (JSON-LD) Implementation

All JSON-LD is injected dynamically via `document.createElement('script')` with `type="application/ld+json"` and `data-seo="true"` attribute. Previous SEO scripts are cleared on each injection to avoid duplicates.

### 1. Organization + WebSite + LocalBusiness (Home Page)

**Injected by:** `injectOrganizationSchema()` → `HomeComponent.ngOnInit()`

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "name": "Aamontron",
      "alternateName": "আমন্ত্রণ",
      "url": "https://aamontron.github.io",
      "logo": "https://aamontron.github.io/assets/images/logo.png",
      "sameAs": ["https://www.facebook.com/riyaann1701", "https://www.instagram.com/aamontron"],
      "contactPoint": { ... }
    },
    {
      "@type": "WebSite",
      "name": "Aamontron",
      "alternateName": "আমন্ত্রণ",
      "url": "https://aamontron.github.io",
      "potentialAction": { "@type": "SearchAction", ... }
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://aamontron.github.io#organization",
      "name": "Aamontron",
      "description": "Bengali and Indian invitation card catalogue...",
      "telephone": "+91-74885-80857",
      "email": "hello@aamontron.in",
      "address": { "@type": "PostalAddress", "addressLocality": "Kolkata", "addressRegion": "West Bengal", "addressCountry": "IN" },
      "geo": { "@type": "GeoCoordinates", "latitude": 22.5726, "longitude": 88.3639 },
      "openingHoursSpecification": { ... },
      "priceRange": "₹25 - ₹50 per card",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, UPI, Bank Transfer",
      "areaServed": "India"
    }
  ]
}
```

### 2. Product Schema (Card Detail Pages)

**Injected by:** `injectProductSchema()` → `setCardDetailMeta()` → `InvitationDetailComponent.ngOnInit()`

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Royal Ratnamala Wedding Card",
  "sku": "AMN-W01",
  "description": "A premium gold foil printed royal invitation...",
  "brand": { "@type": "Brand", "name": "Aamontron" },
  "category": "Wedding",
  "image": "https://aamontron.github.io/assets/images/cards/card-1-royal-wedding.jpeg",
  "offers": {
    "@type": "Offer",
    "name": "Royal Ratnamala Wedding Card",
    "price": 45,
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "seller": { "@type": "Organization", "name": "Aamontron", "url": "https://aamontron.github.io" }
  },
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Dimensions", "value": "9 x 6.5 inch" },
    { "@type": "PropertyValue", "name": "Paper Type", "value": "300 GSM Art Paper + Foil" }
  ]
}
```

### 3. ItemList Schema (Catalogue Pages)

**Injected by:** `injectCatalogueSchema()` → `CatalogueComponent.loadCards()`

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "All Invitation Cards",
  "description": "Browse all invitation card designs from Aamontron.",
  "numberOfItems": 6,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Product",
        "name": "Royal Ratnamala Wedding Card",
        "sku": "AMN-W01",
        "url": "https://aamontron.github.io/card/card-1",
        "image": "https://aamontron.github.io/assets/images/cards/card-1-royal-wedding.jpeg",
        "description": "...",
        "brand": { "@type": "Brand", "name": "Aamontron" },
        "offers": { "@type": "Offer", "price": 45, "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
      }
    }
    // ... more items
  ]
}
```

### 4. BreadcrumbList Schema (Card Detail Pages)

**Injected by:** `injectBreadcrumbSchema()` → `InvitationDetailComponent.ngOnInit()`

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aamontron.github.io/" },
    { "@type": "ListItem", "position": 2, "name": "Catalogue", "item": "https://aamontron.github.io/catalogue" },
    { "@type": "ListItem", "position": 3, "name": "Royal Ratnamala Wedding Card", "item": "https://aamontron.github.io/card/card-1" }
  ]
}
```

### 5. HowTo Schema (Home Page)

**Injected by:** `injectHowToSchema()` → `HomeComponent.ngOnInit()`

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Order Invitation Cards from Aamontron",
  "description": "Step-by-step guide to ordering custom invitation cards via WhatsApp.",
  "totalTime": "PT10M",
  "supply": [...],
  "tool": [{ "@type": "HowToTool", "name": "WhatsApp" }],
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Choose Your Design", "text": "...", "url": "https://aamontron.github.io/catalogue" },
    { "@type": "HowToStep", "position": 2, "name": "Provide Details", "text": "...", "url": "https://aamontron.github.io/enquiry/" },
    { "@type": "HowToStep", "position": 3, "name": "Send via WhatsApp", "text": "..." },
    { "@type": "HowToStep", "position": 4, "name": "Confirm Order", "text": "..." }
  ]
}
```

---

## Sitemap Generation

### Script: `scripts/generate-sitemap.js`

**Runs at:** Build time (via `npm run generate:sitemap` in build pipeline)

**Input:** Reads `src/app/data/invitations.json` and `src/app/data/categories.json`

**Output:** `public/sitemap.xml` (copied to `dist/aamontron-site/browser/sitemap.xml` during build)

### Generated Sitemap Structure

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <!-- Static routes -->
  <url>
    <loc>https://aamontron.github.io/</loc>
    <lastmod>2026-12-18</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://aamontron.github.io/catalogue</loc>
    <lastmod>2026-12-18</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://aamontron.github.io/testimonial</loc>
    <lastmod>2026-12-18</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <!-- Dynamic card detail pages (6 cards) -->
  <url>
    <loc>https://aamontron.github.io/card/card-1</loc>
    <lastmod>2026-12-18</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>https://aamontron.github.io/assets/images/cards/card-1-royal-wedding.jpeg</image:loc>
      <image:title>Royal Ratnamala Wedding Card</image:title>
    </image:image>
  </url>
  <!-- ... 5 more card URLs -->
</urlset>
```

### Adding New Cards

When you add a new card to `src/app/data/invitations.json`:

1. The sitemap will automatically include it on next build
2. The `lastmod` date updates to build date
3. Image sitemap entry is created from `imageUrl` field
4. No manual sitemap editing needed

---

## Robots.txt

**Location:** `public/robots.txt` (served at root)

```txt
User-agent: *
Allow: /
Disallow: /enquiry/
Disallow: /assets/
Sitemap: https://aamontron.github.io/sitemap.xml
Crawl-delay: 10
Host: https://aamontron.github.io
```

### Directives Explained

| Directive | Purpose |
|-----------|---------|
| `Allow: /` | Explicitly allow all pages |
| `Disallow: /enquiry/` | Prevent indexing of enquiry form pages (noindex anyway) |
| `Disallow: /assets/` | Prevent crawling of static assets (images, fonts, etc.) |
| `Sitemap:` | Tell crawlers where to find the sitemap |
| `Crawl-delay: 10` | Be polite - wait 10 seconds between requests |
| `Host:` | Specify canonical host for the site |

---

## Index.html Enhancements

### Performance Optimizations

```html
<!-- Preconnect to critical origins -->
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="dns-prefetch" href="https://images.unsplash.com" />

<!-- Fonts with font-display: swap -->
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Noto+Sans+Bengali:wght@400;500;700&display=swap" />
<link rel="stylesheet" href="..." media="print" onload="this.media='all'" />
<noscript><link rel="stylesheet" href="..." /></noscript>

<!-- Material Icons -->
<link rel="preload" as="style" href="https://fonts.googleapis.com/icon?family=Material+Icons" />
<link rel="stylesheet" href="..." media="print" onload="this.media='all'" />
<noscript><link rel="stylesheet" href="..." /></noscript>

<!-- Canonical fallback -->
<link rel="canonical" href="https://aamontron.github.io/" />

<!-- Speculation Rules for instant navigation -->
<script type="speculationrules">
{
  "prefetch": [{
    "source": "document",
    "where": {
      "and": [
        { "href_matches": "/catalogue" },
        { "href_matches": "/card/*" }
      ]
    }
  }]
}
</script>
```

### Benefits

| Optimization | Benefit |
|--------------|---------|
| `preconnect` + `dns-prefetch` | Reduces connection latency for fonts and images |
| `font-display: swap` | Prevents FOIT (Flash of Invisible Text) - text renders immediately in fallback font |
| `preload` + `media="print" onload` | Loads fonts asynchronously without blocking render |
| Speculation Rules | Prefetches likely next pages for instant navigation |
| Canonical tag | Prevents duplicate content issues |

---

## Page-by-Page SEO Configuration

### Home Page (`/`)

```typescript
// HomeComponent.ngOnInit()
this.seoService.setHomeMeta();           // Title, description, OG, Twitter, canonical
this.seoService.injectOrganizationSchema(); // Organization + WebSite + LocalBusiness
this.seoService.injectHowToSchema();     // HowTo for ordering process
```

**Meta:**
- Title: "Aamontron - Bengali & Indian Invitation Card Catalogue"
- Description: "Browse traditional and modern Bengali invitation cards for weddings, rice ceremonies, birthdays, and more. View designs with estimated prices and enquire via WhatsApp."
- OG Type: website

### Catalogue Page (`/catalogue`)

```typescript
// CatalogueComponent.loadCards()
this.seoService.setCatalogueMeta(category, searchTerm);
this.seoService.injectCatalogueSchema(cards, category?.name);
```

**Meta (varies by filter):**
- All cards: "Invitation Card Catalogue - Aamontron"
- Category filter: "{Category Name} Invitation Cards - Aamontron Catalogue"
- Search: 'Search Results for "{term}" - Aamontron Catalogue'

### Card Detail Page (`/card/:id`)

```typescript
// InvitationDetailComponent.ngOnInit()
this.seoService.setCardDetailMeta(card, category?.name);
this.seoService.injectBreadcrumbSchema([...]);
```

**Meta:**
- Title: "{Card Title} ({Card Code}) - Aamontron"
- Description: Includes card description, price estimate, category
- OG Type: product
- OG Image: Card's main image

**Structured Data:**
- Product schema with price, availability, brand, dimensions, paper type
- BreadcrumbList schema

### Enquiry Page (`/enquiry/:cardId`)

```typescript
// EnquiryComponent.ngOnInit()
this.seoService.setEnquiryMeta(card);
```

**Meta:**
- Title: "Enquire: {Card Title} ({Card Code}) - Aamontron"
- Description: "Send a WhatsApp enquiry for {Card Title}..."
- Robots: `noindex, follow` (enquiry pages shouldn't appear in search)

---

## Build Pipeline Integration

### Updated `package.json` Scripts

```json
{
  "scripts": {
    "build": "npm run optimize:images && npm run generate:sitemap && ng build",
    "optimize:images": "node scripts/optimize-images.js",
    "generate:sitemap": "node scripts/generate-sitemap.js",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  }
}
```

### GitHub Actions Workflow (`.github/workflows/deploy.yml`)

```yaml
- name: Build Production
  run: npm run build -- --configuration=production --base-href=/

- name: Add 404 fallback for SPA routes
  run: cp ./dist/aamontron-site/browser/index.html ./dist/aamontron-site/browser/404.html

- name: Deploy to GitHub Pages
  uses: peaceiris/actions-gh-pages@v4
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./dist/aamontron-site/browser
    enable_jekyll: false
```

**Build Order:**
1. `npm run optimize:images` → Generates WebP variants
2. `npm run generate:sitemap` → Creates sitemap.xml with current dates
3. `ng build` → Angular production build
4. Copy `index.html` to `404.html` for SPA fallback
5. Deploy to `gh-pages` branch

---

## Verification Checklist

### After Each Deploy

- [ ] Visit https://aamontron.github.io/ and verify:
  - [ ] Page title shows correctly
  - [ ] Meta description in page source
  - [ ] Open Graph tags present
  - [ ] Canonical tag present
  - [ ] JSON-LD scripts present (view page source → search for `application/ld+json`)

- [ ] Test each page type:
  - [ ] Home page (`/`) - Organization, WebSite, LocalBusiness, HowTo schemas
  - [ ] Catalogue (`/catalogue`) - ItemList schema
  - [ ] Card detail (`/card/card-1`) - Product + BreadcrumbList schemas
  - [ ] Enquiry (`/enquiry/card-1`) - noindex robots meta

- [ ] Validate structured data:
  - [ ] Schema.org Validator: https://validator.schema.org/
  - [ ] Rich Results Test: https://search.google.com/test/rich-results

- [ ] Check sitemap:
  - [ ] https://aamontron.github.io/sitemap.xml loads
  - [ ] Contains 9 URLs (3 static + 6 cards)
  - [ ] Image entries present for cards
  - [ ] lastmod dates are current

- [ ] Check robots.txt:
  - [ ] https://aamontron.github.io/robots.txt loads
  - [ ] Contains Disallow for /enquiry/ and /assets/
  - [ ] Sitemap reference present

- [ ] Search Console:
  - [ ] Submit sitemap
  - [ ] Monitor indexing status
  - [ ] Check for crawl errors

---

## Maintenance Guide

### Adding a New Card

1. Add card object to `src/app/data/invitations.json`
2. Add product image to `public/assets/images/source/cards/`
3. Run `npm run build` (triggers image optimization + sitemap generation)
4. Deploy - sitemap automatically includes new card

### Adding a New Category

1. Add category to `src/app/data/categories.json`
2. Assign cards to new category via `categoryId`
3. Run build and deploy
4. Catalogue page will automatically show new filter chip

### Updating Card Details

1. Edit card in `src/app/data/invitations.json`
2. Run build and deploy
3. JSON-LD Product schema updates automatically
4. Sitemap lastmod updates to build date

### Changing Business Info

Update in `SeoService.injectOrganizationSchema()`:
- Business name, phone, email, address
- Opening hours, price range, payment methods
- Social media URLs
- Geo coordinates

---

## Troubleshooting

### Sitemap Not Updating

1. Check `scripts/generate-sitemap.js` runs in build
2. Verify `invitations.json` has valid data
3. Check build logs for "Sitemap generated" message
4. Ensure `public/sitemap.xml` is committed (or generated in CI)

### Structured Data Not Appearing

1. Verify component's `ngOnInit()` calls SEO methods
2. Check browser console for errors
3. Ensure `SeoService` is provided in root (it is)
4. Check `clearJsonLd()` isn't removing needed schemas

### Canonical Tags Missing

1. Verify `updateCanonical()` is called in `setMetaTags()`
2. Check for duplicate canonical tags in index.html
3. Ensure `SeoService` runs before Angular renders

### Build Fails

Common issues:
- TypeScript errors in `seo.service.ts` → Check `Meta.updateTag()` usage
- Sitemap script errors → Check Node version (requires ES modules support)
- Image optimization errors → Check `sharp` installation

---

## Future Enhancements (Phases 3-5)

### Phase 3: Core Web Vitals
- [ ] Lighthouse CI in GitHub Actions
- [ ] Performance budgets monitoring
- [ ] CLS optimization for dynamic content

### Phase 4: Analytics & Monitoring
- [ ] Google Analytics 4 / Plausible integration
- [ ] Search Console verification (already have meta tag)
- [ ] Rank tracking for target keywords

### Phase 5: Content & Linking
- [ ] Related cards section on detail pages
- [ ] Category landing pages with unique content
- [ ] Blog section for Bengali wedding trends
- [ ] Internal linking audit

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/app/core/services/seo.service.ts` | Core SEO service - all meta tags and JSON-LD |
| `src/app/features/home/home.component.ts` | Home page SEO initialization |
| `src/app/features/catalogue/catalogue.component.ts` | Catalogue page SEO initialization |
| `src/app/features/invitation-detail/invitation-detail.component.ts` | Card detail SEO initialization |
| `src/app/features/enquiry/enquiry.component.ts` | Enquiry page SEO initialization |
| `src/app/services/catalogue.service.ts` | Added `getCategoryById()` for SEO |
| `scripts/generate-sitemap.js` | Build-time sitemap generation |
| `public/sitemap.xml` | Generated sitemap (source) |
| `public/robots.txt` | Robots.txt configuration |
| `src/index.html` | Enhanced with performance hints, fonts, speculation rules |
| `package.json` | Build scripts including sitemap generation |
| `.github/workflows/deploy.yml` | CI/CD pipeline |

---

## Resources

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/docs/documents.html)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)
- [GitHub Pages SEO Guide](https://free-git-hosting.github.io/seo-for-github-hosted-sites/)
- [Core Web Vitals](https://web.dev/vitals/)

---

*Document created: 2026-12-18*  
*Last updated: 2026-12-18*  
*Next review: After Phase 3 implementation*