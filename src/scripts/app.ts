// Motion and behaviour. One clock (gsap.ticker). Everything created per page is torn down before the next swap.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let ctx: gsap.Context | undefined;
let cleanups: (() => void)[] = [];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(q));
function on(el: EventTarget, ev: string, fn: (e: any) => void, opts?: AddEventListenerOptions) {
  el.addEventListener(ev, fn, opts); cleanups.push(() => el.removeEventListener(ev, fn, opts));
}

/* hover states mirrored at the centre of the screen on touch devices */
function centerActive() {
  const touch = matchMedia('(any-pointer: coarse)');
  let observer: IntersectionObserver | undefined;
  let frame = 0;
  const updateRails = () => {
    frame = 0;
    $('[data-hscroll]').forEach((rail) => {
      const rect = rail.getBoundingClientRect();
      const visible = rect.bottom > innerHeight * .25 && rect.top < innerHeight * .75;
      const cards = $('[data-center]', rail).filter((el) => !(el as HTMLElement).hidden);
      let winner: Element | undefined;
      let distance = Infinity;
      if (visible) cards.forEach((card) => {
        const box = card.getBoundingClientRect();
        const d = Math.abs((box.left + box.right) / 2 - (rect.left + rect.right) / 2);
        if (d < distance) { distance = d; winner = card; }
      });
      cards.forEach((card) => card.classList.toggle('is-active', card === winner));
    });
  };
  const schedule = () => { if (!frame && touch.matches) frame = requestAnimationFrame(updateRails); };
  const setup = () => {
    observer?.disconnect();
    $('[data-center]').forEach((el) => el.classList.remove('is-active'));
    if (!touch.matches) return;
    const margin = Math.round(innerHeight * .4);
    observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle('is-active', entry.isIntersecting && !(entry.target as HTMLElement).hidden);
    }), { rootMargin: `-${margin}px 0px -${margin}px 0px` });
    $('[data-center]').filter((el) => !el.closest('[data-hscroll]')).forEach((el) => observer!.observe(el));
    schedule();
  };
  on(window, 'resize', setup);
  on(window, 'scroll', schedule, { passive: true });
  $('[data-hscroll]').forEach((rail) => on(rail, 'scroll', schedule, { passive: true }));
  on(touch, 'change', setup);
  setup();
  cleanups.push(() => { observer?.disconnect(); cancelAnimationFrame(frame); });
}

function chrome() {
  const head = document.querySelector<HTMLElement>('[data-header]');
  const fab = document.querySelector<HTMLElement>('[data-fab]');
  let footIn = false;
  const foot = document.querySelector('[data-footer]');
  const state = (y: number, dir: number) => {
    head?.classList.toggle('is-stuck', y > 24);
    head?.classList.toggle('is-hidden', y > 320 && dir > 0);
    fab?.classList.toggle('is-on', y > innerHeight * 0.55 && !footIn);
  };
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (st) => state(st.scroll(), st.direction) });
  if (foot) { const io = new IntersectionObserver(([e]) => { footIn = e.isIntersecting; state(scrollY, 1); }); io.observe(foot); cleanups.push(() => io.disconnect()); }
  state(scrollY, -1);
}

function menu() {
  const m = document.querySelector<HTMLElement>('[data-menu]');
  const open = document.querySelector<HTMLElement>('[data-menu-open]');
  if (!m || !open) return;
  const set = (v: boolean) => {
    m.hidden = !v; open.setAttribute('aria-expanded', String(v));
    document.documentElement.style.overflow = v ? 'hidden' : '';
    $('main, footer, header, [data-fab]').forEach((el) => ((el as HTMLElement).inert = v));
    if (v) { m.querySelector<HTMLElement>('[data-menu-close]')?.focus(); } else { open.focus({ preventScroll: true }); }
  };
  on(open, 'click', () => set(true));
  on(m.querySelector('[data-menu-close]')!, 'click', () => set(false));
  on(document, 'keydown', (e: KeyboardEvent) => {
    if (m.hidden) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') {
      const items = $<HTMLElement>('a[href],button,input', m).filter((el) => !el.hasAttribute('disabled'));
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    }
  });
  cleanups.push(() => { document.documentElement.style.overflow = ''; $('main, footer, header, [data-fab]').forEach((el) => ((el as HTMLElement).inert = false)); });
}

function media() {
  const saveData = (navigator as any).connection?.saveData;
  $<HTMLVideoElement>('video[data-loop]').forEach((v) => {
    if (reduced() || saveData) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().then(() => v.classList.add('is-playing')).catch(() => {}); else v.pause(); });
    io.observe(v); cleanups.push(() => io.disconnect());
  });
  $('[data-yt]').forEach((b) => on(b, 'click', () => {
    const id = b.getAttribute('data-yt')!;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    f.title = b.getAttribute('aria-label') ?? 'Video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    b.replaceWith(f); f.focus(); track('video_play', { video: id });
  }));
}

