import type { APIContext } from 'astro';
import { DICT, LANGS, formatDate, type Lang } from '../../lib/i18n';
import { getPostsByLang } from '../../lib/posts';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = DICT[lang];
  const posts = await getPostsByLang(lang);

  const payload = posts.map((p) => ({
    slug: p.data.postSlug,
    url: `/${lang}/posts/${p.data.postSlug}/`,
    title: p.data.title,
    excerpt: p.data.excerpt,
    category: p.data.category,
    categoryLabel: t.categories[p.data.category],
    date: p.data.date.toISOString(),
    dateLabel: formatDate(p.data.date, lang),
    cover: p.data.cover,
    sourceName: p.data.sourceName,
    tags: p.data.tags,
    tldr: p.data.tldr,
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
