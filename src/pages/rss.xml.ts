import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getBlogPosts } from '../lib/content';
import { getHalaman, getSettings } from '../lib/site';

export async function GET(context: APIContext) {
  const [settings, halaman, posts] = await Promise.all([
    getSettings(),
    getHalaman(),
    // Draft tidak pernah masuk RSS, termasuk saat mode pengembangan.
    getBlogPosts({ includeDrafts: false }),
  ]);

  return rss({
    title: `${settings.name} — ${halaman.blog.eyebrow}`,
    description: settings.seo.description,
    site: context.site ?? new URL(settings.url),
    trailingSlash: true,
    customData: '<language>id-ID</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
