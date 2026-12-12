#!/usr/bin/env node
/**
 * Build-time image optimization script
 *
 * Scans public/assets/images/source for images and generates:
 * - WebP versions (quality 80) at original dimensions
 * - Responsive width variants (400w, 800w, 1200w) as WebP only
 * Output goes to public/assets/images/optimized/
 *
 * Skips already-converted files based on mtime comparison.
 * Only processes original source images (not generated variants).
 */

import { promises as fs } from 'fs';
import path from 'path';
import sharp from 'sharp';

const SOURCE_DIR = path.resolve('public/assets/images/source');
const OUTPUT_DIR = path.resolve('public/assets/images/optimized');
const RESPONSIVE_WIDTHS = [400, 800, 1200];
const WEBP_QUALITY = 80;
const SUPPORTED_EXTS = ['.jpg', '.jpeg', '.png'];

// Pattern to detect already-generated variant files anywhere in the filename
const VARIANT_PATTERN = /-\d+w/;

function isSourceImage(fileName) {
  // Skip if it's a WebP file (already converted)
  if (fileName.endsWith('.webp')) {
    return false;
  }
  // Skip if it contains any responsive variant pattern (e.g., -400w, -800w, -1200w)
  // This catches cascaded variants like -400w-800w.jpg, -1200w-1200w.jpg, etc.
  if (VARIANT_PATTERN.test(fileName)) {
    return false;
  }
  return true;
}

async function getAllImageFiles(dir) {
  const files = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getAllImageFiles(fullPath)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTS.includes(ext) && isSourceImage(entry.name)) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

function getOutputPaths(sourcePath) {
  const ext = path.extname(sourcePath);
  const baseName = path.basename(sourcePath, ext);
  // Output to optimized directory maintaining relative structure
  const relativePath = path.relative(SOURCE_DIR, path.dirname(sourcePath));
  const outputDir = path.join(OUTPUT_DIR, relativePath);
  const outputs = [];

  // WebP at original dimensions
  outputs.push({
    path: path.join(outputDir, `${baseName}.webp`),
    format: 'webp',
    width: null,
    quality: WEBP_QUALITY,
  });

  // Responsive variants as WebP only
  for (const width of RESPONSIVE_WIDTHS) {
    outputs.push({
      path: path.join(outputDir, `${baseName}-${width}w.webp`),
      format: 'webp',
      width,
      quality: WEBP_QUALITY,
    });
  }

  return outputs;
}

async function shouldSkip(sourcePath, targetPath) {
  try {
    const [sourceStat, targetStat] = await Promise.all([fs.stat(sourcePath), fs.stat(targetPath)]);
    // Skip if target exists and is newer than source
    return targetStat.mtimeMs > sourceStat.mtimeMs;
  } catch {
    return false; // Target doesn't exist or error
  }
}

async function processImage(sourcePath) {
  const outputs = getOutputPaths(sourcePath);
  const results = { generated: 0, skipped: 0, errors: 0 };

  for (const output of outputs) {
    const shouldSkipFile = await shouldSkip(sourcePath, output.path);

    if (shouldSkipFile) {
      results.skipped++;
      continue;
    }

    try {
      // Ensure output directory exists
      await fs.mkdir(path.dirname(output.path), { recursive: true });

      let pipeline = sharp(sourcePath);

      if (output.width) {
        pipeline = pipeline.resize({
          width: output.width,
          withoutEnlargement: true, // Don't upscale
        });
      }

      // All outputs are WebP
      pipeline = pipeline.webp({ quality: output.quality });

      await pipeline.toFile(output.path);
      results.generated++;
    } catch (error) {
      console.error(`Error processing ${sourcePath} -> ${output.path}:`, error.message);
      results.errors++;
    }
  }

  return results;
}

async function main() {
  console.log('🔍 Scanning for images in', SOURCE_DIR);

  const imageFiles = await getAllImageFiles(SOURCE_DIR);

  if (imageFiles.length === 0) {
    console.log('✅ No images found to optimize');
    return;
  }

  console.log(`📸 Found ${imageFiles.length} source image(s)`);

  let totalGenerated = 0;
  let totalSkipped = 0;
  let totalErrors = 0;

  for (const file of imageFiles) {
    const relPath = path.relative(SOURCE_DIR, file);
    console.log(`\n🔄 Processing: ${relPath}`);

    const results = await processImage(file);
    totalGenerated += results.generated;
    totalSkipped += results.skipped;
    totalErrors += results.errors;

    if (results.generated > 0 || results.skipped > 0) {
      console.log(`   Generated: ${results.generated}, Skipped: ${results.skipped}`);
    }
    if (results.errors > 0) {
      console.log(`   ⚠️ Errors: ${results.errors}`);
    }
  }

  console.log('\n📊 Summary:');
  console.log(`   ✅ Generated: ${totalGenerated}`);
  console.log(`   ⏭️  Skipped:  ${totalSkipped}`);
  console.log(`   ❌ Errors:   ${totalErrors}`);
  console.log('\n✨ Image optimization complete!');
}

main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
