/**
 * All the motion on the site. Pages are complete without it: this file adds `motion` to <html>,
 * then gives a waiting state only to things still below the screen. Reduced motion never starts it,
 * and global.css also switches every waiting state off for reduced motion and for print.
 */
const root = document.documentElement;
const all = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** What waits, how much of it must be on screen, and the pause between neighbours in ms. */
const kinds: [selector: string, part: number, pause: number][] = [
  ['main h2:not(#form h2, .text h2)', 0.5, 0], // never the form, nor a page that is all reading
  ['[data-rule]', 0.5, 0],
  ['[data-uncover]', 0.15, 120],
  ['[data-light]', 0.35, 180],
];

/** Something that follows the scroll. `measure` reads the page, `draw` only writes. */
interface Track { el: Element; measure(): void; draw(): void }

let y = 0, moved = 0, speed = 0, frame = 0, vh = 0, vw = 0;
const live = new Set<Track>();

/** The step line, its markers, the counter and the tooth. */
const steps = (el: HTMLElement): Track => {
  const track = el.querySelector<HTMLElement>('[data-track]')!;
  const marks = all('[data-mark]', track);
  const rows = marks.map((m) => m.closest('li')!);
  const trails = all<SVGSVGElement>('.trail', track);
  const count = el.querySelector('[data-now]');
  const gap = Number(el.dataset.gap ?? -1); // bare numbers keep a gap; round markers sit on the line
  let across = false, start = 0, span = 1, at: number[] = [], done = -1;
  return {
    el,
    measure() {
      const box = track.getBoundingClientRect();
      const r = marks.map((m) => m.getBoundingClientRect());
      across = Math.abs(r[0]!.top - r[1]!.top) < 4;
      const middle = across ? r[0]!.top + r[0]!.height / 2 - box.top : r[0]!.left + r[0]!.width / 2 - box.left;
      const edge = (b: DOMRect, end: 0 | 1) => {
        const a = across ? b.left - box.left : b.top - box.top, size = across ? b.width : b.height;
        return gap < 0 ? a + size / 2 : a + end * size + (end ? gap : -gap);
      };
      const from = edge(r[0]!, 1);
      span = edge(r.at(-1)!, 0) - from;
      start = box.top + y + (across ? 0 : from);
      at = r.map((b, i) => (i ? (edge(b, 0) - from) / span : 0));
      const point = (a: number, c: number) => (across ? [a, c] : [c, a]).map((n) => n.toFixed(1)).join(' ');
      const d = r.slice(1).map((b, i) => {
        const s = edge(r[i]!, 1) - from, e = edge(b, 0) - from, l = (e - s) / 3;
        const swing = (!across && i % 2 ? -1 : 1) * Math.min(14, l * 0.4); // side to side down the page, one ripple a stretch across it
        return `M${point(s, 0)}C${point(s + l, swing)} ${point(e - l, across ? -swing : swing)} ${point(e, 0)}`;
      }).join('');
      trails.forEach((t) => {
        t.style.left = `${across ? from : middle}px`;
        t.style.top = `${across ? middle : from}px`;
        t.style.width = across ? `${span}px` : '1px';
        t.style.height = across ? '1px' : `${span}px`;
        t.firstElementChild!.setAttribute('d', d);
      });
      el.classList.toggle('across', across);
    },
    draw() {
      const p = across ? (y + vh * 0.84 - start) / (vh * 0.4) : (y + vh * 0.58 - start) / span;
      trails[1]!.style.setProperty('--p', clamp(p).toFixed(4));
      const n = at.filter((a) => p >= Math.min(a, 0.999)).length;
      if (n === done) return;
      done = n;
      rows.forEach((li, i) => li.classList.toggle('on', i < n));
      el.style.setProperty('--done', String(n / at.length));
      el.classList.toggle('complete', n === at.length);
      if (count) count.textContent = String(Math.max(1, n));
    },
  };
};

/** Section waves drift 3% sideways while they cross the screen. */
const drift = (el: HTMLElement): Track => {
  const svg = el.firstElementChild as SVGElement;
  let top = 0, h = 0;
  return {
    el,
    measure() { const r = el.getBoundingClientRect(); top = r.top + y; h = r.height; },
    draw() { svg.style.transform = `translateX(${((clamp((y + vh - top) / (vh + h)) - 0.5) * 3).toFixed(3)}%)`; },
  };
};

/** The hero photo leaves 4% slower than the page. */
const slow = (el: HTMLElement): Track => {
  const photo = el.firstElementChild as HTMLElement;
  return {
    el,
    measure() {},
    draw() { photo.style.transform = y > 0 ? `translateY(${(Math.min(y, 1200) * 0.04).toFixed(1)}px)` : ''; },
  };
};

