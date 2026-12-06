// Small progressive-enhancement script. The site works without it (no JS: nav and links still work).
(() => {
  const root = document.documentElement;
  const safe = (fn) => { try { return fn(); } catch (e) { return undefined; } };

  // Light / dark theme toggle (remembered locally, nothing is sent anywhere)
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  const syncTheme = () => themeBtn && themeBtn.setAttribute('aria-pressed', String(isDark()));
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      safe(() => localStorage.setItem('theme', next));
      syncTheme();
    });
    syncTheme();
  }

  // Mobile menu
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    const setOpen = (open) => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
    menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); menuBtn.focus(); } });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  }

  // Remember the chosen language so the root page can send the visitor back
  document.querySelectorAll('.lang-switch a').forEach((a) => a.addEventListener('click', () => safe(() => localStorage.setItem('lang', a.getAttribute('hreflang')))));
  const curLang = root.lang;
  if (curLang === 'kk' || curLang === 'ru' || curLang === 'en') safe(() => localStorage.setItem('lang', curLang));

  // Photos: images that already failed before this script ran
  document.querySelectorAll('.photo-frame img').forEach((img) => { if (img.complete && img.naturalWidth === 0) img.closest('.photo-frame').classList.add('missing'); });
  // Release build: probe each gallery photo; slots without an uploaded photo disappear, and so does an empty section.
  const gallery = document.querySelector('[data-gallery]');
  if (gallery && root.dataset.mode === 'release') {
    const slots = [...gallery.querySelectorAll('.gallery > li')];
    let pending = slots.length, found = 0;
    const settle = () => { if (--pending === 0 && found === 0) gallery.remove(); };
    slots.forEach((li) => {
      const img = li.querySelector('img'), probe = new Image();
      probe.onload = () => { found++; settle(); };
      probe.onerror = () => { li.remove(); settle(); };
      probe.src = img.getAttribute('src');
    });
  }

  // Email: assembled in the browser so the address is not plain text in the HTML
  document.querySelectorAll('[data-email]').forEach((el) => {
    const user = el.dataset.u, domain = el.dataset.d;
    const a = document.createElement('a');
    a.href = 'mailto:' + user + '@' + domain;
    // a <wbr> after "@" lets a long address wrap cleanly on narrow cards
    a.append(user + '@', document.createElement('wbr'), domain);
    el.replaceChildren(a);
  });

  // Gentle reveal-on-scroll (skipped for reduced-motion users)
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));
})();
