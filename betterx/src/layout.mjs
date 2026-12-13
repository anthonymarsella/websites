import { icon } from './svg.mjs';

export const SITE = {
  url: 'https://www.simplybetterx.com',
  name: 'BetteRx',
  legal: 'BetteRx Compounding Inc.',
  email: 'info@simplybetterx.com',
  phone: '+1 (401) 208-2050',
  tel: '+14012082050',
  street: '250B Centerville Rd',
  city: 'Warwick', region: 'RI', zip: '02886',
  linkedin: 'https://www.linkedin.com/company/simplybetterx',
  x: 'https://x.com/betterxinc',
  // Form endpoint. Set FORM_ENDPOINT at build time, e.g. https://formspree.io/f/abcd1234,
  // or "netlify" to use Netlify Forms. Until configured, submissions open a pre-filled email.
  formEndpoint: process.env.FORM_ENDPOINT || 'https://formspree.io/f/YOUR_FORM_ID',
  videos: ['FIeu-aR7NOM'],
};
export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('250B Centerville Rd, Warwick, RI 02886');

const NAV = [
  ['Our story', '/company'],
  ['For patients', '/patients'],
  ['For pharmacies', '/product'],
  ['Safety', '/safety'],
  ['Investors', '/investors'],
  ['Press', '/press-and-blogs'],
];

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legal,
  alternateName: ['BetteRx', 'Vitae Industries'],
  url: SITE.url,
  logo: SITE.url + '/icon-512.png',
  email: SITE.email,
  telephone: SITE.phone,
  description: 'BetteRx is advancing personalized medicine, and making compounded medication safer and more accessible, through technology. Formed to acquire the assets of Vitae Industries, BetteRx makes the AutoCompounder, a benchtop automated compounding system for 503A pharmacies.',
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.zip, addressCountry: 'US' },
  sameAs: [SITE.linkedin, SITE.x],
  founder: { '@type': 'Person', name: 'Anthony Marsella' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function layout({ path, title, description, body, schema = [], ogImage = '/og-image.png', solidHeader = false, noindex = false }) {
  const canonical = SITE.url + (path === '/' ? '/' : path);
  const year = new Date().getFullYear();
  const cur = (href) => (href === path ? ' aria-current="page"' : '');
  const ld = [orgSchema, ...schema].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BetteRx">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@betterxinc">
<meta name="twitter:image" content="${SITE.url}${ogImage}">
<link rel="preload" href="/assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/styles.css">
<script src="/assets/js/main.js" defer></script>
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="announce"><div class="wrap announce__in"><span class="announce__dot" aria-hidden="true"></span><span><strong>Under construction.</strong> We’re building the next-generation AutoCompounder.</span><a href="/company#next">See where we’re going ${icon.arrow}</a></div></div>
<header class="hdr${solidHeader ? ' hdr--solid' : ''}">
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="/" aria-label="BetteRx home"><img src="/assets/img/brand/betterx-outline.svg" alt="BetteRx" width="117" height="42"></a>
    <nav class="nav" aria-label="Primary">${NAV.map(([t, h]) => `<a href="${h}"${cur(h)}>${t}</a>`).join('')}</nav>
    <a class="btn btn--primary btn--sm hdr__cta" href="/contact">Get in touch</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span></button>
  </div>
</header>
<nav id="mnav" class="mnav" aria-label="Mobile">
  ${NAV.map(([t, h]) => `<a href="${h}"${cur(h)}>${t}${icon.arrow}</a>`).join('')}
  <a href="/learn"${cur('/learn')}>Knowledge base${icon.arrow}</a>
  <a class="btn btn--primary btn--lg" href="/contact">Get in touch</a>
</nav>
<main id="main">
${body}
</main>
<dialog id="video-modal" class="modal" aria-label="AutoCompounder video">
  <button class="modal__close" type="button" aria-label="Close video">${icon.close}</button>
  <div class="modal__frame"></div>
</dialog>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__grid">
      <div class="ftr__brand">
        <img src="/assets/img/brand/betterx-outline-white.svg" alt="BetteRx" width="122" height="44" loading="lazy">
        <p>Advancing personalized medicine, and making compounded medication safer and more accessible, through technology.</p>
        <div class="ftr__contact">
          <a href="mailto:${SITE.email}">${SITE.email}</a>
          <a href="tel:${SITE.tel}">${SITE.phone}</a>
          <a href="${mapsUrl}" rel="noopener">${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}</a>
        </div>
        <div class="ftr__social">
          <a href="${SITE.linkedin}" rel="noopener" aria-label="BetteRx on LinkedIn">${icon.linkedin}</a>
          <a href="${SITE.x}" rel="noopener" aria-label="BetteRx on X">${icon.x}</a>
        </div>
      </div>
      <div><h2>Explore</h2><ul><li><a href="/patients">For patients</a></li><li><a href="/product">For pharmacies</a></li><li><a href="/#how-it-works">How it works</a></li><li><a href="/product#specs">Specifications</a></li><li><a href="/product#faq">FAQ</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="/company">Our story</a></li><li><a href="/company#next">What’s next</a></li><li><a href="/company#team">Team</a></li><li><a href="/investors">Investors</a></li><li><a href="/press-and-blogs">Press</a></li><li><a href="/contact">Contact</a></li></ul></div>
      <div><h2>Resources</h2><ul><li><a href="/learn">Knowledge base</a></li><li><a href="/safety">Safety &amp; compliance</a></li><li><a href="https://dscsagovernance.org/" rel="noopener">PDG</a></li><li><a href="/contact?interest=Beta%20program">Beta program</a></li><li><a href="/contact?interest=Demo">Book a demo</a></li></ul></div>
      <div><h2>Legal</h2><ul><li><a href="/privacy-policy">Privacy policy</a></li><li><a href="/terms-and-condition">Terms &amp; conditions</a></li></ul></div>
    </div>
    <div class="ftr__bar"><span>© ${year} ${SITE.legal}</span><span>Formerly Vitae Industries · Warwick, Rhode Island</span></div>
  </div>
</footer>
</body>
</html>
`;
}