const begin = () => {
  root.classList.add('motion');
  y = scrollY;

  // Reveals play each time someone scrolls down to them. They reset only once they are well below
  // the screen, so nothing in view ever disappears. Scrolling up never plays anything.
  const rules = new Map<Element, (typeof kinds)[number]>();
  const timers = new Map<Element, number>();
  const met = new Set<Element>();
  const reset = (el: Element) => {
    clearTimeout(timers.get(el));
    el.classList.remove('go');
    el.classList.add('wait');
  };
  const show = (el: Element, pause = -1) => {
    el.classList.remove('wait');
    if (pause < 0) return; // at once
    (el as HTMLElement).style.setProperty('--pause', `${pause}ms`);
    el.classList.add('go');
    timers.set(el, window.setTimeout(() => el.classList.remove('go'), 1800 + pause));
  };
  const seen = new IntersectionObserver((entries) => {
    const rushed = performance.now() - moved < 100 && speed > 3; // px per ms: a jump or a hard flick
    const next = new Map<number, number>();
    entries.sort((a, b) => a.boundingClientRect.left - b.boundingClientRect.left).forEach((e) => {
      const el = e.target, [, part, pause] = rules.get(el)!;
      if (!met.has(el)) {
        met.add(el);
        if (!e.isIntersecting) reset(el); // on or above the first screen: not hidden
      } else if (el.classList.contains('wait') && e.isIntersecting && (e.intersectionRatio >= part || e.boundingClientRect.top < 0)) {
        const turn = next.get(pause) ?? 0;
        next.set(pause, turn + pause);
        show(el, rushed || e.boundingClientRect.bottom < 0 ? -1 : turn);
      }
    });
  }, { rootMargin: '99999px 0px 0px', threshold: [0, 0.15, 0.35, 0.5] });
  // The 100px leaves room for the light around an arch, which reaches past its edge.
  const gone = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting && !e.target.contains(document.activeElement)) reset(e.target);
  }), { rootMargin: '99999px 0px 100px' });
  kinds.forEach((k) => all(k[0]).forEach((el) => { rules.set(el, k); seen.observe(el); gone.observe(el); }));
  document.addEventListener('focusin', (e) => {
    const f = e.target as Element;
    if (f.id !== 'main') all('.wait').forEach((el) => { if (el.contains(f) || f.contains(el)) show(el); });
  });

  // Scroll-linked parts: one listener, and work only while such a part is near the screen.
  const tracks = [...all('[data-steps]').map(steps), ...all('[data-drift]').map(drift), ...all('[data-slow]').map(slow)];
  const draw = () => { frame = 0; live.forEach((t) => t.draw()); };
  const measure = () => {
    y = scrollY;
    // A phone's address bar changes the height a little while scrolling. That must not move the line.
    if (innerWidth !== vw || Math.abs(innerHeight - vh) > 120) { vw = innerWidth; vh = innerHeight; }
    tracks.forEach((t) => t.measure());
    draw();
  };
  addEventListener('scroll', () => {
    const now = performance.now(), to = scrollY;
    speed = Math.abs(to - y) / Math.min(32, Math.max(8, now - moved));
    moved = now;
    y = to;
    if (live.size) frame ||= requestAnimationFrame(draw);
  }, { passive: true });
  addEventListener('resize', measure);
  const sizes = new ResizeObserver(measure);
  sizes.observe(document.body);
  all('[data-track]').forEach((t) => sizes.observe(t));
  const near = new IntersectionObserver((entries) => entries.forEach((e) => {
    const t = tracks.find((x) => x.el === e.target)!;
    if (e.isIntersecting) live.add(t); else live.delete(t);
    t.draw();
  }), { rootMargin: '25% 0px' });
  tracks.forEach((t) => near.observe(t.el));
};

if (calm.matches) calm.addEventListener('change', begin, { once: true });
else begin();

// Photos travel only to a guide and back again, and only those on the screen. Others fade with the page.
const guide = /\/treatments\/[^/#?]+\//;
const photos = all('[style*="view-transition-name"]');
const stay = (every = false) => photos.forEach((p) => {
  const r = p.getBoundingClientRect();
  p.classList.toggle('stay', every || r.bottom < 0 || r.top > innerHeight);
});
addEventListener('pageswap', ({ activation: a }) => stay(!!a?.entry && !guide.test(a.entry.url ?? '') && !(guide.test(location.pathname) && a.navigationType === 'traverse')));

// Going back. Safari draws the change of page while the returning one is still scrolled to its top, and only
// then puts it where it was, so this puts it there first. Safari would also glide to whatever had the focus.
// A tapped link lets go of it here, and one reached with the keyboard keeps it.
let left = -1, wide = 0;
addEventListener('pagehide', () => {
  left = scrollY;
  wide = innerWidth;
  const f = document.activeElement;
  if (f instanceof HTMLElement && !f.matches(':focus-visible')) f.blur();
});
addEventListener('pagereveal', () => {
  if (left < 0) return;
  if (innerWidth === wide && Math.abs(scrollY - left) > 1) scrollTo({ top: left, behavior: 'instant' });
  stay();
});
