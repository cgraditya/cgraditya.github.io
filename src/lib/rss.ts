import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getBlogPosts } from './content';
import { getHalaman, getSettings } from './site';
import { localeUntuk, rute, type Bahasa } from './i18n';

/** Buat feed RSS untuk bahasa tertentu (dipakai /rss.xml dan /en/rss.xml). */
export async function buatRss(context: APIContext, lang: Bahasa) {
  const [settings, halaman, posts] = await Promise.all([
    getSettings(lang),
    getHalaman(lang),
    // Draft tidak pernah masuk RSS, termasuk saat mode pengembangan.
    getBlogPosts({ includeDrafts: false, lang }),
  ]);

  return rss({
    title: `${settings.name} - ${halaman.blog.eyebrow}`,
    description: settings.seo.description,
    site: context.site ?? new URL(settings.url),
    trailingSlash: true,
    customData: `<language>${localeUntuk(lang)}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `${rute(lang, 'blog')}${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
