import type { APIContext } from 'astro';
import { getSettings } from '../lib/site';

export async function GET(context: APIContext) {
  const settings = await getSettings();
  const basis = (context.site ?? new URL(settings.url)).href.replace(/\/+$/, '');
  const isi = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${basis}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(isi, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
