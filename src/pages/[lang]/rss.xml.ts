import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { DICT, LANGS, type Lang } from '../../lib/i18n';
import { getPostsByLang } from '../../lib/posts';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = DICT[lang];
  const posts = await getPostsByLang(lang);

  return rss({
    title: `Artech News (${lang.toUpperCase()})`,
    description: t.siteDescription,
    site: context.site ?? 'https://news.artech-ict.com',
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: `/${lang}/posts/${post.data.postSlug}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
