// All interactivity on the page. Each block is independent and
// does nothing if its elements are not on the page.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// @ts-expect-error — Network Information API is not in every browser's types
const saveData: boolean = navigator.connection?.saveData === true;

/* ── 1. Header: solid background once the page is scrolled ── */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ── 2. Mobile menu ── */
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (menuBtn && menu) {
  const setOpen = (open: boolean) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    header?.classList.toggle('is-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
}

/* ── Light / dark mode: a tap is remembered for the next visit ── */
const root = document.documentElement;
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const setTheme = (theme: string) => {
  root.dataset.theme = theme;
  if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
};
setTheme(root.dataset.theme ?? 'dark');
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Private browsing can block storage; the switch still works for this visit
  }
});

/* ── Language menu: close on a tap elsewhere or Escape ── */
const langMenu = document.querySelector<HTMLDetailsElement>('[data-lang-switcher]');
if (langMenu) {
  document.addEventListener('click', (e) => {
    if (!langMenu.contains(e.target as Node)) langMenu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !langMenu.open) return;
    langMenu.open = false;
    langMenu.querySelector('summary')?.focus();
  });
}

/* ── 3. Reveal-on-scroll animations ── */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ── 4. Background videos ──
   Videos start without a source, so nothing downloads up front. When one
   scrolls near the screen we pick the small (720p) or large (1080p) file
   for this screen size and play it; off-screen videos pause to save battery.
   With "data saver" or "reduce motion" on, only the still poster is shown. */
const videos = document.querySelectorAll<HTMLVideoElement>('video[data-src]');
if (!reducedMotion && !saveData && 'IntersectionObserver' in window) {
  const vio = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const v = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          if (!v.src) {
            const hd = v.dataset.srcHd && window.innerWidth * devicePixelRatio >= 1800;
            v.src = (hd ? v.dataset.srcHd : v.dataset.src)!;
          }
          v.play().catch(() => {});
        } else if (v.src) {
          v.pause();
        }
      }),
    { rootMargin: '200px 0px' },
  );
  videos.forEach((v) => vio.observe(v));
}

/* ── 5. Pricing tabs (Adults / Children) ── */
const tabs = document.querySelectorAll<HTMLButtonElement>('[role="tab"]');
const selectTab = (id: string) => {
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute('aria-controls')!);
    if (panel) panel.hidden = !active;
  });
};
tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab.dataset.tab!)));
// Links like "Children's prices" open the right tab
document.querySelectorAll<HTMLAnchorElement>('[data-open-tab]').forEach((a) =>
  a.addEventListener('click', () => selectTab(a.dataset.openTab!)),
);

/* ── 6. Opening hours: "Open now" + today's row, in Erbil time ── */
const hoursEl = document.querySelector<HTMLElement>('[data-hours]');
if (hoursEl) {
  const hours = JSON.parse(hoursEl.dataset.hours!) as Record<string, { open: string; close: string } | null>;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hoursEl.dataset.tz,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const now = `${get('hour')}:${get('minute')}`;
  const today = hours[day];
  const isOpen = !!today && now >= today.open && now < today.close;

  hoursEl.querySelector(`[data-day="${day}"]`)?.classList.add('is-today');
  const badge = hoursEl.querySelector<HTMLElement>('[data-open-badge]');
  if (badge) {
    badge.textContent = isOpen ? badge.dataset.open! : badge.dataset.closed!;
    badge.classList.add(isOpen ? 'is-open' : 'is-closed');
    badge.hidden = false;
  }
}
