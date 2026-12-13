import { icon, stepArt, usMap, madeForOne, nextGen } from './svg.mjs';
import { SITE, mapsUrl } from './layout.mjs';

const ph = (t) => `<span class="ph">[${t}]</span>`;

/* ---------------- shared data ---------------- */
export const MISSION = 'To advance personalized medicine, and make compounded medication safer and more accessible, through technology.';

export const TEAM = [
  { name: 'Anthony Marsella', role: 'Founder & CEO', img: 'anthony-marsella' },
  { name: 'Daniel DeCiccio', role: 'Co-Founder & CTO', img: 'daniel-deciccio', bio: 'Biomedical engineer (Brown University). Began developing the AutoCompounder in 2014.' },
];

// In memoriam: our mentor and partner, former Board Chairman.
export const MEMORIAM = { name: 'Thomas DePetrillo', role: 'Partner & former Board Chairman', img: 'thomas-depetrillo' };

export const PRESS = [
  { outlet: 'Bloomberg', cls: 'bloomberg', date: 'December 2017', iso: '2017-12-14', title: 'This Toaster-Size 3D Printer Can Make Drugs', url: 'https://www.bloomberg.com/news/articles/2017-12-14/this-toaster-size-3d-printer-can-make-drugs', img: 'vitae-autocompounder-480', summary: 'Bloomberg profiled the original Vitae AutoCompounder: a compact, benchtop system built to let neighborhood compounding pharmacies make pills and gummies on site.' },
  { outlet: 'The New York Times', cls: 'nyt', date: 'February 2023', iso: '2023-02-20', title: 'A Fraught New Frontier in Telehealth: Ketamine', url: 'https://www.nytimes.com/2023/02/20/us/ketamine-telemedicine.html', summary: 'The Times’ reporting on telehealth and compounded medication cited Vitae Industries, the company whose technology BetteRx now carries forward.' },
  // TODO(BetteRx): replace with the exact New York Post article URL.
  { outlet: 'New York Post', cls: 'nypost', date: 'April 2020', iso: '2020-04-01', title: '3D printing firm focuses on ventilator parts in coronavirus fight', url: 'https://nypost.com/?s=Vitae+Industries', summary: 'During COVID-19, Vitae Industries turned its 3D printing capability to ventilator connectors for hospitals.' },
];

const outletMark = (p, extra = '') => `<span class="outlet outlet--${p.cls} ${extra}">${p.outlet}</span>`;

// The original Vitae AutoCompounder (only source photo is 474×315; flagged for a higher-res replacement).
const vitaeImg = (sizes = '(min-width:1024px) 600px, 100vw') => `<img src="/assets/img/vitae-autocompounder-960.webp" srcset="/assets/img/vitae-autocompounder-480.webp 474w, /assets/img/vitae-autocompounder-960.webp 948w" sizes="${sizes}" width="948" height="630" alt="The original Vitae Industries AutoCompounder: a white print head marked Vitae dispensing doses into green trays" loading="lazy" decoding="async">`;

const stats = (light = false) => `<div class="stats${light ? ' stats--light' : ''}">
  <div class="stat" data-count="300"><div class="stat__value"><span class="n">300</span><em>+</em></div><div class="stat__label">compound formulary APIs</div></div>
  <div class="stat" data-count="28"><div class="stat__value"><span class="n">28</span></div><div class="stat__label">pharmacy installations nationwide</div></div>
  <div class="stat" data-count="500"><div class="stat__value"><span class="n">500</span><em>K+</em></div><div class="stat__label">doses dispensed by AutoCompounders</div></div>
</div>`;

const person = (p, bio = false) => `<article class="person">
  <div class="person__img"><img src="/assets/img/team/${p.img}.webp" width="800" height="800" alt="Portrait of ${p.name}" loading="lazy" decoding="async"></div>
  <div><h3>${p.name}</h3><p class="person__role">${p.role}</p>${bio ? `<p class="person__bio">${p.bio || ph(`Bio for ${p.name.split(',')[0]} from BetteRx`)}</p>` : ''}</div>
</article>`;

const memorialCard = (m = MEMORIAM) => `<article class="person person--memoriam">
  <div class="person__img"><img src="/assets/img/team/${m.img}.webp" width="800" height="800" alt="Portrait of ${m.name}" loading="lazy" decoding="async"></div>
  <div><p class="memoriam__k">In memoriam</p><h3>Tom DePetrillo</h3><p class="person__role">${m.role}</p><p class="person__bio">Our mentor and partner. Rest in peace.</p></div>
</article>`;

const pressRow = () => `<div class="press-row">${PRESS.map((p) => `<a class="outlet outlet--${p.cls}" href="${p.url}" rel="noopener" aria-label="${p.outlet}: ${p.title} (opens external site)">${p.outlet}</a>`).join('')}</div>`;

const pressCards = () => `<div class="pcards">${PRESS.map((p, k) => `<a class="pcard rv rv-d${k + 1}" href="${p.url}" rel="noopener">
  <div class="pcard__top">${p.img ? `<img src="/assets/img/${p.img}.webp" alt="" width="474" height="315" loading="lazy" decoding="async">` : ''}${outletMark(p, 'pcard__mark')}</div>
  <div class="pcard__body"><p class="pcard__meta"><time datetime="${p.iso}">${p.date}</time> · ${p.outlet}</p><h3>${p.title}</h3><p>${p.summary}</p><span class="link">Read the article ${icon.external}</span></div>
</a>`).join('')}</div>`;

const ctaBlock = ({
  eyebrow = 'Build it with us',
  title = 'Help us build the future of personalized medicine.',
  text = 'Whether you run a compounding pharmacy, invest in health technology, or simply believe medicine should fit the person, we’d like to hear from you.',
  primary = ['Get in touch', '/contact'],
  secondary = ['Book a pharmacy demo', '/contact?interest=Demo'],
  link = ['Investor inquiries', '/investors'],
} = {}) => `<section class="sec" aria-labelledby="cta-t"><div class="wrap">
  <div class="cta dark rv">
    <div class="cta__grid">
      <div style="display:grid;gap:18px"><p class="eyebrow">${eyebrow}</p><h2 id="cta-t" class="h2">${title}</h2><p class="lead">${text}</p></div>
      <div style="display:grid;gap:18px;justify-items:start">
        <div class="cta__actions"><a class="btn btn--primary btn--lg" href="${primary[1]}"${primary[1].startsWith('http') ? ' rel="noopener"' : ''}>${primary[0]} ${icon.arrow}</a>${secondary ? `<a class="btn btn--glass btn--lg" href="${secondary[1]}"${secondary[1].startsWith('http') ? ' rel="noopener"' : ''}>${secondary[0]}</a>` : ''}</div>
        ${link ? `<a class="link" href="${link[1]}">${link[0]} ${icon.arrow}</a>` : ''}
      </div>
    </div>
  </div>
</div></section>`;

const videoCard = (id, title, sub) => `<div class="rv">
  <button class="lite" type="button" data-yt="${id}" aria-label="Play video: ${title}">
    <img src="/assets/img/video.webp" width="1600" height="900" alt="" loading="lazy" decoding="async">
    <span class="lite__play">${icon.play}</span>
  </button>
  <div class="video-meta"><h3>${title}</h3><span class="small muted">${sub}</span></div>
</div>`;

const INTERESTS = [['Demo', 'Pharmacy demo'], ['Beta program', 'Beta program'], ['Investing', 'Investing'], ['Press', 'Press'], ['Other', 'Something else']];

