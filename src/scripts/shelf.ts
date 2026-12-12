// A sticky shelf uses normal document travel, so a flick can carry straight
// through the section. Direct horizontal gestures and keyboard scroll still work.
export function mountShelf() {
  const track = document.querySelector<HTMLElement>('[data-formats]');
  const panel = track?.querySelector<HTMLElement>('.formats-panel');
  const rail = panel?.querySelector<HTMLElement>('[data-hscroll]');
  if (!track || !panel || !rail) return () => {};
  const mobile = matchMedia('(max-width: 799px) and (prefers-reduced-motion: no-preference)');
  let distance = 0, travel = 0, inset = 0, frame = 0;
  let lastY = NaN;
  function sync() {
    frame = 0;
    if (!travel || scrollY === lastY) return;
    lastY = scrollY;
    const progress = Math.max(0, Math.min(1, (inset - track!.getBoundingClientRect().top) / travel));
    rail!.scrollLeft = progress * distance;
  }
  function schedule() {
    if (travel && !frame) frame = requestAnimationFrame(sync);
  }
  function measure() {
    const height = panel!.offsetHeight;
    distance = rail!.scrollWidth - rail!.clientWidth;
    inset = Math.round((innerHeight - height) / 2);
    travel = mobile.matches && inset >= 48 ? Math.max(0, Math.round(distance * .84)) : 0;
    track!.classList.toggle('following', travel > 0);
    track!.style.setProperty('--travel', travel + 'px');
    panel!.style.top = travel ? inset + 'px' : '';
    lastY = NaN;
    schedule();
  }
  function indicator() {
    if (distance > 0) panel!.style.setProperty('--progress', String(rail!.scrollLeft / distance));
  }
  const observer = new ResizeObserver(measure);
  observer.observe(panel);
  observer.observe(rail.firstElementChild!);
  mobile.addEventListener('change', measure);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  rail.addEventListener('scroll', indicator, { passive: true });
  measure();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    mobile.removeEventListener('change', measure);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    rail.removeEventListener('scroll', indicator);
  };
}
