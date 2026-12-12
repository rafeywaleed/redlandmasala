import { mountShelf } from "./shelf";
import { journey } from "./journey";
// Motion and behaviour. One clock (gsap.ticker). Everything created per page is torn down before the next swap.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

let ctx: gsap.Context | undefined;
let mm: gsap.MatchMedia | undefined;
let lenis: Lenis | undefined;
let cleanups: (() => void)[] = [];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(q));
function on(el: EventTarget, ev: string, fn: (e: any) => void, opts?: AddEventListenerOptions) {
  el.addEventListener(ev, fn, opts); cleanups.push(() => el.removeEventListener(ev, fn, opts));
}

/* hover states mirrored at the centre of the screen on touch devices */
function centerActive() {
  if (!matchMedia('(hover: none)').matches) return;
  const watch = (els: Element[], root: Element | null, rootMargin: string) => {
    if (!els.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting)), { root, rootMargin });
    els.forEach((el) => io.observe(el)); cleanups.push(() => io.disconnect());
  };
  watch($('[data-center]').filter((el) => !el.closest('[data-hscroll]')), null, '-40% 0px -40% 0px');
  $('[data-hscroll]').forEach((sc) => watch($('[data-center]', sc), sc, '0px -42% 0px -42%'));
}

function smooth() {
  if (document.documentElement.classList.contains('preview') || reduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  lenis = new Lenis({ lerp: 0.11 });
  const tick = (time: number) => lenis?.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  cleanups.push(() => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined; });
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
    if (v) { lenis?.stop(); m.querySelector<HTMLElement>('[data-menu-close]')?.focus(); } else { lenis?.start(); open.focus({ preventScroll: true }); }
  };
  on(open, 'click', () => set(true));
  on(m.querySelector('[data-menu-close]')!, 'click', () => set(false));
  on(document, 'keydown', (e: KeyboardEvent) => { if (e.key === 'Escape' && !m.hidden) set(false); });
  cleanups.push(() => { document.documentElement.style.overflow = ''; });
}

function motion() {
  mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // headline lines rise out of masks
    $('[data-split]').forEach((el) => {
      const telugu = document.documentElement.lang === 'te';
      SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, linesClass: telugu ? 'split-line te' : 'split-line',
        onSplit: (s) => gsap.from(s.lines, { yPercent: 112, duration: 0.9, ease: 'power4.out', stagger: 0.09, delay: 0.05, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }) });
    });
    $('[data-reveal]').forEach((el) => gsap.from(el, { opacity: 0, y: 24, duration: 0.56, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $('[data-stagger]').forEach((g) => gsap.from(g.children, { opacity: 0, y: 28, duration: 0.6, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: g, start: 'top 86%', once: true } }));
  });
}

function scrollMotion() {
  mm?.add('(prefers-reduced-motion: no-preference)', () => {
    // painted washes bloom open
    $('.wash').filter((el) => !el.closest('.hero, .page-head')).forEach((el) => gsap.from(el, { scale: 0.72, opacity: 0, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: el.parentElement, start: 'top 80%', once: true } }));
    // brush stroke reveal
    $('[data-brush]').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    // words ink in
    $('[data-ink]').forEach((el) => SplitText.create(el, { type: 'words', onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.52 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 48%', scrub: true } }) }));
    $('[data-drift]').forEach((el) => gsap.to(el, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: true } }));
    $('[data-rise]').forEach((g) => gsap.from(g.children, { yPercent: 40, opacity: 0, duration: 0.7, ease: 'back.out(1.4)', stagger: 0.07, scrollTrigger: { trigger: g, start: 'top 82%', once: true } }));
  });
}

/* home hero: one spice at a time; chips, swipe, pause */
function hero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root) return;
  const slides = $('[data-slide]', root), chips = $<HTMLButtonElement>('[data-chip]', root), rail = root.querySelector<HTMLElement>('[data-chips]')!;
  const pause = root.querySelector<HTMLButtonElement>('[data-pause]')!;
  let at = 0, timer = 0, auto = !reduced(), visible = true;
  const warm = (i: number) => { const s = slides[(i + slides.length) % slides.length]; s.classList.add('seen'); };
  const show = (i: number) => {
    at = (i + slides.length) % slides.length;
    warm(at);
    void slides[at].offsetWidth;
    slides.forEach((s, n) => s.classList.toggle('on', n === at));
    chips.forEach((c, n) => c.setAttribute('aria-pressed', String(n === at)));
    rail.scrollTo({ left: chips[at].offsetLeft - rail.offsetLeft - (rail.clientWidth - chips[at].offsetWidth) / 2, behavior: reduced() ? 'auto' : 'smooth' });
  };
  const run = () => {
    clearTimeout(timer);
    const going = auto && visible && !document.hidden;
    root.classList.remove('is-auto'); void root.offsetWidth; root.classList.toggle('is-auto', going);
    if (!going) return;
    timer = window.setTimeout(() => { show(at + 1); run(); }, 4500);
    window.setTimeout(() => warm(at + 1), 2200);
  };
  // a tap or swipe restarts the clock; only the pause button stops the slideshow
  chips.forEach((c, n) => on(c, 'click', () => { show(n); run(); }));
  on(pause, 'click', () => { auto = !auto; pause.setAttribute('aria-pressed', String(!auto)); run(); });
  if (!auto) pause.setAttribute('aria-pressed', 'true');
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  let x0: number | null = null, swiped = false;
  on(stage, 'pointerdown', (e: PointerEvent) => { x0 = e.clientX; swiped = false; });
  on(stage, 'pointerup', (e: PointerEvent) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { swiped = true; show(at + (dx < 0 ? 1 : -1)); run(); } });
  on(stage, 'click', (e: Event) => { if (swiped) e.preventDefault(); }, { capture: true });
  on(stage, 'dragstart', (e: Event) => e.preventDefault());
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.35 });
  io.observe(root);
  on(document, 'visibilitychange', run);
  cleanups.push(() => { clearTimeout(timer); io.disconnect(); });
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
    const q = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    items.forEach((i) => { const show = q.every(term => i.dataset.name!.includes(term)); i.hidden = !show; if (show) n++; });
    if (empty) empty.hidden = n > 0;
    const count = document.querySelector<HTMLElement>('[data-count]');
    if(count) count.textContent = q.length && n ? (document.documentElement.lang === 'te' ? n+' ఉత్పత్తులు' : n+(n===1?' product':' products')) : '';
    ScrollTrigger.refresh();
  };
  input.value = new URLSearchParams(location.search).get('q') ?? '';
  if (input.value) run();
  if(location.hash === '#find') input.focus();
  const clear = document.querySelector<HTMLElement>('[data-clear]');
  if(clear) on(clear,'click',()=>{input.value='';run();input.focus()});
  let timer = 0;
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
    if (f.dataset.key) {
      try {
        data.append('access_key', f.dataset.key); data.append('subject', 'Wholesale enquiry from redlandmasala.com');
        const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        if (r.ok) { status.textContent = f.dataset.sent!; f.reset(); return; }
      } catch { /* fall through to WhatsApp */ }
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
    typeof requestIdleCallback === 'function' ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2500);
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
  smooth();
  cleanups.push(mountShelf());
  ctx = gsap.context(() => { chrome(); motion(); });
  // below-the-fold effects wait for an idle moment so they never delay first paint
  const later = () => ctx?.add(() => scrollMotion());
  const id = typeof requestIdleCallback === 'function' ? requestIdleCallback(later, { timeout: 1200 }) : window.setTimeout(later, 300);
  cleanups.push(() => ('cancelIdleCallback' in window ? cancelIdleCallback(id) : clearTimeout(id)));
  menu(); centerActive(); hero(); const scene = document.querySelector<HTMLElement>(".journey,.harvest"); if(scene) cleanups.push(journey(scene)); media(); catalogue(); sizes(); form(); analytics();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
