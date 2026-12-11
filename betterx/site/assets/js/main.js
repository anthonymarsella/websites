/* BetteRx site behaviour — no dependencies */
(() => {
  const d = document, root = d.documentElement;
  root.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header glass on scroll */
  const hdr = d.querySelector('.hdr');
  const onScroll = () => hdr && hdr.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  const btn = d.querySelector('.menu-btn'), mnav = d.getElementById('mnav');
  if (btn && mnav) {
    const set = (open) => {
      btn.setAttribute('aria-expanded', open); mnav.classList.toggle('is-open', open);
      d.body.style.overflow = open ? 'hidden' : '';
      if (open) mnav.querySelector('a')?.focus();
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { set(false); btn.focus(); } });
  }

  /* reveal on scroll */
  const rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('is-in'));

  /* count-up stats */
  const fmt = (n) => n.toLocaleString('en-US');
  d.querySelectorAll('[data-count]').forEach((el) => {
    const target = +el.dataset.count, out = el.querySelector('.n');
    if (!out) return;
    const run = () => {
      if (reduce) { out.textContent = fmt(target); return; }
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); out.textContent = fmt(Math.round(target * e)); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(); io.disconnect(); } }), { threshold: 0.4 });
    if (!reduce) out.textContent = '0';
    io.observe(el);
  });

  /* map pings start when visible */
  d.querySelectorAll('.usmap').forEach((m) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (m.classList.add('is-in'), io.disconnect())), { threshold: 0.3 });
    io.observe(m);
  });

  /* stepper: tabs + auto-advance */
  d.querySelectorAll('[data-stepper]').forEach((st) => {
    const tabs = [...st.querySelectorAll('[role=tab]')], panels = [...st.querySelectorAll('[role=tabpanel]')];
    const DUR = 6000; let i = 0, timer = null, visible = false, paused = false;
    st.style.setProperty('--dur', DUR / 1000 + 's');
    const show = (n, focus) => {
      i = (n + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.hidden = k !== i && false; p.setAttribute('aria-hidden', k !== i); });
      // restart progress bar
      const bar = tabs[i].querySelector('.step__bar'); if (bar) { bar.style.animation = 'none'; bar.offsetWidth; bar.style.animation = ''; }
      if (focus) tabs[i].focus();
      schedule();
    };
    const schedule = () => { clearTimeout(timer); if (!reduce && visible && !paused) timer = setTimeout(() => show(i + 1), DUR); };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => show(k));
      t.addEventListener('keydown', (e) => {
        const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (map[e.key]) { e.preventDefault(); show(i + map[e.key], true); }
        if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
      });
    });
    const pause = (p) => { paused = p; st.classList.toggle('is-paused', p); schedule(); };
    st.addEventListener('mouseenter', () => pause(true)); st.addEventListener('mouseleave', () => pause(false));
    st.addEventListener('focusin', () => pause(true)); st.addEventListener('focusout', (e) => { if (!st.contains(e.relatedTarget)) pause(false); });
    new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) show(i); else clearTimeout(timer); }), { threshold: 0.35 }).observe(st);
    if (reduce) st.classList.add('is-paused');
  });

  /* spotlight: active callout drives hotspot */
  d.querySelectorAll('[data-spot]').forEach((sp) => {
    const items = [...sp.querySelectorAll('.callout')], dots = [...sp.querySelectorAll('.hotspot')];
    const act = (k) => { items.forEach((c, j) => c.classList.toggle('is-active', j === k)); dots.forEach((h, j) => h.classList.toggle('is-active', j === k)); };
    act(0);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) act(items.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((c) => io.observe(c));
  });

  /* lite YouTube embeds */
  const yt = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  d.querySelectorAll('.lite[data-yt]').forEach((b) => {
    b.addEventListener('click', () => {
      const f = d.createElement('iframe');
      f.src = yt(b.dataset.yt); f.title = b.getAttribute('aria-label') || 'Video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; f.allowFullscreen = true;
      b.replaceChildren(f); b.removeAttribute('aria-label'); b.style.cursor = 'default';
    }, { once: true });
  });

  /* video modal */
  const modal = d.getElementById('video-modal');
  if (modal) {
    const frame = modal.querySelector('.modal__frame');
    d.querySelectorAll('[data-video-modal]').forEach((a) => a.addEventListener('click', (e) => {
      if (typeof modal.showModal !== 'function') return; // falls back to link href
      e.preventDefault();
      frame.innerHTML = `<iframe src="${yt(a.dataset.videoModal)}" title="BetteRx AutoCompounder video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      modal.showModal();
    }));
    const close = () => { modal.close(); };
    modal.querySelector('.modal__close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.addEventListener('close', () => { frame.innerHTML = ''; });
  }

  /* forms: POST to configurable endpoint (Formspree-compatible), honeypot, success state */
  d.querySelectorAll('form[data-endpoint]').forEach((form) => {
    const pre = new URLSearchParams(location.search).get('interest');
    if (pre) { const r = form.querySelector(`input[name=interest][value="${CSS.escape(pre)}"]`); if (r) r.checked = true; }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      if (fd.get('_gotcha')) { form.classList.add('is-sent'); return; } // bot
      fd.delete('_gotcha');
      const ep = form.dataset.endpoint;
      const submitBtn = form.querySelector('[type=submit]');
      form.classList.remove('is-error');
      if (!ep || ep.includes('YOUR_FORM_ID')) {
        // Endpoint not configured yet: hand off to email so no inquiry is lost.
        const body = [...fd.entries()].filter(([k]) => !k.startsWith('_') && k !== 'form-name').map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:info@simplybetterx.com?subject=${encodeURIComponent(fd.get('_subject') || 'Website inquiry')}&body=${encodeURIComponent(body)}`;
        return;
      }
      submitBtn && (submitBtn.disabled = true, submitBtn.dataset.label = submitBtn.textContent, submitBtn.textContent = 'Sending…');
      try {
        const isNetlify = ep === 'netlify';
        const res = await fetch(isNetlify ? '/' : ep, isNetlify
          ? { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString() }
          : { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
        if (!res.ok) throw new Error(res.status);
        form.classList.add('is-sent');
        form.querySelector('.form__status')?.focus();
      } catch {
        form.classList.add('is-error');
      } finally {
        submitBtn && (submitBtn.disabled = false, submitBtn.textContent = submitBtn.dataset.label);
      }
    });
  });

  /* Intercom — anonymous visitors only; loaded after first interaction or idle to protect page speed */
  const APP_ID = 'u8gkmmk6';
  let icLoaded = false;
  const loadIntercom = () => {
    if (icLoaded) return; icLoaded = true;
    window.intercomSettings = { api_base: 'https://api-iam.intercom.io', app_id: APP_ID };
    const w = window, ic = w.Intercom;
    if (typeof ic === 'function') { ic('reattach_activator'); ic('update', w.intercomSettings); return; }
    const i = function () { i.c(arguments); }; i.q = []; i.c = (a) => i.q.push(a); w.Intercom = i;
    const s = d.createElement('script'); s.async = true; s.src = 'https://widget.intercom.io/widget/' + APP_ID; d.head.appendChild(s);
    w.Intercom('boot', w.intercomSettings);
  };
  ['pointerdown', 'keydown', 'scroll'].forEach((ev) => addEventListener(ev, loadIntercom, { once: true, passive: true }));
  setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(loadIntercom) : loadIntercom()), 8000);
})();
