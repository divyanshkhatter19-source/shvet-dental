/** Renders the share image, logo PNG and icons. Run after changing the logo or hero photo: node scripts/render-share.mjs */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const data = (p, type) => `data:${type};base64,${readFileSync(new URL(p, root)).toString('base64')}`;
const photo = data('src/assets/clinic/reception-sofa-mirror.jpg', 'image/jpeg');
const sage = data('src/assets/brand/shvet-logo-sage.svg', 'image/svg+xml');
const icon = data('public/favicon.svg', 'image/svg+xml');
const display = data('src/assets/fonts/cormorant-garamond.woff2', 'font/woff2');
const text = data('src/assets/fonts/plus-jakarta-sans.woff2', 'font/woff2');
const b = await chromium.launch({ channel: 'chrome' });
const page = await b.newPage();
const shot = async (w, h, html, out, opt = {}) => {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<style>@font-face{font-family:D;src:url(${display});font-weight:300 700}@font-face{font-family:T;src:url(${text});font-weight:200 800}*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden;position:relative}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return page.screenshot({ path: out && new URL(out, root).pathname, ...opt });
};
await shot(1200, 630, `<img src="${photo}" style="position:absolute;width:1200px;height:760px;object-fit:cover;object-position:0 0">
  <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" style="position:absolute;inset:0;width:1200px;height:631px;fill:#fff"><path d="M1002 -10H700C640 40 560 60 520 150S500 330 470 440 396 600 392 730 432 900 408 1002H1002Z"/></svg>
  <div style="position:absolute;left:655px;right:50px;top:112px;color:#26301f"><img src="${sage}" style="width:270px;display:block">
  <p style="font:600 68px/1.02 D;letter-spacing:-.012em;margin-top:48px">Gentle, careful dentistry</p>
  <p style="font:500 27px/1.45 T;color:#4e5a48;margin-top:24px">Jagatpura, Jaipur<br>shvetdental.com</p></div>`, 'public/share/shvet-dental.jpg', { type: 'jpeg', quality: 86 });
await shot(800, 480, `<img src="${sage}" style="position:absolute;left:80px;top:67px;width:640px">`, 'public/share/shvet-dental-logo.png');
await shot(180, 180, `<img src="${icon}" style="width:180px;height:180px;background:#fff">`, 'public/apple-touch-icon.png');
const png = await shot(32, 32, `<img src="${icon}" style="width:32px;height:32px">`, undefined);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32;
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(new URL('public/favicon.ico', root), Buffer.concat([head, png]));
await b.close();
