#!/usr/bin/env node
/**
 * Build-time sitemap generation script
 *
 * Generates sitemap.xml with all routes including dynamic card detail pages.
 * Reads card data from src/app/data/invitations.json to include all card URLs.
 * Outputs to public/sitemap.xml (copied to dist during build).
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const PROJECT_ROOT = path.resolve(__dirname, '..');
const INVITATIONS_DATA_PATH = path.join(PROJECT_ROOT, 'src/app/data/invitations.json');
const CATEGORIES_DATA_PATH = path.join(PROJECT_ROOT, 'src/app/data/categories.json');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'public/sitemap.xml');

// Site configuration
const BASE_URL = 'https://aamontron.github.io';
const BUILD_TIME = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

// Static routes with their priority and changefreq
const STATIC_ROUTES = [
  { url: '/', priority: '1.0', changefreq: 'weekly' },
  { url: '/catalogue', priority: '0.8', changefreq: 'daily' },
  { url: '/testimonial', priority: '0.5', changefreq: 'monthly' },
];

async function readJsonFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message);
    return [];
  }
}

/**
 * Escape XML special characters
 */
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateUrlEntry(route, lastmod = BUILD_TIME) {
  return `  <url>
    <loc>${escapeXml(BASE_URL + route.url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
}

function generateImageEntry(imageUrl, title) {
  if (!imageUrl) return '';
  // Convert local paths to absolute URLs
  const absoluteImageUrl = imageUrl.startsWith('http') ? imageUrl : `${BASE_URL}${imageUrl}`;

  return `
    <image:image>
      <image:loc>${escapeXml(absoluteImageUrl)}</image:loc>
      <image:title>${escapeXml(title)}</image:title>
    </image:image>`;
}

async function generateSitemap() {
  console.log('🔍 Generating sitemap.xml...');

  // Read data files
  const invitations = await readJsonFile(INVITATIONS_DATA_PATH);
  const categories = await readJsonFile(CATEGORIES_DATA_PATH);

  if (!invitations.length) {
    console.error('❌ No invitation data found');
    process.exit(1);
  }

  console.log(`📊 Found ${invitations.length} invitation cards`);
  console.log(`📂 Found ${categories.length} categories`);

  // Build URL entries
  const urlEntries = [];

  // Static routes
  for (const route of STATIC_ROUTES) {
    urlEntries.push(generateUrlEntry(route));
  }

  // Category filter pages (optional - could be added for better category indexing)
  // for (const category of categories) {
  //   urlEntries.push(generateUrlEntry({
  //     url: `/catalogue?category=${category.id}`,
  //     priority: '0.6',
  //     changefreq: 'weekly'
  //   }));
  // }

  // Dynamic card detail pages
  for (const card of invitations) {
    const cardUrl = `/card/${card.id}`;
    const imageEntry = generateImageEntry(card.imageUrl, card.title);

    const urlEntry = `  <url>
    <loc>${BASE_URL}${cardUrl}</loc>
    <lastmod>${BUILD_TIME}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>${imageEntry}
  </url>`;

    urlEntries.push(urlEntry);
  }

  // Generate complete sitemap XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
      xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>`;

  // Write to public/sitemap.xml
  await fs.writeFile(OUTPUT_PATH, sitemap, 'utf-8');
  console.log(`✅ Sitemap generated at ${OUTPUT_PATH}`);
  console.log(`📄 Total URLs: ${STATIC_ROUTES.length + invitations.length}`);

  // Also copy to dist if it exists (for local verification)
  const DIST_PATH = path.join(PROJECT_ROOT, 'dist/aamontron-site/browser/sitemap.xml');
  try {
    await fs.mkdir(path.dirname(DIST_PATH), { recursive: true });
    await fs.writeFile(DIST_PATH, sitemap, 'utf-8');
    console.log(`✅ Also copied to ${DIST_PATH}`);
  } catch {
    // dist folder might not exist yet - that's ok
  }
}

generateSitemap().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
