/**
 * Buttons notice a mouse. From 40px away they lean towards it, by 4px at most, and a soft light
 * follows it across them. Mouse only: never on touch, and off for reduced motion.
 * This file sets the numbers, --near runs from 0 to 1, and `.btn` in global.css draws them.
 */
const ok = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const reach = 40, pull = 4, settle = 55; // px, px, ms
const names = ['--near', '--x', '--y', '--mx', '--my'];

interface Lean { near: number; x: number; y: number }
const onScreen = new Set<HTMLElement>();
const awake = new Map<HTMLElement, Lean>();
let mouse: { x: number; y: number } | undefined;
let frame = 0, before = 0;

const sleep = (b: HTMLElement) => {
  awake.delete(b);
  names.forEach((n) => b.style.removeProperty(n));
};

/** Eases every button on the screen towards where it should be, and stops once all have settled. */
const step = (now: number) => {
  const k = 1 - Math.exp(-(before ? Math.min(64, Math.max(1, now - before)) : 16) / settle);
  const boxes = [...onScreen].map((b) => [b, b.getBoundingClientRect()] as const); // read everything, then write
  let moving = false;
  for (const [b, r] of boxes) {
    const s = awake.get(b) ?? { near: 0, x: 0, y: 0 };
    // Measure from where the button rests, not from where it is leaning to.
    const left = r.left - s.x, top = r.top - s.y;
    let near = 0, x = 0, y = 0;
    if (mouse && r.width && !b.matches(':disabled, [aria-disabled="true"], [aria-busy="true"]')) {
      const dx = Math.max(left - mouse.x, 0, mouse.x - left - r.width);
      const dy = Math.max(top - mouse.y, 0, mouse.y - top - r.height);
      const n = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
      near = n * n * (3 - 2 * n);
      const vx = (mouse.x - left - r.width / 2) / (r.width / 2 + reach);
      const vy = (mouse.y - top - r.height / 2) / (r.height / 2 + reach);
      const p = (pull * near) / Math.max(1, Math.hypot(vx, vy));
      x = vx * p;
      y = vy * p;
    }
    if (!near && !awake.has(b)) continue;
    s.near += (near - s.near) * k;
    s.x += (x - s.x) * k;
    s.y += (y - s.y) * k;
    if (Math.abs(near - s.near) < 0.004 && Math.hypot(x - s.x, y - s.y) < 0.03) Object.assign(s, { near, x, y });
    else moving = true;
    if (!s.near) { sleep(b); continue; }
    awake.set(b, s);
    b.style.setProperty('--near', s.near.toFixed(3));
    b.style.setProperty('--x', `${s.x.toFixed(2)}px`);
    b.style.setProperty('--y', `${s.y.toFixed(2)}px`);
    if (mouse) {
      b.style.setProperty('--mx', `${(mouse.x - r.left).toFixed(1)}px`);
      b.style.setProperty('--my', `${(mouse.y - r.top).toFixed(1)}px`);
    }
  }
  before = moving ? now : 0;
  frame = moving ? requestAnimationFrame(step) : 0;
};
const wake = () => { frame ||= requestAnimationFrame(step); };
const leave = () => { if (mouse) { mouse = undefined; wake(); } };

const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  const b = e.target as HTMLElement;
  if (e.isIntersecting) onScreen.add(b);
  else { onScreen.delete(b); if (awake.has(b)) sleep(b); }
}), { rootMargin: `${reach}px` });
document.querySelectorAll<HTMLElement>('.btn').forEach((b) => seen.observe(b));

addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || !ok.matches) return leave();
  mouse = { x: e.clientX, y: e.clientY };
  wake();
}, { passive: true });
// The page can also move under a mouse that stands still.
addEventListener('scroll', () => { if (mouse) wake(); }, { passive: true, capture: true });
addEventListener('resize', () => { if (mouse) wake(); });
addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') leave(); }, { passive: true });
document.documentElement.addEventListener('pointerleave', leave);
document.addEventListener('pointerover', (e) => { if ((e.target as Element).localName === 'iframe') leave(); }, { passive: true });
ok.addEventListener('change', () => { if (!ok.matches) leave(); });

export {};
