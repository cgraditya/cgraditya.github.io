import type { APIContext } from 'astro';
import { buatRss } from '../../lib/rss';

export async function GET(context: APIContext) {
  return buatRss(context, 'en');
}
