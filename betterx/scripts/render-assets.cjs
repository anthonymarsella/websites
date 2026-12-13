// Renders brand images (Open Graph card, video posters) from HTML templates with Playwright.
// Usage: node scripts/render-assets.cjs   (needs `playwright` + Chromium available)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { execFileSync } = require('child_process');
const SITE = path.join(__dirname, '..', 'site');
const A = (p) => 'file://' + path.join(SITE, p);
const fonts = `@font-face{font-family:"Inter Tight";src:url(${A('assets/fonts/inter-tight.woff2')})}@font-face{font-family:"Inter";src:url(${A('assets/fonts/inter.woff2')})}`;
const glow = `radial-gradient(45% 60% at 75% 45%,rgba(37,99,235,.45),transparent 70%),radial-gradient(30% 40% at 15% 90%,rgba(37,99,235,.25),transparent 70%),radial-gradient(25% 30% at 90% 10%,rgba(20,184,166,.15),transparent 70%),#0A1024`;

const ogT = (art) => `<html><head><style>${fonts}*{margin:0}body{width:1200px;height:630px;background:${glow};font-family:Inter;overflow:hidden;position:relative}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.08) 1px,transparent 1px);background-size:22px 22px}
.copy{position:absolute;left:72px;top:72px;bottom:72px;width:560px;display:flex;flex-direction:column;justify-content:space-between}
.logo{height:46px;width:auto;align-self:flex-start}
.e{color:#7DD3C8;font-size:18px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;margin-bottom:20px}
h1{font-family:"Inter Tight";color:#fff;font-size:82px;line-height:.98;letter-spacing:-.045em;font-weight:600}
.s{color:#A9B4C8;font-size:22px}
.m{position:absolute;right:56px;top:95px;width:470px;padding:24px;border-radius:28px;background:#fff;box-shadow:0 40px 80px -20px rgba(0,0,0,.55)}.m svg{width:100%;height:auto;display:block}
</style></head><body><div class="dots"></div><div class="m">${art.one}</div>
<div class="copy"><img class="logo" src="${A('assets/img/brand/betterx-outline-white.svg')}"><div><p class="e">Personalized medicine</p><h1>Medicine,<br>made for you.</h1></div><p class="s">Safer, more accessible compounded medication, through technology.</p></div></body></html>`;

const poster = (bg, kicker, title) => `<html><head><style>${fonts}*{margin:0}body{width:1600px;height:900px;overflow:hidden;position:relative;font-family:Inter;background:#0A1024}
.bg{position:absolute;right:60px;top:40px;width:760px;opacity:.9}.bg svg{width:100%;height:auto;display:block}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,16,36,.92) 0%,rgba(10,16,36,.7) 38%,rgba(10,16,36,.05) 75%),linear-gradient(0deg,rgba(10,16,36,.6),transparent 40%)}
.c{position:absolute;left:96px;bottom:96px;display:flex;flex-direction:column;gap:22px}
.logo{height:40px;width:auto;align-self:flex-start;margin-bottom:12px}
.k{color:#7DD3C8;font-weight:600;font-size:22px;letter-spacing:.14em;text-transform:uppercase}
h1{font-family:"Inter Tight";color:#fff;font-size:88px;line-height:1;letter-spacing:-.04em;font-weight:600;max-width:900px}
</style></head><body><div class="bg">${bg}</div><div class="sh"></div><div class="c"><img class="logo" src="${A('assets/img/brand/betterx-logo-white.svg')}"><p class="k">${kicker}</p><h1>${title}</h1></div></body></html>`;

(async () => {
  const svg = await import('../src/svg.mjs');
  const art = { one: svg.madeForOne('og1'), ng: svg.nextGen('pv1') };
  const og = ogT(art);
  const b = await chromium.launch();
  const shot = async (html, w, h, out, type) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const tmp = path.join(SITE, '.tmp-render.html'); fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: out, type: type || 'png' }); await p.close(); fs.unlinkSync(tmp);
  };
  await shot(og, 1200, 630, path.join(SITE, 'og-image.png'));
  await shot(poster(art.ng, 'Product film', 'System demonstration'), 1600, 900, path.join(os.tmpdir(), 'video.png'));
  await b.close();
  // WebP posters via ImageMagick
  execFileSync('convert', [path.join(os.tmpdir(), 'video.png'), '-quality', '84', path.join(SITE, 'assets/img/video.webp')]);
  console.log('Rendered og-image.png and video poster');
})();
