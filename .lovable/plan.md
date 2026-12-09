# Mill Creek 2027 Paint Colors Banner

## Scope
- Confirmed the requested file does **not** currently exist.
- Plan only now: no generation, spending, or website changes until approval.
- After approval, create exactly one new project file: `public/images/blog/paint-colors-of-the-year-2027-mill-creek-wa.webp`.
- Do not modify any existing image, article, sitemap, robots file, redirects, llms files, or SEO scripts. Do not publish.

## Image composition
Generate one photorealistic, wide living-room image with the Lovable image CLI, using its default image model and quality at a 16:9 aspect ratio.

The scene will show a Pacific Northwest home in December, with soft overcast winter daylight through large windows and dark evergreen trees outside. The main wall will be soft, light, muted herbal green with a subtle yellow undertone. One built-in bookshelf will be deep, rich forest green. Include a light ceiling, light trim, natural wood flooring, and simple neutral furniture.

Omit optional paint swatches to keep the composition clean. Use color descriptions rather than paint brand or product names in the generation prompt. Exclude all readable text, letters, numbers, logos, labeled paint cans, people, faces, and Christmas or holiday decorations.

## Technical steps
1. Recheck the destination immediately before generation. If it exists, stop and report it; never overwrite it.
2. Check generation pricing and remaining credits before rendering. Ask for spending approval if the estimate is unclear, totals 5 credits or more, or exceeds the reported balance.
3. Generate one source image into `/tmp`, keeping all intermediate files outside the project.
4. Visually inspect the source for the requested wall colors, winter lighting, evergreen view, realistic furnishings, and excluded elements.
5. Use Pillow to resize with Lanczos resampling and, only if necessary, minimally crop to exactly **1600×900** without losing the bookshelf or window view.
6. Encode as WebP, starting around quality 82 with compression method 6. Lower encoding quality incrementally if needed until the file is strictly **under 250,000 bytes**, while keeping dimensions unchanged. Compression attempts do not require additional image generation.
7. Reopen the final WebP and verify format, exact dimensions, byte size, and visual quality. If the composition fails review, report the issue rather than generating another image without approval.
8. Recheck that the destination is still absent, then copy only the verified WebP to the requested path. Verify that the only new website file is the banner and existing project files remain untouched.

## Completion report
Report the final path, **1600×900** dimensions, exact byte size, and confirmation that no article or other website file was changed and nothing was published.