const form = ({ id, subject, interest = true, investor = false, submit = 'Send message', successTitle = 'Thank you. We’ll be in touch.', successText = 'A member of the BetteRx team will reply within one business day.' }) => `<form class="form" id="${id}" name="${id}" method="POST" action="${SITE.formEndpoint === 'netlify' ? '/' : SITE.formEndpoint}" data-endpoint="${SITE.formEndpoint}" data-netlify="true" netlify-honeypot="_gotcha">
  <input type="hidden" name="form-name" value="${id}"><input type="hidden" name="_subject" value="${subject}">
  <div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
  <div class="form__row form__row--2">
    <div class="field"><label for="${id}-name">Name <span class="req" aria-hidden="true">*</span></label><input class="input" id="${id}-name" name="name" autocomplete="name" required></div>
    ${investor
      ? `<div class="field"><label for="${id}-firm">Firm <span class="req" aria-hidden="true">*</span></label><input class="input" id="${id}-firm" name="firm" autocomplete="organization" required></div>`
      : `<div class="field"><label for="${id}-org">Pharmacy or organization</label><input class="input" id="${id}-org" name="organization" autocomplete="organization"></div>`}
  </div>
  <div class="form__row form__row--2">
    <div class="field"><label for="${id}-role">I am a…</label>${investor
      ? `<select class="input" id="${id}-role" name="role"><option value="">Select…</option><option>Venture capital</option><option>Strategic / corporate</option><option>Health system</option><option>Angel / family office</option><option>Other</option></select>`
      : `<select class="input" id="${id}-role" name="role"><option value="">Select…</option><option>Pharmacy owner</option><option>Pharmacist</option><option>Pharmacy technician</option><option>Veterinary pharmacy</option><option>Prescriber</option><option>Patient</option><option>Investor</option><option>Journalist</option><option>Other</option></select>`}</div>
    ${investor ? `<div class="field"><label for="${id}-phone">Phone</label><input class="input" id="${id}-phone" name="phone" type="tel" autocomplete="tel"></div>` : `<div class="field"><label for="${id}-state">State</label><input class="input" id="${id}-state" name="state" autocomplete="address-level1"></div>`}
  </div>
  <div class="form__row ${investor ? '' : 'form__row--2'}">
    <div class="field"><label for="${id}-email">Email <span class="req" aria-hidden="true">*</span></label><input class="input" id="${id}-email" name="email" type="email" autocomplete="email" required></div>
    ${investor ? '' : `<div class="field"><label for="${id}-phone">Phone</label><input class="input" id="${id}-phone" name="phone" type="tel" autocomplete="tel"></div>`}
  </div>
  ${interest ? `<fieldset class="field"><legend>I’m interested in</legend><div class="choices">${INTERESTS.map(([v, l], k) => `<label class="choice"><input type="radio" name="interest" value="${v}"${k === 0 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>` : '<input type="hidden" name="interest" value="Investing">'}
  <div class="field"><label for="${id}-msg">Message</label><textarea class="input" id="${id}-msg" name="message" rows="4"></textarea></div>
  <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between"><p class="form__note">By submitting, you agree to our <a href="/privacy-policy">privacy policy</a>.</p><button class="btn btn--primary btn--lg" type="submit">${submit}</button></div>
  <p class="form__error" role="alert">Something went wrong. Please email <a href="mailto:${SITE.email}">${SITE.email}</a> or call ${SITE.phone}.</p>
  <div class="form__status" role="status" tabindex="-1"><h3>${successTitle}</h3><p>${successText}</p></div>
</form>`;

/* ---------------- FAQ ---------------- */
export const FAQ = [
  ['How does the AutoCompounder improve margins and personalization?', 'The AutoCompounder allows you to:', ['Print multiple API strengths from a single formula.', 'Reduce formula preparation time, saving on ingredient costs.', 'Produce ready-to-dispense dosage forms without the need for additional processing like scraping or polishing.']],
  ['Is the AutoCompounder suitable for all pharmacies?', 'Yes, the AutoCompounder is designed for pharmacies looking to improve efficiency and precision in compounding of non-sterile products while expanding their ability to produce multiple dosage forms with one machine.'],
  ['Can I customize dosages with the AutoCompounder?', 'Absolutely! The AutoCompounder allows you to enter specific drug strengths and quantities to tailor dosages to individual patient needs.'],
  ['Does the AutoCompounder require extensive training to operate?', 'No, the AutoCompounder is user-friendly and requires minimal training. Our team provides onboarding support to ensure you and your staff can quickly adapt to the system.'],
  ['Can the AutoCompounder handle veterinary compounds?', 'Yes, the AutoCompounder is designed to seamlessly print smaller, precise dosage forms for veterinary needs, accommodating a range of API strengths.'],
];
const faqHtml = () => `<div class="faq">${FAQ.map(([q, a, list], k) => `<details${k === 0 ? ' open' : ''}><summary>${q}<i aria-hidden="true"></i></summary><div class="faq__a"><p>${a}</p>${list ? `<ul>${list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}</div></details>`).join('')}</div>`;
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a, list]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a + (list ? ' ' + list.join(' ') : '') } })) };

/* ---------------- shared blocks ---------------- */
const STEPS = [
  ['prepare', 'Prepare the compound', 'Mix the API with dosage-form-specific inactive ingredients using BetteRx’s vetted formulas.'],
  ['fill', 'Fill and load the cartridge', 'Fill a BetteRx cartridge with the compound and load it into the AutoCompounder.'],
  ['print', 'Make dosages', 'Enter the drug, strength(s) and quantity. Press start and walk away.'],
];
const stepper = () => `<div class="stepper" data-stepper>
  <div role="tablist" aria-label="How the AutoCompounder works" aria-orientation="vertical" class="steps">
    ${STEPS.map(([k, t, d], i) => `<button class="step" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="step__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p><span class="step__bar" aria-hidden="true"></span></button>`).join('')}
  </div>
  <div class="stage">
    ${STEPS.map(([k], i) => `<div class="stage__panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}" aria-hidden="${i !== 0}">${stepArt[k]('a' + k)}</div>`).join('')}
    <p class="stage__cap">Illustration · AutoCompounder workflow</p>
  </div>
</div>`;

const platformCards = (dark = false) => `<div class="platform"><div class="platform__loop" aria-hidden="true"></div><div class="grid grid--3">
  <article class="card card--lift${dark ? ' card--dark' : ''} rv"><div class="card__icon">${icon.hardware}</div><p class="card__k">Hardware</p><h3 class="h3">The AutoCompounder</h3><p>A benchtop compounding system placed in the pharmacy. One machine, multiple dosage forms.</p><ul><li>Pills and gummies on site, on demand</li><li>Multiple strengths from a single formula</li><li>Installed with onboarding support</li></ul></article>
  <article class="card card--lift${dark ? ' card--dark' : ''} rv rv-d1"><div class="card__icon">${icon.flask}</div><p class="card__k">Consumables</p><h3 class="h3">Cartridges + vetted formulary</h3><p>Every run uses BetteRx cartridges and formulas, so usage scales with doses made.</p><ul><li>300+ compound formulary APIs</li><li>Dosage-form-specific inactive ingredients</li><li>BetteRx cartridges</li></ul></article>
  <article class="card card--lift${dark ? ' card--dark' : ''} rv rv-d2"><div class="card__icon">${icon.cloud}</div><p class="card__k">Software &amp; data</p><h3 class="h3">BetteRx Cloud</h3><p>Preparations, batches, cartridges and inventory managed in one place, with a record of every run.</p><ul><li>Guided preparation by drug, strength and quantity</li><li>Batch and cartridge tracking</li><li>Records that support traceability</li></ul></article>
