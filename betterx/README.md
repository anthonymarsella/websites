# BetteRx website (simplybetterx.com)

A static site with no runtime dependencies. The deployable output is committed in `site/`.

## Structure

- `src/layout.mjs`: shared head, header, footer and structured data, plus site config (contact details, form endpoint, video IDs)
- `src/pages.mjs`: all page content (Home, Product, Safety, Company, Investors, Press, Knowledge base, Contact, legal pages, 404)
- `src/svg.mjs`: icons, the isometric step illustrations and the U.S. map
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
- Company: year of the Vitae acquisition, and team bios (all except Daniel DeCiccio)
- Safety: quality system and validation details
- Press: the exact New York Post article URL (it currently links to a NY Post search)
- Map: real installation locations (the current dots are illustrative and labelled as such)
- Headshots: higher-resolution photos of Anthony Marsella and Richard Nicholson, and a new photo of Thomas DePetrillo
