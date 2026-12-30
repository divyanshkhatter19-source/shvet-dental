import { clinic } from '../data/clinic';
import { guides } from '../data/guides';

const pages = ['/', '/treatments/', ...guides.map((g) => `/treatments/${g.slug}/`), '/our-clinic/', '/reviews/', '/faqs/', '/book/', '/privacy/'];

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${clinic.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