</div></div>`;

/* mission + beliefs */
const BELIEFS = [
  ['Medicine should fit the person.', 'Bodies differ. Doses, forms and ingredients should be able to differ too. Personalized medicine treats the patient in front of you, not the average.'],
  ['Personal must never mean inconsistent.', 'A dose made for one patient deserves the same precision and documentation as one made for millions. That’s what technology is for.'],
  ['Tailored shouldn’t mean scarce.', 'Personalized medication shouldn’t depend on finding the right pharmacist with a free afternoon. Repeatable processes make it available to more people.'],
  ['Pharmacists stay at the center.', 'We build tools for pharmacists, not around them. The pharmacist owns the formula and the judgment. The machine does the precise, repetitive work.'],
];
const beliefs = () => `<ol class="beliefs">${BELIEFS.map(([t, d], k) => `<li class="belief rv rv-d${k % 4}"><span class="belief__n">0${k + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;

/* where we come from → where we're going */
const journey = (hid = 'jr-t', { h = 'h2' } = {}) => `<div class="journey">
  <article class="jcard jcard--from rv">
    <figure class="jcard__media">${vitaeImg()}</figure>
    <div class="jcard__body"><p class="jcard__k"><span>Where we come from</span><span>2014 →</span></p><h3 class="h3">Vitae Industries proved it could be done.</h3><p>Beginning in 2014, Vitae built the AutoCompounder: a benchtop machine that makes personalized doses on site, in the pharmacy. It drew national press, reached pharmacies across the country and has dispensed more than 500,000 doses.</p></div>
  </article>
  <div class="journey__arrow" aria-hidden="true">${icon.arrow}</div>
  <article class="jcard jcard--to dark rv rv-d1">
    <div class="jcard__media ng">${nextGen('ng-' + hid)}</div>
    <div class="jcard__body"><p class="jcard__k"><span>Where we’re going</span><span class="badge badge--dark"><i></i>Under construction</span></p><h3 class="h3">The next-generation AutoCompounder.</h3><p>We’re rebuilding the AutoCompounder around everything the field has taught us: more precision, more traceability, and a platform that grows with the pharmacy. We’ll show it when it’s ready.</p></div>
  </article>
</div>`;

/* ================= PAGES ================= */
export const pages = {};

/* ---------- HOME ---------- */
pages['/'] = {
  file: 'index.html',
  title: 'BetteRx — Medicine, made for you',
  description: 'BetteRx is advancing personalized medicine, building the technology that lets compounding pharmacies make medication for one person safely, consistently and at scale. Formerly Vitae Industries.',
  body: () => `
<section class="hero" aria-labelledby="hero-t">
  <div class="wrap">
    <div class="hero__grid">
      <div class="hero__copy">
        <p class="eyebrow">Personalized medicine, made precisely</p>
        <h1 id="hero-t" class="h-display">Medicine, made for you.</h1>
        <p class="lead">Most medicine is made for the average patient. Compounding makes it for one: the strength, the form and the ingredients a person actually needs. BetteRx builds the technology that lets pharmacies do that safely, consistently and at scale.</p>
        <div class="hero__ctas">
          <a class="btn btn--primary btn--lg" href="#mission">Our mission ${icon.arrow}</a>
          <a class="btn btn--ghost btn--lg" href="/company">Read our story</a>
        </div>
      </div>
      <div class="hero__media hero__media--art">
        <div class="one">${madeForOne('hero1')}</div>
        <span class="chip chip--mass"><i class="i--grey"></i>Mass-produced: made for the average</span>
        <span class="chip chip--made"><i></i><b>Compounded</b> · made for one</span>
      </div>
    </div>
    <div class="trust" aria-label="Credentials">
      <span><strong>Formerly Vitae Industries</strong></span><span class="sep" aria-hidden="true"></span>
      <span><strong>First compounding-focused PDG member</strong></span><span class="sep" aria-hidden="true"></span>
      <span>As seen in <strong>Bloomberg</strong>, <strong>The New York Times</strong>, <strong>New York Post</strong></span>
    </div>
  </div>
</section>

<section class="sec" id="mission" aria-labelledby="mission-t">
  <div class="wrap">
    <div class="mission">
      <p class="eyebrow">Our mission</p>
      <h2 id="mission-t" class="mission__statement">To advance personalized medicine, and make compounded medication <em>safer</em> and <em>more accessible</em>, through technology.</h2>
    </div>
    <div class="sec-head" style="margin-top:clamp(56px,7vw,96px);margin-bottom:clamp(28px,4vw,44px)"><p class="eyebrow eyebrow--plain" style="color:var(--s-500)">What we believe</p></div>
    ${beliefs()}
  </div>
</section>

<section class="sec sec--mist" id="journey" aria-labelledby="journey-t">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">Where we come from. Where we’re going.</p><h2 id="journey-t" class="h2">Finishing what Vitae started.</h2><p class="lead">BetteRx Compounding Inc. was formed to acquire the assets of Vitae Industries and carry its work to the finish line.</p></div>
    ${journey('home')}
  </div>
</section>

<section class="sec dark" aria-labelledby="traction-t">
  <div class="wrap">
    <div class="traction">
      <div class="sec-head" style="margin-bottom:0"><p class="eyebrow">Traction</p><h2 id="traction-t" class="h2">Already in pharmacies. Already making doses.</h2><p class="lead">AutoCompounders are installed and dispensing across the United States today. That’s the foundation the next generation is built on.</p></div>
      <figure class="usmap rv">${usMap()}<figcaption><i aria-hidden="true"></i>Installation locations shown are illustrative until verified data is supplied.</figcaption></figure>
    </div>
    <div style="margin-top:clamp(40px,5vw,64px)">${stats()}</div>
  </div>
</section>

<section class="sec" aria-labelledby="doors-t">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">Who we serve</p><h2 id="doors-t" class="h2">For everyone who believes medicine should be personal.</h2></div>
    <div class="doors">
      <a class="door rv" href="/patients"><span class="door__k">For patients</span><h3 class="h3">For people who want medicine made for them.</h3><p>You’ve done the reading. You know your body isn’t average. Here’s how compounded medication works, and what to ask.</p><span class="link">Why it matters ${icon.arrow}</span></a>
      <a class="door rv rv-d1" href="/product"><span class="door__k">For pharmacies</span><h3 class="h3">For the pharmacists who make it.</h3><p>Personalized doses with the consistency of manufacturing: multiple strengths from one formula, ready to dispense.</p><span class="link">Explore the platform ${icon.arrow}</span></a>
      <a class="door door--dark rv rv-d2" href="/investors"><span class="door__k">For investors</span><h3 class="h3">For partners who want to build it with us.</h3><p>A proven technology, an installed base and a clear mission. See where we’re taking it.</p><span class="link">The opportunity ${icon.arrow}</span></a>
    </div>
  </div>
</section>

<section class="sec sec--mist" aria-labelledby="compare-t">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">The problem</p><h2 id="compare-t" class="h2">Compounding is still done by hand.</h2><p class="lead">Capsules filled one at a time. Mortar and pestle. A new batch for every strength. It’s slow, hard to make consistent, and hard to scale. That’s the gap between personalized medicine and the people who need it.</p></div>
    <div class="compare">
      <div class="compare__col compare__col--old rv"><div class="compare__head"><span class="compare__tag">Manual compounding today</span></div><dl>
        ${[['Time', 'Hand-filled capsules and manual finishing for every order.'], ['Consistency', 'Results depend on the technician and the day.'], ['Strengths', 'A separate formula prep for each strength.'], ['Labor', 'A pharmacist or technician is tied up for the whole run.'], ['Waste', 'Extra prep, extra ingredients, and scraping or polishing to finish.']].map(([k, v]) => `<div class="compare__row"><dt>${k}</dt><dd>${icon.minus}<span>${v}</span></dd></div>`).join('')}
      </dl></div>
      <div class="compare__col compare__col--new rv rv-d1"><div class="compare__head"><span class="compare__tag">With the AutoCompounder</span></div><dl>
        ${[['Time', 'Formula prep time cut. Enter the run, press start, walk away.'], ['Consistency', 'Precise per-patient dosing from BetteRx’s vetted formulas.'], ['Strengths', 'Print multiple API strengths from a single formula.'], ['Labor', 'Minimal training. Staff are freed while the machine runs.'], ['Waste', 'Lower ingredient cost. Ready-to-dispense, with no scraping or polishing.']].map(([k, v]) => `<div class="compare__row"><dt>${k}</dt><dd>${icon.checkCircle}<span>${v}</span></dd></div>`).join('')}
      </dl></div>
    </div>
  </div>
</section>

<section class="sec" id="how-it-works" aria-labelledby="how-t">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">How it works</p><h2 id="how-t" class="h2">Three steps. Then walk away.</h2><p class="lead">The pharmacist stays in control of the formula. The AutoCompounder does the repetitive, precise work.</p></div>
    ${stepper()}
  </div>
</section>

<section class="sec sec--mist" aria-labelledby="safety-t">
  <div class="wrap comp">
    <div style="display:grid;gap:22px">
      <p class="eyebrow">Safety &amp; compliance</p>
      <h2 id="safety-t" class="h2">Built for the standard compounding is held to.</h2>
      <p class="lead">The AutoCompounder was designed around the Drug Quality and Security Act and FDA expectations for 503A compounding.</p>
      <div class="pdg"><img src="/assets/img/brand/pdg-logo.webp" width="1253" height="484" alt="Partnership for DSCSA Governance (PDG)" loading="lazy"><p><strong style="color:var(--ink)">BetteRx is the first PDG member whose industry focus is compounding.</strong> PDG is an FDA public-private partnership for interoperable tracing and verification of U.S. prescription drugs.</p><a class="link" href="https://dscsagovernance.org/" rel="noopener">About PDG ${icon.external}</a></div>
    </div>
    <ul class="comp__list">
      <li class="rv"><span class="ic">${icon.shield}</span><div><h3>DQSA alignment</h3><p>Built to meet the standards of the Drug Quality and Security Act, passed after the 2012 NECC meningitis outbreak.</p></div></li>
      <li class="rv"><span class="ic">${icon.pill}</span><div><h3>503A, non-sterile</h3><p>Designed for patient-specific, non-sterile compounding in 503A pharmacies, including veterinary compounding.</p></div></li>
      <li class="rv"><span class="ic">${icon.route}</span><div><h3>Traceability</h3><p>Every run starts from an entered drug, strength and quantity, so there’s a record of what was made.</p></div></li>
      <li class="rv"><span class="ic">${icon.doc}</span><div><h3>Vetted formulas</h3><p>Compounds are prepared to BetteRx’s vetted formulas, so you start from a known formula every time.</p></div></li>
    </ul>
  </div>
  <div class="wrap" style="margin-top:32px"><a class="link" href="/safety">Our approach to safety &amp; compliance ${icon.arrow}</a></div>
</section>

<section class="sec" aria-labelledby="team-t">
  <div class="wrap">
    <div class="sec-head" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;max-width:none;gap:20px"><div style="display:grid;gap:20px;max-width:640px"><p class="eyebrow">Leadership</p><h2 id="team-t" class="h2">The people finishing what Vitae started.</h2></div><a class="link" href="/company#team">Meet the team ${icon.arrow}</a></div>
    <div class="team team--3">${TEAM.map((p) => person(p)).join('')}${memorialCard()}</div>
  </div>
</section>

<section class="sec--tight sec--line" aria-label="Press coverage">
  <div class="wrap" style="display:grid;gap:24px;text-align:center"><p class="eyebrow eyebrow--plain" style="justify-self:center;color:var(--s-500)">As seen in</p>${pressRow()}</div>
</section>

${ctaBlock()}
`,
};

/* ---------- PATIENTS ---------- */
pages['/patients'] = {
  file: 'patients/index.html',
  title: 'For patients — Medicine made for you | BetteRx',
  description: 'Your body isn’t average. Learn how compounded medication is made for one person, why people choose it, and what to ask your pharmacist.',
  body: () => `
<section class="phero phero--split" aria-labelledby="pt-t"><div class="wrap phero__grid">
  <div class="phero__in"><p class="eyebrow">For patients</p><h1 id="pt-t" class="h1">Your body isn’t average. Your medicine shouldn’t have to be.</h1><p class="lead">Mass-produced medicine comes in the strengths and forms that serve the most people. Compounded medication is prepared by a pharmacist for one person, from a prescription written for them. We build the technology that helps pharmacies make it precisely.</p><div class="hero__ctas"><a class="btn btn--primary btn--lg" href="#why">Why people choose it ${icon.arrow}</a><a class="btn btn--ghost btn--lg" href="#ask">What to ask</a></div></div>
  <div class="phero__media"><div class="one one--sm">${madeForOne('pt1')}</div></div>
</div></section>

<section class="sec" id="why" aria-labelledby="why-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Made for one</p><h2 id="why-t" class="h2">Why people choose compounded medication.</h2><p class="lead">For people who take the time to understand what their body needs, a one-size-fits-all product isn’t always the right fit.</p></div>
  <div class="grid grid--3">
    ${[
      [icon.layers, 'A strength that isn’t sold', 'Commercial products come in set strengths. Your prescriber may want something in between, or something lower to start.'],
      [icon.tablet, 'A form you can actually take', 'A gummy or chewable instead of a tablet that’s hard to swallow. The right form can be the difference between taking a medication and skipping it.'],
      [icon.shield, 'Without what you react to', 'Leave out a dye, filler or other inactive ingredient you’re sensitive to, such as gluten or lactose.'],
      [icon.users, 'Hormone therapy, tailored', 'Hormone therapy is often adjusted over time. Compounding lets a prescriber tailor the strength and form to the person.'],
      [icon.pill, 'Fewer things to manage', 'Where appropriate, more than one ingredient can be prepared in a single dose, so there’s less to keep track of.'],
      [icon.paw, 'For the pets you love', 'Animals often need doses, sizes and flavors that no commercial product offers.'],
    ].map(([i, t, d], k) => `<article class="card rv rv-d${k % 3}"><div class="card__icon">${i}</div><h3 class="h4">${t}</h3><p class="muted">${d}</p></article>`).join('')}
  </div>
</div></section>

<section class="sec dark" aria-labelledby="pp-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Personal, and precise</p><h2 id="pp-t" class="h2">Personal should also mean precise.</h2><p class="lead">Compounding has always asked a trade-off: personal, but made by hand. Hand-made means results can vary from batch to batch and day to day. We’re working to remove that trade-off, with technology that makes every dose the same careful way and keeps a record of how it was made.</p></div>
  <ul class="checks checks--dark">${['Each dose made to the strength on your prescription', 'Vetted formulas, prepared the same way every time', 'A record of what was made, to support traceability', 'Your pharmacist stays in charge of your medication'].map((c) => `<li>${icon.check}<span>${c}</span></li>`).join('')}</ul>
</div></section>

<section class="sec sec--mist" id="ask" aria-labelledby="ask-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px;position:sticky;top:110px"><p class="eyebrow">Be an informed patient</p><h2 id="ask-t" class="h2">Questions worth asking your pharmacist.</h2><p class="lead">You took the time to understand what your body needs. These questions help you understand how your medication is made.</p></div>
  <ol class="qlist">
    ${[
      ['Is the pharmacy licensed to compound in my state?', 'Compounding pharmacies are licensed and inspected by state boards of pharmacy.'],
      ['Which standards do you follow for non-sterile compounding?', 'Ask how the pharmacy meets recognized standards, such as USP chapter 795.'],
      ['How do you make sure every dose has the right strength?', 'Ask about the equipment, the formulas and the checks used for each batch.'],
      ['What inactive ingredients are in my medication?', 'Especially if you have allergies or sensitivities.'],
      ['How should I store it, and when does it expire?', 'Compounded medications carry a beyond-use date. Ask what it is.'],
      ['Is it made by hand, or with automated equipment?', 'Both can be done well. It’s worth knowing which, and how it’s checked.'],
    ].map(([q, a]) => `<li class="rv"><h3>${q}</h3><p>${a}</p></li>`).join('')}
  </ol>
</div></section>

<section class="sec" aria-labelledby="get-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">How it works</p><h2 id="get-t" class="h2">From your prescriber to you.</h2></div>
  <div class="grid grid--3">
    ${[['Talk to your prescriber', 'Discuss whether a compounded medication makes sense for you, and what strength and form you need.'], ['The prescription goes to a compounding pharmacy', 'Your prescriber sends a prescription written for you to a licensed compounding pharmacy.'], ['Your pharmacist prepares it for you', 'The pharmacist prepares your medication from that prescription, then counsels you on how to take and store it.']].map(([t, d], k) => `<article class="card rv rv-d${k}"><span class="step__n step__n--static">0${k + 1}</span><h3 class="h4">${t}</h3><p class="muted">${d}</p></article>`).join('')}
  </div>
  <aside class="note" aria-label="Important information"><p><strong>Important:</strong> BetteRx makes compounding technology for licensed pharmacies. We don’t sell medication, and nothing on this site is medical advice. Compounded medications are not FDA-approved, which means the FDA does not review them for safety, effectiveness or quality before they are made. Talk to your prescriber about whether a compounded medication is right for you.</p></aside>
</div></section>

${ctaBlock({ eyebrow: 'Follow the journey', title: 'Medicine should fit the person. We’re building toward that.', text: 'Follow our progress as we build the next-generation AutoCompounder.', primary: ['Read our story', '/company'], secondary: ['Follow on LinkedIn', SITE.linkedin], link: ['Questions? Get in touch', '/contact?interest=Other'] })}
`,
};

/* ---------- PRODUCT (For pharmacies) ---------- */
pages['/product'] = {
  file: 'product/index.html',
  title: 'For pharmacies — The AutoCompounder | BetteRx',
  description: 'A compact, benchtop automated compounding system for 503A pharmacies. Make pills and gummies in multiple strengths from one formula, ready to dispense. The next generation is in development.',
  schema: [faqSchema, { '@context': 'https://schema.org', '@type': 'Product', name: 'AutoCompounder', brand: { '@type': 'Brand', name: 'BetteRx' }, description: 'Compact, benchtop automated compounding system that produces personalized oral dosage forms, such as pills and gummies, on site and on demand.', image: SITE.url + '/og-image.png', manufacturer: { '@type': 'Organization', name: SITE.legal } }],
  body: () => `
<section class="phero phero--split" aria-labelledby="p-t"><div class="wrap phero__grid">
  <div class="phero__in"><p class="eyebrow">For pharmacies</p><h1 id="p-t" class="h1">Personalized medicine, manufactured.</h1><p class="lead">The AutoCompounder is a compact, benchtop automated compounding system. It makes personalized oral dosage forms, such as pills and gummies, on site and on demand. It’s in pharmacies today, and the next generation is in development.</p><div class="hero__ctas"><a class="btn btn--primary btn--lg" href="/contact?interest=Demo">Book a demo ${icon.arrow}</a><a class="btn btn--ghost btn--lg" href="/contact?interest=Beta%20program">Join the beta</a></div></div>
  <div class="phero__media"><div class="ng ng--card dark">${nextGen('ng-prod')}</div></div>
</div></section>

<section class="sec" aria-labelledby="makes-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">What it makes</p><h2 id="makes-t" class="h2">One machine. Multiple dosage forms.</h2></div>
  <div class="grid grid--4">
    ${[[icon.tablet, 'Pills', 'Oral dosage forms produced on site, ready to dispense.'], [icon.pill, 'Gummies', 'Personalized gummies from the same system.'], [icon.layers, 'Multiple strengths', 'Print several API strengths from a single prepared formula.'], [icon.paw, 'Veterinary doses', 'Smaller, precise dosage forms for veterinary needs.']].map(([i, t, d], k) => `<article class="card card--lift rv rv-d${k % 3}"><div class="card__icon">${i}</div><h3 class="h4">${t}</h3><p class="small muted">${d}</p></article>`).join('')}
  </div>
</div></section>

<section class="sec sec--mist" aria-labelledby="wf-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Workflow</p><h2 id="wf-t" class="h2">Prepare. Load. Print.</h2><p class="lead">The pharmacist stays in control of the formula. The AutoCompounder does the repetitive, precise work.</p></div>
  ${stepper()}
</div></section>

<section class="sec" aria-labelledby="form-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Formulary</p><h2 id="form-t" class="h2">300+ APIs, with vetted formulas.</h2><p class="lead">Each compound starts from a BetteRx formula: the API plus dosage-form-specific inactive ingredients. Fewer preparations, lower ingredient cost, consistent results.</p>
    <ul class="checks">${['Vetted formulas for each dosage form', 'Multiple strengths from one preparation', 'Ready-to-dispense output: no scraping or polishing', `Formulary list available on request ${ph('link to formulary from BetteRx')}`].map((c) => `<li>${icon.check}<span>${c}</span></li>`).join('')}</ul></div>
  <div class="stats stats--light" style="grid-template-columns:1fr"><div class="stat" data-count="300"><div class="stat__value"><span class="n">300</span><em>+</em></div><div class="stat__label">compound formulary APIs</div></div></div>
</div></section>

<section class="sec sec--mist" aria-labelledby="side-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Onboarding &amp; support</p><h2 id="side-t" class="h2">Minimal training. Real support.</h2><p class="lead">The AutoCompounder is designed to be learned in a day, not a semester. Onboarding support is included with every installation.</p>
    <ul class="checks">${['Installation and setup by the BetteRx team', 'Hands-on onboarding for pharmacists and technicians', 'Step-by-step <a href="/learn" style="color:var(--blue)">AutoCompounder guide</a>', `Ongoing support ${ph('support hours / SLA from BetteRx')}`].map((c) => `<li>${icon.check}<span>${c}</span></li>`).join('')}</ul></div>
  <aside class="beta dark" aria-labelledby="pbeta-t"><span class="badge badge--dark"><i></i>Limited time</span><h3 id="pbeta-t" class="h3">Help shape the next AutoCompounder.</h3><p class="muted">Focus-group pharmacies receive <strong style="color:#fff">free installation</strong> for a limited time, and a direct line to the team building the next generation.</p><a class="link" href="/contact?interest=Beta%20program">Apply for the beta ${icon.arrow}</a></aside>
</div></section>

<section class="sec" aria-labelledby="vet-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Veterinary compounding</p><h2 id="vet-t" class="h2">Precise doses for every patient. Including the four-legged ones.</h2><p class="lead">Animals often need doses no commercial product offers. The AutoCompounder prints smaller, precise dosage forms for veterinary needs, across a range of API strengths.</p></div>
</div></section>

<section class="sec sec--mist" aria-labelledby="video-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">See it run</p><h2 id="video-t" class="h2">Watch the AutoCompounder.</h2></div>
  <div class="videos videos--single">${videoCard(SITE.videos[0], 'System demonstration', 'The AutoCompounder at work')}</div>
</div></section>

<section class="sec" id="specs" aria-labelledby="spec-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px"><p class="eyebrow">Specifications</p><h2 id="spec-t" class="h2">The details.</h2><p class="lead">Highlighted fields will be completed with verified figures from BetteRx.</p><a class="link" href="/contact?interest=Demo">Request a full spec sheet ${icon.arrow}</a></div>
  <table class="spec"><caption class="sr-only">AutoCompounder specifications</caption><tbody>
    ${[['Footprint', 'Approx. 2 ft × 2 ft × 2 ft, benchtop'], ['Dosage forms', 'Pills, gummies and other oral dosage forms'], ['Strengths per formula', 'Multiple, from a single preparation'], ['Compounding category', '503A, non-sterile (including veterinary)'], ['Formulary', '300+ compound APIs with vetted formulas'], ['Loading', 'BetteRx cartridges'], ['Operator input', 'Drug, strength(s) and quantity'], ['Training', 'Minimal; onboarding support included'], ['Throughput', ph('doses per hour from BetteRx')], ['Dose accuracy', ph('verified accuracy figure from BetteRx')], ['Power', ph('electrical requirements')], ['Weight', ph('weight')], ['Software', 'BetteRx Cloud'], ['Warranty', ph('warranty terms')]].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}
  </tbody></table>
</div></section>

<section class="sec sec--mist" id="faq" aria-labelledby="faq-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px"><p class="eyebrow">FAQ</p><h2 id="faq-t" class="h2">Questions, answered.</h2><p class="lead">Still curious? <a href="/contact" style="color:var(--blue)">Talk to our team</a>.</p></div>
  ${faqHtml()}
</div></section>

${ctaBlock({ eyebrow: 'Book a demo', title: 'Bring precision compounding to your pharmacy.', text: 'See the AutoCompounder run a real formula. We’ll walk you through the workflow, the formulary and onboarding.', primary: ['Book a demo', '/contact?interest=Demo'], secondary: [SITE.phone, `tel:${SITE.tel}`] })}
`,
};

/* ---------- SAFETY ---------- */
pages['/safety'] = {
  file: 'safety/index.html',
  title: 'Safety & compliance — DQSA, 503A and PDG | BetteRx',
  description: 'How BetteRx approaches safety: built to DQSA standards, designed for 503A non-sterile compounding, and the first compounding-focused member of the Partnership for DSCSA Governance.',
  body: () => `
<section class="phero" aria-labelledby="s-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Safety &amp; compliance</p><h1 id="s-t" class="h1">Consistency is a safety feature.</h1><p class="lead">Compounding exists because patients need medicines made for them. Making those medicines safer is half of our mission: automation makes them more consistent, better documented, and easier to trace.</p></div></div></section>

<section class="sec" aria-labelledby="dqsa-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px"><p class="eyebrow">Background</p><h2 id="dqsa-t" class="h2">Why the DQSA exists.</h2></div>
  <div class="prose">
    <p>In 2012, a fungal meningitis outbreak was traced to contaminated compounded injections from the New England Compounding Center (NECC). It became one of the most serious public-health failures in U.S. compounding history.</p>
    <p>In response, Congress passed the Drug Quality and Security Act (DQSA) in 2013. It clarified federal oversight of compounding, and its Title II, the Drug Supply Chain Security Act (DSCSA), set out a national system for tracing prescription drugs.</p>
    <p><strong style="color:var(--ink)">The AutoCompounder is built to meet the standards of the DQSA</strong> and aligned with FDA expectations for 503A compounding.</p>
  </div>
</div></section>

<section class="sec sec--mist" aria-labelledby="503-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Scope</p><h2 id="503-t" class="h2">Designed for 503A, non-sterile compounding.</h2><p class="lead">Section 503A of the Federal Food, Drug, and Cosmetic Act covers compounding by licensed pharmacists for individual patients, based on a prescription. That is exactly where the AutoCompounder works.</p></div>
  <div class="grid grid--3">
    ${[[icon.pill, 'Patient-specific', 'Enter the drug, strength(s) and quantity for each prescription. Doses are made for the patient, not for stock.'], [icon.flask, 'Non-sterile oral forms', 'Pills, gummies and other oral dosage forms, including smaller doses for veterinary patients.'], [icon.users, 'Pharmacist in control', 'The pharmacist prepares the compound to a vetted formula. The machine handles repetitive, precise dosing.']].map(([i, t, d], k) => `<article class="card rv rv-d${k}"><div class="card__icon">${i}</div><h3 class="h4">${t}</h3><p class="muted">${d}</p></article>`).join('')}
  </div>
</div></section>

<section class="sec" aria-labelledby="pdg-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Industry partnership</p><h2 id="pdg-t" class="h2">The first compounding-focused member of PDG.</h2><p class="lead">The Partnership for DSCSA Governance (PDG) is a collaborative forum and FDA public-private partnership. It develops, advances and sustains an efficient model for interoperable tracing and verification of prescription drugs in the U.S.</p><p class="muted">BetteRx is proud to be the first PDG member whose industry focus is compounding, bringing the compounding pharmacy into the conversation about national traceability.</p><a class="link" href="https://dscsagovernance.org/" rel="noopener">Visit dscsagovernance.org ${icon.external}</a></div>
  <div class="pdg" style="justify-items:center;padding:clamp(40px,6vw,80px)"><img src="/assets/img/brand/pdg-logo.webp" width="1253" height="484" alt="Partnership for DSCSA Governance (PDG)" loading="lazy" style="width:min(380px,100%)"></div>
</div></section>

<section class="sec sec--mist" aria-labelledby="q-t"><div class="wrap comp">
  <div style="display:grid;gap:22px"><p class="eyebrow">Our approach</p><h2 id="q-t" class="h2">Quality and traceability, by design.</h2><p class="lead">Every element of the workflow is built to reduce variability and leave a record.</p></div>
  <ul class="comp__list">
    <li class="rv"><span class="ic">${icon.doc}</span><div><h3>Vetted formulas</h3><p>Compounds are prepared from BetteRx formulas with dosage-form-specific inactive ingredients.</p></div></li>
    <li class="rv"><span class="ic">${icon.cartridge}</span><div><h3>Controlled loading</h3><p>Compound is loaded into BetteRx cartridges. The same handoff, every time.</p></div></li>
    <li class="rv"><span class="ic">${icon.layers}</span><div><h3>Precise, per-patient dosing</h3><p>The operator enters drug, strength(s) and quantity. The AutoCompounder produces each dose to that entry.</p></div></li>
    <li class="rv"><span class="ic">${icon.route}</span><div><h3>Run records</h3><p>Preparations and batches are recorded in BetteRx Cloud to support documentation and traceability.</p></div></li>
    <li class="rv"><span class="ic">${icon.shield}</span><div><h3>Quality system</h3><p>${ph('Validation, QA and documentation details from BetteRx')}</p></div></li>
  </ul>
</div></section>

${ctaBlock({ eyebrow: 'Book a demo', title: 'See how the AutoCompounder fits your quality program.', text: 'Our team will walk you through the workflow, records and onboarding.', primary: ['Book a demo', '/contact?interest=Demo'], secondary: [SITE.phone, `tel:${SITE.tel}`] })}
`,
};

/* ---------- COMPANY (Our story) ---------- */
pages['/company'] = {
  file: 'company/index.html',
  title: 'Our story — Mission, beliefs and team | BetteRx',
  description: 'BetteRx Compounding Inc. was formed to acquire Vitae Industries’ assets and finish what Vitae started. Our mission: advance personalized medicine, and make compounded medication safer and more accessible, through technology.',
  body: () => `
<section class="phero" aria-labelledby="c-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Our story</p><h1 id="c-t" class="h1">Medicine made for the person, not the masses.</h1><p class="lead">${MISSION.replace('To advance', 'Our mission is to advance')}</p></div></div></section>

<section class="sec" aria-labelledby="why-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px;position:sticky;top:110px"><p class="eyebrow">Why we exist</p><h2 id="why-t" class="h2">Precision and personalization shouldn’t be a trade-off.</h2></div>
  <div class="prose prose--lg">
    <p>Most medication is designed for the average patient, in the strengths and forms that serve the largest number of people. That works for many. It doesn’t work for everyone.</p>
    <p>Compounding pharmacists fill that gap, preparing medication for one person from one prescription. But compounding is still largely done by hand, which makes it slow, hard to keep consistent and hard to scale.</p>
    <p>We believe technology can change that. A dose made for one person should be as precise and as well documented as one made for millions, and tailored medicine shouldn’t be scarce.</p>
    <p><strong>BetteRx Compounding Inc. was formed to acquire the assets of Vitae Industries and finish what Vitae started:</strong> bringing precise, automated manufacturing to the pharmacy counter.</p>
  </div>
</div></section>

<section class="sec sec--mist" aria-labelledby="bel-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">What we believe</p><h2 id="bel-t" class="h2">Four beliefs behind everything we build.</h2></div>
  ${beliefs()}
</div></section>

<section class="sec" id="next" aria-labelledby="next-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Where we come from. Where we’re going.</p><h2 id="next-t" class="h2">This is where we’re coming from. This is where we’re going.</h2><p class="lead">We’re under construction, on purpose. The foundation is proven in the field. What comes next is being built now.</p></div>
  ${journey('co')}
</div></section>

<section class="sec sec--mist" aria-labelledby="story-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px;position:sticky;top:110px"><p class="eyebrow">Milestones</p><h2 id="story-t" class="h2">A decade of engineering, and the next chapter.</h2><p class="lead">The AutoCompounder began at Vitae Industries. BetteRx acquired Vitae’s technology to bring it to compounding pharmacies nationwide.</p></div>
  <ol class="tl">
    <li class="rv"><p class="tl__y">2014</p><h3>Development begins</h3><p>Daniel DeCiccio, a Brown University biomedical engineer, starts building the AutoCompounder.</p></li>
    <li class="rv"><p class="tl__y">2017</p><h3>A “toaster-size 3D printer that can make drugs”</h3><p>Bloomberg covers Vitae Industries and the AutoCompounder.</p></li>
    <li class="rv"><p class="tl__y">2020</p><h3>Answering COVID-19</h3><p>Vitae turns its 3D printing capability to ventilator connectors, as reported by the New York Post.</p></li>
    <li class="rv"><p class="tl__y">2023</p><h3>In The New York Times</h3><p>Vitae Industries is cited in the Times’ reporting on telehealth compounding.</p></li>
    <li class="rv"><p class="tl__y">${ph('year')}</p><h3>BetteRx acquires Vitae’s assets</h3><p>BetteRx Compounding Inc. is formed to acquire Vitae Industries’ technology and finish what Vitae started, from Warwick, Rhode Island.</p></li>
    <li class="rv is-now"><p class="tl__y">Today</p><h3>28 pharmacies. 500K+ doses.</h3><p>AutoCompounders are installed in pharmacies nationwide, with 300+ APIs in the formulary.</p></li>
    <li class="rv is-next"><p class="tl__y">Next</p><h3>The next-generation AutoCompounder</h3><p>In development. Built on everything the first generation taught us.</p></li>
  </ol>
</div></section>

<section class="sec" id="team" aria-labelledby="t-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Team</p><h2 id="t-t" class="h2">The people finishing what Vitae started.</h2></div>
  <div class="team team--3">${TEAM.map((p) => person(p, true)).join('')}</div>
  <aside class="memoriam rv" aria-labelledby="mem-t">
    <div class="memoriam__img"><img src="/assets/img/team/${MEMORIAM.img}.webp" width="800" height="800" alt="Portrait of Thomas DePetrillo" loading="lazy" decoding="async"></div>
    <div class="memoriam__body">
      <p class="memoriam__k">In memoriam</p>
      <h2 id="mem-t" class="h2">Thomas DePetrillo</h2>
      <p class="memoriam__role">Partner &amp; former Board Chairman</p>
      <p class="lead">Tom was our mentor and our partner. He believed in BetteRx early, guided us as Chairman, and gave us his time, his judgment and his friendship. His influence is in everything we build.</p>
      <p class="memoriam__rip">Rest in peace, Tom.</p>
    </div>
  </aside>
</div></section>

<section class="sec sec--mist" aria-labelledby="loc-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Headquarters</p><h2 id="loc-t" class="h2">Warwick, Rhode Island.</h2><p class="lead">Engineered and supported from New England.</p></div>
  <dl class="dl"><div><dt>Address</dt><dd><a href="${mapsUrl}" rel="noopener">${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>Phone</dt><dd><a href="tel:${SITE.tel}">${SITE.phone}</a></dd></div></dl>
</div></section>

${ctaBlock()}
`,
};

/* ---------- INVESTORS ---------- */
pages['/investors'] = {
  file: 'investors/index.html',
  title: 'Investors — BetteRx',
  description: 'BetteRx was formed to acquire Vitae Industries’ assets and take its technology to scale: a hardware, consumables and software platform for 503A compounding pharmacies, with 28 installations and 500K+ doses dispensed.',
  body: () => `
<section class="phero" aria-labelledby="i-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Investors</p><h1 id="i-t" class="h1">Finishing what Vitae started.</h1><p class="lead">BetteRx was formed to acquire the assets of Vitae Industries and take its technology to scale. Our mission is to advance personalized medicine, and make compounded medication safer and more accessible, through technology. The foundation is already in the field.</p><div class="hero__ctas"><a class="btn btn--primary btn--lg" href="#deck">Request the investor deck ${icon.arrow}</a><a class="btn btn--ghost btn--lg" href="/company">Read our story</a></div></div></div></section>

<section class="sec dark" aria-labelledby="it-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Traction</p><h2 id="it-t" class="h2">Proven in the field.</h2><p class="lead">Before the next chapter, the first one: AutoCompounders installed and making doses across the United States.</p></div>
  ${stats()}
</div></section>

<section class="sec" aria-labelledby="th-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">The thesis</p><h2 id="th-t" class="h2">Personalized medicine needs a manufacturing layer.</h2><p class="lead">The demand is for medication made for the individual. The way it’s made has barely changed. We’re building the technology layer between the prescription and the patient: precise, documented and repeatable, in the pharmacy.</p></div>
  ${journey('inv')}
</div></section>

<section class="sec sec--mist" aria-labelledby="why-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Why now</p><h2 id="why-t" class="h2">Three forces, converging.</h2></div>
  <div class="grid grid--3">
    ${[[icon.users, 'Demand for personalized medicine', 'Patients and prescribers increasingly want doses, strengths and forms no commercial product offers, from human to veterinary care.'], [icon.shield, 'Regulatory pressure', 'Since the NECC outbreak and the DQSA, the bar for consistency, documentation and traceability keeps rising.'], [icon.clock, 'Pharmacist labor shortages', 'Pharmacies need to make more personalized doses with fewer hands. Automation lets one technician do far more.']].map(([i, t, d], k) => `<article class="card rv rv-d${k}"><div class="card__icon">${i}</div><h3 class="h3">${t}</h3><p class="muted">${d}</p></article>`).join('')}
  </div>
</div></section>

<section class="sec" aria-labelledby="bm-t"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Business model</p><h2 id="bm-t" class="h2">Hardware + recurring consumables + software.</h2><p class="lead">A razor-and-blades model with a regulatory moat: each installation drives ongoing cartridge, formula and software revenue.</p></div>
  ${platformCards()}
  <div class="grid grid--3" style="margin-top:clamp(28px,3vw,40px)">
    ${[['Market size', 'U.S. 503A compounding market size, with source'], ['Unit economics', 'Revenue per installation per year'], ['Financials & raise', 'Revenue, growth and current round']].map(([t, p]) => `<div class="card"><p class="card__k">${t}</p><p class="h3">${ph(p)}</p></div>`).join('')}
  </div>
</div></section>

<section class="sec sec--mist" aria-labelledby="moat-t"><div class="wrap split" style="align-items:start">
  <div style="display:grid;gap:22px"><p class="eyebrow">Defensibility</p><h2 id="moat-t" class="h2">Hard to copy, by design.</h2><p class="lead">A decade of engineering, a vetted formulary and an installed base are not things a newcomer can buy off the shelf.</p></div>
  <ul class="checks">${['Engineering since 2014: a decade of development behind the AutoCompounder', '300+ API formulary with vetted, dosage-form-specific formulas', 'First compounding-focused member of the Partnership for DSCSA Governance', 'Installed base of 28 pharmacies and 500K+ doses dispensed', `Intellectual property ${ph('patents and filings from BetteRx')}`].map((c) => `<li>${icon.check}<span>${c}</span></li>`).join('')}</ul>
</div></section>

<section class="sec" aria-labelledby="it2-t"><div class="wrap">
  <div class="sec-head" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;max-width:none;gap:20px"><div style="display:grid;gap:20px"><p class="eyebrow">Team</p><h2 id="it2-t" class="h2">Leadership.</h2></div><a class="link" href="/company#team">Our team ${icon.arrow}</a></div>
  <div class="team team--3">${TEAM.map((p) => person(p)).join('')}${memorialCard()}</div>
</div></section>

<section class="sec sec--mist" id="deck" aria-labelledby="deck-t"><div class="wrap contact">
  <div style="display:grid;gap:22px"><p class="eyebrow">Investor relations</p><h2 id="deck-t" class="h2">Request the investor deck.</h2><p class="lead">For venture, strategic and health-system investors who share the mission. We’ll follow up personally.</p>
    <dl class="dl"><div><dt>Email</dt><dd><a href="mailto:${SITE.email}?subject=Investor%20inquiry">${SITE.email}</a></dd></div><div><dt>Phone</dt><dd><a href="tel:${SITE.tel}">${SITE.phone}</a></dd></div></dl></div>
  <div class="panel">${form({ id: 'investor-deck', subject: 'Investor deck request', interest: false, investor: true, submit: 'Request the deck', successTitle: 'Request received.', successText: 'We’ll be in touch shortly with the investor deck.' })}</div>
</div></section>
`,
};

/* ---------- PRESS ---------- */
pages['/press-and-blogs'] = {
  file: 'press-and-blogs/index.html',
  title: 'Press — BetteRx in the news',
  description: 'BetteRx and Vitae Industries in Bloomberg, The New York Times and the New York Post.',
  body: () => `
<section class="phero" aria-labelledby="pr-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Press</p><h1 id="pr-t" class="h1">In the news.</h1><p class="lead">Coverage of BetteRx, Vitae Industries and the AutoCompounder.</p></div></div></section>
<section class="sec" aria-labelledby="art-t"><div class="wrap"><h2 id="art-t" class="sr-only">Articles</h2>${pressCards()}</div></section>
<section class="sec sec--mist" aria-labelledby="media-t"><div class="wrap split">
  <div style="display:grid;gap:22px"><p class="eyebrow">Media inquiries</p><h2 id="media-t" class="h2">Writing about personalized medicine?</h2><p class="lead">We’re happy to talk about automated compounding, DQSA and the future of the pharmacy.</p><div><a class="btn btn--dark btn--lg" href="mailto:${SITE.email}?subject=Media%20inquiry">${icon.mail} ${SITE.email}</a></div></div>
  <div style="display:grid;gap:12px"><p class="small muted">Brand assets</p><div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn--ghost" href="/assets/img/brand/betterx-outline.svg" download>Logo · outline (SVG)</a><a class="btn btn--ghost" href="/assets/img/brand/betterx-solid.svg" download>Logo · solid (SVG)</a></div></div>
</div></section>
`,
};

/* ---------- LEARN (Knowledge base) ---------- */
pages['/learn'] = {
  file: 'learn/index.html',
  title: 'Knowledge base — AutoCompounder guide | BetteRx',
  description: 'Step-by-step guide to operating the BetteRx AutoCompounder.',
  body: () => `
<section class="phero" aria-labelledby="l-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Knowledge base</p><h1 id="l-t" class="h1">AutoCompounder guide.</h1><p class="lead">Step-by-step instructions for operating the AutoCompounder. Need help? Call <a href="tel:${SITE.tel}" style="color:var(--blue)">${SITE.phone}</a>.</p></div></div></section>
<section class="sec" aria-label="Guide" style="padding-top:0"><div class="wrap">
  <div class="embed"><iframe src="https://scribehow.com/embed/AutoCompounder_Guide__A0fPTKbZTq--J2VFA9jZCg" title="AutoCompounder guide (Scribe)" loading="lazy" allowfullscreen></iframe></div>
  <p class="cap small muted" style="margin-top:14px">Guide not loading? <a href="https://scribehow.com/embed/AutoCompounder_Guide__A0fPTKbZTq--J2VFA9jZCg" rel="noopener" style="color:var(--blue)">Open it in a new tab</a>.</p>
</div></section>
<section class="sec sec--mist" aria-labelledby="lv-t"><div class="wrap"><div class="sec-head"><p class="eyebrow">Videos</p><h2 id="lv-t" class="h2">Watch it run.</h2></div><div class="videos videos--single">${videoCard(SITE.videos[0], 'System demonstration', 'The AutoCompounder at work')}</div></div></section>
`,
};

/* ---------- CONTACT ---------- */
pages['/contact'] = {
  file: 'contact/index.html',
  title: 'Contact BetteRx — Demos, beta program, investors and press',
  description: 'Book an AutoCompounder demo, join the beta program, or contact BetteRx in Warwick, Rhode Island. info@simplybetterx.com · +1 (401) 208-2050.',
  body: () => `
<section class="phero" aria-labelledby="ct-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Contact</p><h1 id="ct-t" class="h1">Get in touch.</h1><p class="lead">Pharmacies, prescribers, investors, press, or anyone who shares the mission: tell us a little about yourself and we’ll reply personally.</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap contact">
  <div style="display:grid;gap:28px">
    <dl class="dl">
      <div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
      <div><dt>Phone</dt><dd><a href="tel:${SITE.tel}">${SITE.phone}</a></dd></div>
      <div><dt>Address</dt><dd><a href="${mapsUrl}" rel="noopener">${SITE.street}<br>${SITE.city}, Rhode Island ${SITE.zip}</a></dd></div>
    </dl>
    <aside class="beta dark" aria-labelledby="beta-t"><span class="badge badge--dark"><i></i>Limited time</span><h2 id="beta-t" class="h3">Join the beta program</h2><p class="muted">Focus-group pharmacies receive <strong style="color:#fff">free installation</strong> for a limited time. Help shape the next AutoCompounder.</p><a class="link" href="?interest=Beta%20program#contact-form">Apply for the beta ${icon.arrow}</a></aside>
    <p class="small muted">Patients: we don’t sell medication or give medical advice. For questions about your prescription, please contact your prescriber or pharmacist.</p>
  </div>
  <div class="panel" id="contact-form">${form({ id: 'contact', subject: 'Website inquiry', submit: 'Send message' })}</div>
</div></section>
`,
};

/* ---------- LEGAL ---------- */
const legal = (title, updated, sections) => `
<section class="phero" aria-labelledby="lg-t"><div class="wrap"><div class="phero__in"><p class="eyebrow">Legal</p><h1 id="lg-t" class="h1">${title}</h1><p class="muted">Last updated on ${updated}</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="prose">${sections}</div></div></section>`;

pages['/privacy-policy'] = {
  file: 'privacy-policy/index.html',
  title: 'Privacy policy | BetteRx',
  description: 'How BetteRx Compounding Inc. collects, uses, discloses and safeguards personal information.',
  body: () => legal('Privacy policy', 'Jan 5, 2025', `
<p>Welcome to BetteRx ("we" or "us"). This Privacy Policy is designed to help you understand how we collect, use, disclose, and safeguard your personal information when you use our website and related services.</p>
<h2>1. Information We Collect</h2>
<h3>1.1 Personal Information</h3><p>We may collect personal information, such as your name, email address, and other contact details when you voluntarily provide it to us, such as when you register for an account, subscribe to newsletters, or contact us through the website.</p>
<h3>1.2 Usage Information</h3><p>We may collect information about your use of the website, including your IP address, browser type, device information, and pages visited. This information helps us analyze trends, administer the site, and improve user experience.</p>
<h2>2. How We Use Your Information</h2><p>We use the collected information for various purposes, including:</p><ul><li>Providing and maintaining the website</li><li>Communicating with you about your account and our services</li><li>Sending newsletters, promotional materials, and other information you request</li><li>Analyzing website usage and improving our services</li></ul>
<h2>3. Sharing Your Information</h2><p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this Privacy Policy. We may share information with trusted third-party service providers who assist us in operating our website or conducting our business.</p>
<h2>4. Cookies and Similar Technologies</h2><p>We use cookies and similar technologies to enhance your experience on our website. You can control cookies through your browser settings, but disabling them may affect your ability to use certain features of the site.</p>
<h2>5. Your Choices</h2><p>You can manage your communication preferences by unsubscribing from newsletters or adjusting your account settings. You may also contact us to update or delete your personal information.</p>
<h2>6. Security</h2><p>We take reasonable measures to protect the security of your personal information. However, no method of transmission over the internet or electronic storage is completely secure. Therefore, we cannot guarantee absolute security.</p>
<h2>7. Children's Privacy</h2><p>Our website is not directed to individuals under the age of 18. If you become aware that a child has provided us with personal information, please contact us, and we will take steps to remove such information.</p>
<h2>8. Changes to This Privacy Policy</h2><p>We may update this Privacy Policy periodically. We will notify you of any changes by posting the new Privacy Policy on this page. Your continued use of the website after such modifications will constitute your acknowledgment of the modified Privacy Policy.</p>
<h2>9. Contact Us</h2><p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@simplybetterx.com">support@simplybetterx.com</a>.</p>`),
};

pages['/terms-and-condition'] = {
  file: 'terms-and-condition/index.html',
  title: 'Terms & conditions | BetteRx',
  description: 'Terms and conditions for use of the BetteRx Compounding Inc. website.',
  body: () => legal('Terms &amp; conditions', 'Jan 5, 2025', `
<h2>1. Acceptance of Terms</h2><p>By engaging with the BetteRx Compounding Inc. website (referred to as the "Website"), you are affirming your agreement to adhere to the Terms and Conditions set forth herein.</p>
<h2>2. User Eligibility</h2><p>To utilize this Website, you must be of the age of majority or possess the legal authority to form binding contracts. Your use of the Website signifies your assertion that you satisfy these criteria.</p>
<h2>3. Privacy Policy</h2><p>Your interaction with the Website is subject to the stipulations of our <a href="/privacy-policy">Privacy Policy</a>. We encourage you to examine our Privacy Policy to gain insight into our data handling procedures.</p>
<h2>4. Account Registration</h2><p>Certain features of the Website may necessitate the creation of an account. You are responsible for safeguarding your account details and for any activity that occurs under your account.</p>
<h2>5. Intellectual Property and Website Content</h2><p>All materials displayed on this Website, including texts, visuals, logos, and images, are owned by BetteRx Compounding Inc. and are protected by laws pertaining to intellectual property. Any usage, reproduction, or distribution of these materials without explicit consent is prohibited.</p>
<h2>6. Prohibited Conduct</h2><p>You are prohibited from any actions that could disrupt the Website, be detrimental to other users, or infringe upon legal statutes. This includes, but is not limited to, cyberattacks, disseminating harmful software, and unauthorized entry into the Website.</p>
<h2>7. Disclaimers</h2><p>The information presented on the Website is for informational purposes only. BetteRx Compounding Inc. does not guarantee the precision, completeness, or reliability of this information. Usage of the Website is at your sole risk.</p>
<h2>8. Limitation of Liability</h2><p>BetteRx Compounding Inc. and its associated entities will not be liable for any damages, whether direct, indirect, incidental, special, or punitive, that result from your access or use of the Website.</p>
<h2>9. Termination</h2><p>BetteRx Compounding Inc. retains the right to terminate or suspend your access to the Website should there be any breach of these Terms and Conditions.</p>
<h2>10. Changes to Terms</h2><p>BetteRx Compounding Inc. reserves the right to alter these Terms and Conditions at any given time. It is your duty to regularly review these Terms. Your continued use of the Website after modifications indicates your acceptance of the revised Terms.</p>
<h2>11. Governing Law</h2><p>These Terms and Conditions shall be governed by the laws of Rhode Island. Any disputes connected with these Terms will be settled according to the laws of the State of Rhode Island.</p>
<h2>12. Contact Information</h2><p>Should you have any inquiries or concerns regarding these Terms and Conditions, please reach out to us via email at <a href="mailto:support@simplybetterx.com">support@simplybetterx.com</a>.</p>`),
};

/* ---------- 404 ---------- */
pages['/404'] = {
  file: '404.html',
  noindex: true,
  solidHeader: true,
  title: 'Page not found | BetteRx',
  description: 'The page you were looking for could not be found.',
  body: () => `<section class="sec nf"><div class="wrap" style="display:grid;gap:22px;justify-items:center"><p class="nf__code" aria-hidden="true">404</p><h1 class="h2">This dose isn’t on the formulary.</h1><p class="lead">The page you’re looking for has moved or doesn’t exist.</p><div class="hero__ctas" style="justify-content:center"><a class="btn btn--primary btn--lg" href="/">Back to home</a><a class="btn btn--ghost btn--lg" href="/contact">Contact us</a></div></div></section>`,
};
