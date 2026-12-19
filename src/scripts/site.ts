// Client behaviour shared by every page: theme, language, mobile menu, forms.
// Plain DOM code, no dependencies.

const root = document.documentElement;
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

/* ---------- Theme ---------- */
$$('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('biochen-theme', next); } catch {}
    btn.setAttribute('aria-pressed', String(next === 'dark'));
  });
});

/* ---------- Mobile menu ---------- */
const menuBtn = $<HTMLButtonElement>('[data-menu-toggle]');
const nav = $('#site-nav');
menuBtn?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------- Language (Google Website Translator, machine translation) ---------- */
function setCookie(name: string, value: string) {
  const host = location.hostname;
  document.cookie = `${name}=${value}; path=/`;
  if (host.includes('.')) document.cookie = `${name}=${value}; path=/; domain=${host}`;
}
function clearCookie(name: string) {
  const past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = `${name}=; path=/; ${past}`;
  if (location.hostname.includes('.')) document.cookie = `${name}=; path=/; domain=${location.hostname}; ${past}`;
}
function loadTranslator() {
  if (document.getElementById('gt-script')) return;
  (window as any).googleTranslateElementInit = () => {
    const g = (window as any).google;
    new g.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
  };
  const s = document.createElement('script');
  s.id = 'gt-script';
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.head.appendChild(s);
}
function applyLang(code: string, reload: boolean) {
  try { localStorage.setItem('biochen-lang', code); } catch {}
  root.setAttribute('dir', code === 'ar' ? 'rtl' : 'ltr');
  if (code === 'en') clearCookie('googtrans');
  else setCookie('googtrans', `/en/${code}`);
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.getAttribute('data-lang') === code)));
  if (reload) location.reload();
}
let current = 'en';
try { current = localStorage.getItem('biochen-lang') || 'en'; } catch {}
if (current !== 'en' && document.querySelector('[data-lang-toggle]')) loadTranslator();
else if (current !== 'en') { try { localStorage.removeItem('biochen-lang'); } catch {} clearCookie('googtrans'); root.setAttribute('dir', 'ltr'); current = 'en'; }
if (document.querySelector('[data-lang-toggle]')) root.setAttribute('dir', current === 'ar' ? 'rtl' : 'ltr');
$$('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.getAttribute('data-lang') === current)));

const langBtn = $<HTMLButtonElement>('[data-lang-toggle]');
const langMenu = $('#lang-menu');
langBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!langMenu) return;
  langMenu.hidden = !langMenu.hidden;
  langBtn.setAttribute('aria-expanded', String(!langMenu.hidden));
});
document.addEventListener('click', (e) => {
  if (langMenu && !langMenu.hidden && !langMenu.contains(e.target as Node)) {
    langMenu.hidden = true;
    langBtn?.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && langMenu && !langMenu.hidden) {
    langMenu.hidden = true;
    langBtn?.setAttribute('aria-expanded', 'false');
    langBtn?.focus();
  }
});
$$('[data-lang]').forEach((b) =>
  b.addEventListener('click', () => {
    const code = b.getAttribute('data-lang') || 'en';
    if (code === current) { if (langMenu) langMenu.hidden = true; return; }
    applyLang(code, true);
  })
);

/* ---------- Forms: never pretend to submit ---------- */
$$<HTMLFormElement>('form[data-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = $('.form-msg', form);
    const endpoint = form.getAttribute('data-endpoint') || '';
    if (!endpoint) {
      if (msg) msg.textContent = 'This form is not connected to a service yet, so nothing was sent.';
      return;
    }
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (msg) msg.textContent = res.ok ? 'Thank you. Your message was sent.' : 'Sorry, something went wrong. Please try again.';
      if (res.ok) form.reset();
    } catch {
      if (msg) msg.textContent = 'Network error. Please try again.';
    }
  });
});

/* ---------- Quiz ---------- */
$$('.quiz-q').forEach((q) => {
  const answer = Number(q.getAttribute('data-answer'));
  const why = $('.why', q);
  $$<HTMLButtonElement>('button.opt', q).forEach((b, i) =>
    b.addEventListener('click', () => {
      $$<HTMLButtonElement>('button.opt', q).forEach((x) => x.classList.remove('right', 'wrong'));
      b.classList.add(i === answer ? 'right' : 'wrong');
      if (why) why.hidden = false;
    })
  );
});