function stop() {
  mm?.revert(); ctx?.revert(); ScrollTrigger.getAll().forEach((t) => t.kill());
  cleanups.forEach((f) => f()); cleanups = [];
}
/* dev tools: apply the chosen home hero to the incoming page before it is shown */
function chosenLab(doc: Document, url: URL) {
  let st: Record<string, string> = {};
  try { st = JSON.parse(localStorage.getItem('rl-lab') || '{}'); } catch {}
  (url.searchParams.get('lab') || '').split(',').forEach((p) => { const [k, v] = p.split(':'); if (k && v) st[k] = v; });
  for (const [k, v] of Object.entries(st)) {
    doc.documentElement.setAttribute(`data-lab-${k}`, v);
    const slot = doc.querySelector<HTMLElement>(`[data-lab-slot="${k}"]`);
    const t = doc.querySelector<HTMLTemplateElement>(`template[data-lab-alt="${k}:${v}"]`);
    if (slot && t && slot.dataset.v !== v) { slot.replaceChildren(t.content.cloneNode(true)); slot.dataset.v = v; }
  }
}
function chosenHero(doc: Document, url: URL) {
  const slot = doc.querySelector<HTMLElement>('[data-hero-slot]');
  if (!slot) return;
  const k = url.searchParams.get('hero') || localStorage.getItem('rl-hero');
  if (!k || slot.dataset.variant === k) return;
  const t = doc.querySelector<HTMLTemplateElement>(`template[data-hero-alt="${CSS.escape(k)}"]`);
  if (t) { slot.replaceChildren(t.content.cloneNode(true)); slot.dataset.variant = k; }
}
document.addEventListener('astro:before-swap', (e) => { chosenHero(e.newDocument, e.to); chosenLab(e.newDocument, e.to); });

document.addEventListener('astro:page-load', start);
document.addEventListener('astro:before-swap', stop);

// Capture the actual tap, or use the centre of a keyboard-activated link.
// Only the selected pack travels between pages. Other thumbnails stay in place.
let origin: {url:string;x:number;y:number;pack?:string}|undefined;
document.addEventListener('click', (event) => {
  const link=(event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!link || link.origin!==location.origin || link.target==='_blank' || event.metaKey || event.ctrlKey) return;
  const box=link.getBoundingClientRect();
  origin={url:link.href,x:event.detail?event.clientX:box.left+box.width/2,
    y:event.detail?event.clientY:box.top+box.height/2,pack:link.querySelector<HTMLElement>('[data-pack]')?.dataset.pack};
},true);
document.addEventListener('astro:before-preparation', (event) => {
  if (reduced() || origin?.url!==event.to.href || !origin.pack) return;
  const pack=document.querySelector<HTMLElement>('[data-pack="'+CSS.escape(origin.pack)+'"]');
  if(pack) pack.style.viewTransitionName='chosen-pack';
});
document.addEventListener('astro:before-swap',(event)=>{
  const point=origin?.url===event.to.href?origin:undefined;
  origin=undefined;
  if(reduced())return;
  const x=point?.x??innerWidth/2,y=point?.y??innerHeight/2;
  const style=event.newDocument.documentElement.style;
  style.setProperty('--tap-x',x+'px');
  style.setProperty('--tap-y',y+'px');
  style.setProperty('--reach',Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+'px');
  if(point?.pack){
    const pack=event.newDocument.querySelector<HTMLElement>('[data-pack="'+CSS.escape(point.pack)+'"]');
    if(pack) {
      pack.style.viewTransitionName='chosen-pack';
      event.viewTransition.finished.then(()=>pack.style.removeProperty('view-transition-name'));
    }
  }
});