/* catalogue search and filter */
function catalogue() {
  const input = document.querySelector<HTMLInputElement>('[data-search]');
  if (!input) return;
  const items = $('[data-name]'), empty = document.querySelector<HTMLElement>('[data-empty]');
  const run = () => {
    const q = input.value.trim().toLowerCase(); let n = 0;
    items.forEach((i) => { const show = !q || i.dataset.name!.includes(q); i.hidden = !show; if (show) n++; });
    if (empty) empty.hidden = n > 0;
    const count = document.querySelector<HTMLElement>('[data-count]');
    if (count) count.textContent = `${n} ${document.documentElement.lang === 'te' ? 'ఉత్పత్తులు' : 'products'}`;
    const url = new URL(location.href);
    q ? url.searchParams.set('q', input.value) : url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
    items.filter((item) => item.hidden).forEach((item) => item.classList.remove('is-active'));
    ScrollTrigger.refresh();
  };
  input.value = new URLSearchParams(location.search).get('q') ?? '';
  run();
  on(document.querySelector('[data-clear-search]') ?? input, 'click', (e) => { if ((e.target as Element).closest('[data-clear-search]')) { input.value = ''; run(); input.focus(); } });
  let timer = 0;
  cleanups.push(() => clearTimeout(timer));
  on(input, 'input', () => { run(); clearTimeout(timer); timer = window.setTimeout(() => input.value && track('search', { term: input.value }), 900); });
}

/* product page: pack size chips update the WhatsApp message */
function sizes() {
  const box = document.querySelector<HTMLElement>('[data-sizes]');
  if (!box) return;
  const links = $<HTMLAnchorElement>('[data-order], [data-fab]');
  $<HTMLButtonElement>('button', box).forEach((b) => on(b, 'click', () => {
    $('button', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const msg = box.dataset.msg!.replace('__PACK__', b.textContent!.trim());
    links.forEach((a) => { a.href = `https://wa.me/${box.dataset.wa}?text=${encodeURIComponent(msg)}`; a.dataset.pack = b.textContent!.trim(); });
  }));
}

function form() {
  $<HTMLFormElement>('form[data-enquiry]').forEach((f) => on(f, 'submit', async (e: Event) => {
    e.preventDefault();
    const data = new FormData(f);
    const lines = [...data.entries()].filter(([k, v]) => v && !k.startsWith('_')).map(([k, v]) => `${k}: ${v}`);
    const message = `${f.dataset.intro}\n${lines.join('\n')}`;
    const viaEmail = (e as SubmitEvent).submitter?.getAttribute('value') === 'email';
    const status = f.querySelector<HTMLElement>('[data-status]')!;
    track('generate_lead', { channel: viaEmail ? 'email' : 'whatsapp' });
    if (f.dataset.key && viaEmail) {
      if (f.dataset.pending) return;
      f.dataset.pending = 'true';
      const buttons = $<HTMLButtonElement>('button[type=submit]', f);
      buttons.forEach((button) => button.disabled = true);
      try {
        data.append('access_key', f.dataset.key); data.append('subject', 'Wholesale enquiry from redlandmasala.com');
        const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        if (r.ok) { status.textContent = f.dataset.sent!; f.reset(); return; }
      } catch { /* Preserve the enquiry for an email handoff. */ } finally {
        delete f.dataset.pending;
        buttons.forEach((button) => button.disabled = false);
      }
    }
    status.textContent = f.dataset.opening!;
    location.href = viaEmail ? `mailto:${f.dataset.email}?subject=${encodeURIComponent('Wholesale enquiry')}&body=${encodeURIComponent(message)}` : `https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(message)}`;
  }));
}

/* analytics: GA4 loads after the page is idle, only when an ID is configured */
function track(name: string, params: Record<string, unknown> = {}) {
  (window as any).gtag?.('event', name, { language: document.body.dataset.lang, ...params });
}
let gaReady = false;
function analytics() {
  const id = document.body.dataset.ga;
  const w = window as any;
  if (id && !gaReady) {
    gaReady = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    w.gtag('js', new Date()); w.gtag('config', id, { send_page_view: false });
    const load = () => { const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`; document.head.append(s); };
    'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2500);
  }
  track('page_view', { page_location: location.href, page_title: document.title });
  const note = document.querySelector<HTMLElement>('[data-notice]');
  if (note && !localStorage.getItem('rl-notice')) { note.hidden = false; on(note.querySelector('[data-notice-ok]')!, 'click', () => { localStorage.setItem('rl-notice', '1'); note.hidden = true; }); }
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLElement>('[data-ev]');
  if (a) track(a.dataset.ev!, { store: a.dataset.store, product: a.dataset.product, pack: a.dataset.pack });
  const l = (e.target as Element).closest<HTMLElement>('[data-lang]:not(body)');
  if (l) { localStorage.setItem('rl-lang', l.dataset.lang!); track('language_switch', { to: l.dataset.lang }); }
});

function start() {
  document.documentElement.classList.replace('no-js', 'js');
  // Native scrolling keeps touch and desktop input immediate.
  ctx = gsap.context(() => { chrome(); });
  menu(); centerActive(); media(); catalogue(); sizes(); form(); analytics();

}
function stop() {
  ctx?.revert(); ScrollTrigger.getAll().forEach((t) => t.kill());
  cleanups.forEach((f) => f()); cleanups = [];
}
document.addEventListener('astro:page-load', start);
document.addEventListener('astro:before-swap', stop);
