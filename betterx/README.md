# BetteRx website (simplybetterx.com)

A static site with no runtime dependencies. The deployable output is committed in `site/`.

## Structure

- `src/layout.mjs`: shared head, header, footer and structured data, plus site config (contact details, form endpoint, video IDs)
- `src/pages.mjs`: all page content (Home, For patients, For pharmacies, Safety, Our story, Investors, Press, Knowledge base, Contact, legal pages, 404)
- `src/svg.mjs`: icons, the isometric step illustrations, the U.S. map, the "made for one" capsule grid and the next-generation blueprint (an abstract outline: the new machine is deliberately not shown)
- `site/assets/css/styles.css` and `site/assets/js/main.js`: design system and behaviour, edited directly
- `scripts/render-assets.cjs`: renders `og-image.png` and the video posters (needs Playwright)
- `docs/image-review.jpg`: originals next to the new images, for approval

## Build

```bash
node build.mjs                                            # regenerates site/*.html, sitemap, robots
FORM_ENDPOINT=https://formspree.io/f/XXXX node build.mjs  # sets the form endpoint
FORM_ENDPOINT=netlify node build.mjs                      # uses Netlify Forms instead
```

Until a form endpoint is set, form submissions open a pre-filled email to info@simplybetterx.com, so no inquiry is lost.

## Deploy

- **Vercel:** create a project with Root Directory `betterx`. `vercel.json` sets the output to `site/`, clean URLs and the `/vitae-survey` → `/contact` redirect.
- **Netlify / Cloudflare Pages:** set the publish directory to `betterx/site`. `_redirects` and `_headers` are included.

All existing paths still resolve: `/`, `/contact`, `/press-and-blogs`, `/learn`, `/privacy-policy`, `/terms-and-condition`.

## Content still needed from BetteRx

Placeholders appear on the site as yellow `[bracketed]` tags. Search the code for `ph(`.

- Product specs: throughput, dose accuracy, power, weight, warranty, support hours, formulary list link
- Investors: market size, revenue per installation, financials and raise, patents
- Company: year of the Vitae acquisition, and a bio for Anthony Marsella
- Safety: quality system and validation details
- Press: the exact New York Post article URL (it currently links to a NY Post search)
- Map: real installation locations (the current dots are illustrative and labelled as such)
- Headshots: a higher-resolution photo of Anthony Marsella, and a sharper photo of Tom DePetrillo for the memorial
- Vitae photos: higher-resolution photos of the original Vitae AutoCompounder (the only one available is 474×315, upscaled 2×)
- Story: the BetteRx deck and marketing material, to check the mission, beliefs and investor copy against
- Video: confirm the System Demonstration footage doesn't show the retired side-cart design; send the re-edited "Introducing BetteRx" video when ready
