import { Pipe, PipeTransform } from '@angular/core';

const FALLBACK_IMAGE = '/assets/images/optimized/cards/card-1-royal-wedding.webp';
const RESPONSIVE_WIDTHS = [400, 800, 1200];

function toOptimizedBase(imageUrl: string): string | null {
  if (!imageUrl.startsWith('/assets/')) {
    return null; // External URL — no local optimized variants
  }
  return imageUrl
    .replace('/assets/images/', '/assets/images/optimized/')
    .replace(/\.(jpeg|jpg|png)$/, '');
}

/**
 * Converts a data image URL to the optimized (pre-generated WebP) asset path.
 *
 * - `/assets/images/cards/xxx.jpeg` → `/assets/images/optimized/cards/xxx.webp`
 * - External URLs (e.g. Unsplash) → returned unchanged
 * - Empty/missing → default optimized card image
 *
 * Use with NgOptimizedImage's `ngSrc` (never `ngSrcset` — static hosting).
 */
@Pipe({
  name: 'optimizedUrl',
  standalone: true,
})
export class OptimizedUrlPipe implements PipeTransform {
  transform(imageUrl: string | undefined | null): string {
    if (!imageUrl) {
      return FALLBACK_IMAGE;
    }

    const base = toOptimizedBase(imageUrl);
    return base ? `${base}.webp` : imageUrl;
  }
}

/**
 * Builds a plain `srcset` value pointing at the pre-generated width variants.
 *
 * - `/assets/images/cards/xxx.jpeg` →
 *   `/assets/images/optimized/cards/xxx-400w.webp 400w, ... 800w, ... 1200w`
 * - External URLs → '' (no srcset; the browser loads `ngSrc` directly)
 *
 * Use via `[attr.srcset]` alongside `ngSrc` — never via `ngSrcset`,
 * which generates `?width=` loader URLs that 404 on static hosting.
 */
@Pipe({
  name: 'optimizedSrcset',
  standalone: true,
})
export class OptimizedSrcsetPipe implements PipeTransform {
  transform(imageUrl: string | undefined | null): string {
    if (!imageUrl) {
      return '';
    }

    const base = toOptimizedBase(imageUrl);
    if (!base) {
      return '';
    }

    return RESPONSIVE_WIDTHS.map((w) => `${base}-${w}w.webp ${w}w`).join(', ');
  }
}
