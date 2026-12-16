# Three image files only

## Confirmed before planning
- All three requested destination files are absent.
- The two exact Kenmore captions map to `kenmore-exterior-house-painting.webp.asset.json` and `kenmore-red-front-door-painting.webp.asset.json` in `src/assets/`.
- Both photos are recorded as 1200×1600 in the Kenmore project data; actual downloaded dimensions will be verified before conversion.

## 1. Kirkland blog banner
Create only `public/images/blog/exterior-paint-colors-kirkland-wa.webp`.

Generate one photorealistic 16:9 image using the Lovable image CLI, with its default model and quality. Use a Kirkland-style Craftsman home with a freshly painted mid-tone blue-gray body, soft white trim, and a rich accent front door. Include soft overcast winter daylight, evergreens, a damp lawn, and several large plain painted sample boards leaning beside the porch. No people, faces, readable text, numbers, logos, brands, holiday decorations, or government seals.

This generation is limited to the explicitly requested blog banner; no service-area imagery will be replaced. Visually inspect the result before saving it.

## 2. Kenmore JPG copies
Download the exact existing hosted photos through the URLs in their asset pointers, resolved against `https://arclightpainting.lovable.app`, into temporary storage. Stop if either source cannot be retrieved or decoded; do not substitute another photo.

Create these unlinked local copies:
- `public/images/gbp/kenmore-exterior-house-painting.jpg`
- `public/images/gbp/kenmore-red-front-door-painting.jpg`

Preserve each photo's full composition and actual pixel dimensions: no cropping, resizing, retouching, or regeneration. JPEG is lossy, so “same pixels” means the same dimensions and content, not byte-identical decoded pixels. Encode at quality approximately 85, optimized, under 1,000,000 bytes each.

## Technical preparation and checks
1. Recheck all three destination paths immediately before work; stop if any exists.
2. Check remaining media credits before generating. One default banner render is estimated below 1 credit; JPG conversion uses no generation credits. Ask before proceeding if pricing becomes unclear or reaches 5 credits.
3. Keep generation output, downloads, and conversion intermediates under `/tmp/`.
4. Resize the generated banner with high-quality resampling to exactly 1600×900, using only minimal aspect-ratio correction if needed. Encode WebP starting around quality 82 and reduce incrementally until below 250,000 bytes.
5. Reopen all outputs and verify their formats, dimensions, byte sizes, and visible content. If the JPG size requirement cannot be met near quality 85 without changing dimensions, stop and report.
6. Save the three verified files at the exact requested local destinations without overwriting anything. No new asset pointers or page links are needed for these explicitly requested files.
7. Confirm the only deliverable changes are these three new images; existing images and all site content/configuration remain unchanged. Report dimensions and byte sizes for each. Do not publish.

## Scope exclusions
No edits to `blogPosts.ts`, sitemap, robots, redirects or their map, `llms.txt`, SEO scripts, pages, existing images, or other project files. If completing the request requires any additional change, stop and report instead.