/* ---------- Code workspace (display + edit only; no code is executed) ---------- */
$$('[data-workspace]').forEach((ws) => {
  const tabs = $$<HTMLButtonElement>('[data-tab]', ws);
  const panes = $$('[data-pane]', ws);
  const select = $<HTMLSelectElement>('[data-file-select]', ws);
  const show = (name: string) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
    panes.forEach((p) => (p.hidden = p.dataset.pane !== name));
    if (select) select.value = name;
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab!)));
  select?.addEventListener('change', () => show(select.value));

  const activePane = () => panes.find((p) => !p.hidden)!;
  $('[data-copy]', ws)?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const pane = activePane();
    const ta = $<HTMLTextAreaElement>('textarea', pane);
    const text = ta && !ta.hidden ? ta.value : (pane.dataset.code ?? '');
    try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch { btn.textContent = 'Copy failed'; }
    setTimeout(() => (btn.textContent = 'Copy'), 1500);
  });

  const edit = $<HTMLButtonElement>('[data-edit]', ws);
  edit?.addEventListener('click', () => {
    const pane = activePane();
    const pre = $('pre', pane) as HTMLElement;
    const ta = $<HTMLTextAreaElement>('textarea', pane)!;
    const editing = ta.hidden;
    ta.hidden = !editing ? true : false;
    pre.hidden = editing;
    edit.textContent = editing ? 'View' : 'Edit';
    if (editing) ta.focus();
  });

  $('[data-reset]', ws)?.addEventListener('click', () => {
    panes.forEach((p) => {
      const ta = $<HTMLTextAreaElement>('textarea', p);
      if (ta) ta.value = p.dataset.code ?? '';
    });
    const out = $('[data-output]', ws);
    if (out) out.textContent = out.getAttribute('data-sample') ?? '';
  });

  const run = $<HTMLButtonElement>('[data-run]', ws);
  const status = $('[data-status]', ws);
  run?.addEventListener('click', async () => {
    const endpoint = ws.getAttribute('data-runner');
    if (!endpoint) return;
    const pane = activePane();
    const ta = $<HTMLTextAreaElement>('textarea', pane);
    const code = ta ? ta.value : pane.dataset.code ?? '';
    if (status) status.textContent = 'Running…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: pane.dataset.language, file: pane.dataset.pane, code }),
      });
      const data = await res.json();
      const out = $('[data-output]', ws);
      if (out) out.textContent = String(data.output ?? data.stdout ?? '');
      if (status) status.textContent = 'Finished (output from runner).';
    } catch {
      if (status) status.textContent = 'Runner unreachable.';
    }
  });
});

/* ---------- Header hides when scrolling down, shows when scrolling up ---------- */
const hdr = $('.gnav-wrap');
if (hdr) {
  let lastY = window.scrollY, ticking = false;
  const update = () => {
    const y = Math.max(window.scrollY, 0), dy = y - lastY;
    const menuOpen = $('#site-nav')?.classList.contains('open');
    if (y < 80 || menuOpen) hdr.classList.remove('is-hidden');
    else if (dy > 6) hdr.classList.add('is-hidden');
    else if (dy < -6) hdr.classList.remove('is-hidden');
    if (Math.abs(dy) > 6) lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  hdr.addEventListener('focusin', () => hdr.classList.remove('is-hidden'));
}

/* ---------- Info cards: open a panel (about / subscription / contact / advertise) ---------- */
const infoBtns = $$<HTMLButtonElement>('[data-info-open]');
const infoPanels = $$('[data-info-panel]');
function openInfo(id: string | null, scroll = true) {
  infoPanels.forEach((p) => { p.hidden = p.getAttribute('data-info-panel') !== id; });
  infoBtns.forEach((b) => {
    const on = b.getAttribute('data-info-open') === id;
    b.setAttribute('aria-expanded', String(on));
    b.classList.toggle('active', on);
  });
  if (id && scroll) {
    const panel = infoPanels.find((p) => p.getAttribute('data-info-panel') === id);
    panel?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
}
infoBtns.forEach((b) =>
  b.addEventListener('click', () => {
    const id = b.getAttribute('data-info-open');
    openInfo(b.getAttribute('aria-expanded') === 'true' ? null : id);
  })
);
$$<HTMLAnchorElement>('[data-info-link]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (!infoPanels.length) return;
    e.preventDefault();
    history.replaceState(null, '', '#about-us');
    openInfo(a.getAttribute('data-info-link'));
  })
);
if (infoPanels.length && location.hash === '#about-us') openInfo('about');
