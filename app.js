// Renders content.js into the page and wires up language, theme, filters and the project modal.
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let lang = localStorage.getItem('pf-lang') || 'en';
  let filter = 'all';
  const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] ?? v.en : v);
  const ui = (k) => t(C.ui[k]);

  // ---------- theme ----------
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('pf-theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  function toggleTheme() {
    // Each layout has its own default theme, so read the one actually applied.
    const cur = getComputedStyle(root).colorScheme.includes('dark') ? 'dark' : 'light';
    root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem('pf-theme', root.dataset.theme);
  }

  // ---------- render ----------
  function render() {
    root.lang = lang;
    document.title = `${t(C.name)} — ${t(C.role)}`;
    $$('[data-ui]').forEach((el) => { el.textContent = ui(el.dataset.ui); });
    $$('[data-ui-label]').forEach((el) => { el.setAttribute('aria-label', ui(el.dataset.uiLabel)); });
    $$('[data-c]').forEach((el) => { el.textContent = t(C[el.dataset.c]); });
    $$('[data-href]').forEach((el) => {
      const k = el.dataset.href;
      el.href = k === 'email' ? `mailto:${C.email}` : t(C[k]);
    });
    $$('[data-email]').forEach((el) => { el.textContent = C.email; });

    const photo = $('#photo');
    if (photo) { photo.src = C.photo; photo.alt = t(C.name); }

    const about = $('#about-text');
    if (about) about.innerHTML = t(C.about).map((p) => `<p>${esc(p)}</p>`).join('');

    const stats = $('#stats');
    if (stats) stats.innerHTML = C.stats.map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s[lang])}</span></div>`).join('');

    const skills = $('#skills');
    if (skills) skills.innerHTML = C.skills.map((g) => `
      <div class="skill-group"><h4>${esc(t(g.group))}</h4>
        <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

    const filters = $('#filters');
    if (filters) filters.innerHTML = C.filters.map((f) => `
      <button type="button" class="chip" data-filter="${f.id}" aria-pressed="${f.id === filter}">${esc(f[lang])}</button>`).join('');

    renderProjects();

    const gallery = $('#gallery');
    if (gallery) gallery.innerHTML = C.gallery.map((g) => `
      <figure class="g-item reveal">${g.url ? `<a href="${g.url}" target="_blank" rel="noopener">` : ''}<img src="${g.src}" alt="${esc(g[lang])}" loading="lazy"><figcaption>${esc(g[lang])}</figcaption>${g.url ? '</a>' : ''}</figure>`).join('');

    const tl = $('#timeline');
    if (tl) tl.innerHTML = C.timeline.map((e) => `
      <li class="tl-item reveal">
        <div class="tl-when">${esc(t(e.when))}</div>
        <div class="tl-body"><h3>${esc(t(e.title))}</h3><div class="tl-org">${esc(t(e.org))}</div>
          <ul>${t(e.points).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
      </li>`).join('');

    const lb = $('#lang-btn');
    if (lb) lb.textContent = ui('lang');
    observeReveal();
  }

  function renderProjects() {
    const box = $('#projects');
    if (!box) return;
    box.innerHTML = C.projects.map((p, i) => {
      const hidden = filter !== 'all' && p.cat !== filter;
      return `
      <article class="card reveal" data-id="${p.id}" ${hidden ? 'hidden' : ''}>
        <button type="button" class="card-hit" aria-label="${esc(ui('open_case'))}: ${esc(t(p.title))}"></button>
        <div class="card-media"><img src="${p.shots[0]}" alt="" loading="lazy"></div>
        <div class="card-body">
          <div class="card-meta"><span class="card-no">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(p.kind))}</span></div>
          <h3>${esc(t(p.title))}</h3>
          <p>${esc(t(p.summary))}</p>
          <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <span class="card-cta">${esc(ui('open_case'))} →</span>
        </div>
      </article>`;
    }).join('');
  }

  // ---------- modal ----------
  let lastFocus = null;
  function openModal(id) {
    const p = C.projects.find((x) => x.id === id);
    const m = $('#modal');
    if (!p || !m) return;
    lastFocus = document.activeElement;
    const shots = p.shots.map((s) => `<img src="${s}" alt="${esc(t(p.title))}" loading="lazy" class="${/-m\.webp$/.test(s) ? 'is-mobile' : ''}">`).join('');
    $('#modal-content').innerHTML = `
      <div class="m-head">
        <div class="card-meta"><span>${esc(t(p.kind))}</span><span>${esc(p.year)}</span></div>
        <h2 id="modal-title">${esc(t(p.title))}</h2>
        <p class="m-lead">${esc(t(p.summary))}</p>
        ${p.links.length ? `<div class="m-links">${p.links.map((l) => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${esc(l[lang])} ↗</a>`).join('')}</div>` : ''}
      </div>
      <div class="m-shots">${shots}</div>
      <div class="m-grid">
        <div><h4>${esc(ui('my_role'))}</h4><p>${esc(t(p.role))}</p>
          <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div><h4>${esc(ui('highlights'))}</h4><ul class="m-points">${t(p.points).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>`;
    m.dataset.id = id;
    m.showModal();
    m.scrollTop = 0;
  }
  function closeModal() {
    const m = $('#modal');
    if (m?.open) m.close();
  }

  // ---------- reveal on scroll ----------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = !reduce && 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
    : null;
  function observeReveal() {
    $$('.reveal:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  }

  // ---------- events ----------
  document.addEventListener('click', async (e) => {
    const f = e.target.closest('[data-filter]');
    if (f) {
      filter = f.dataset.filter;
      $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === filter));
      renderProjects(); observeReveal();
      return;
    }
    const card = e.target.closest('.card');
    if (card) { openModal(card.dataset.id); return; }
    if (e.target.closest('#lang-btn')) {
      lang = lang === 'en' ? 'th' : 'en';
      localStorage.setItem('pf-lang', lang);
      const reopen = $('#modal')?.open ? $('#modal').dataset.id : null;
      render();
      if (reopen) openModal(reopen);
      return;
    }
    if (e.target.closest('#theme-btn')) { toggleTheme(); return; }
    if (e.target.closest('[data-close]')) { closeModal(); return; }
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      try { await navigator.clipboard.writeText(C.email); } catch { /* clipboard blocked: the mailto link still works */ }
      const label = copy.querySelector('[data-ui]') || copy;
      label.textContent = ui('copied');
      setTimeout(() => { label.textContent = ui('copy'); }, 1600);
    }
  });
  const modal = document.getElementById('modal');
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  modal?.addEventListener('close', () => lastFocus?.focus());

  render();
})();
