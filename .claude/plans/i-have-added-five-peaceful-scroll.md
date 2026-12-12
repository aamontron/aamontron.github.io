# Plan: Replace Dummy Images with Actual Product Photos

## Context
- User added 5 product photos to `docs/` folder (WhatsApp Images)
- Current `invitations.json` uses Unsplash placeholder URLs for 6 cards
- Need to replace with actual product images, properly named and organized

## Current State
- 5 images in `docs/`: `WhatsApp Image 2026-12-12 at 18.13.52.jpeg` through `.54.jpeg`
- 6 cards in `invitations.json` (card-1 through card-6)
- Card IDs: card-1 (Royal Wedding), card-2 (Rice Ceremony), card-3 (Birthday), card-4 (Griha Pravesh), card-5 (Pohela Boishakh), card-6 (Anniversary)
- Images served from `public/` folder per angular.json config

## Plan

### 1. Create assets folder structure
```
public/assets/images/cards/
```

### 2. Rename and move images
Map 5 WhatsApp images to 5 cards (one card won't have custom image - will keep Unsplash):
| Original File | New Name | Card ID |
|---|---|---|
| WhatsApp Image 2026-12-12 at 18.13.52.jpeg | card-1-royal-wedding.jpeg | card-1 |
| WhatsApp Image 2026-12-12 at 18.13.53 (1).jpeg | card-2-rice-ceremony.jpeg | card-2 |
| WhatsApp Image 2026-12-12 at 18.13.53.jpeg | card-3-birthday.jpeg | card-3 |
| WhatsApp Image 2026-12-12 at 18.13.54 (1).jpeg | card-4-griha-pravesh.jpeg | card-4 |
| WhatsApp Image 2026-12-12 at 18.13.54.jpeg | card-5-pohela-boishakh.jpeg | card-5 |

Card-6 (Anniversary) will keep Unsplash placeholder.

### 3. Update invitations.json
- Change `imageUrl` for card-1 through card-5 to `/assets/images/cards/card-X-*.jpeg`
- Update `gallery` arrays to use same local images
- Keep card-6 on Unsplash

### 4. Verify build and display
- Run `npm run build` to ensure assets are copied
- Check home page featured cards, catalogue, and card detail pages

## Files to Modify
1. `public/assets/images/cards/` - new folder with 5 renamed images
2. `src/app/data/invitations.json` - update imageUrl and gallery paths

## Verification
- `npm run build` - confirm assets copied to dist
- `ng serve` - visually verify images load on home, catalogue, and detail pages