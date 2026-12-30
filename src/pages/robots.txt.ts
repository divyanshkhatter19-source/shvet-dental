import { clinic } from '../data/clinic';
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${clinic.url}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
