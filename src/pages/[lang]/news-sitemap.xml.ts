import type { APIContext } from 'astro';
import { LANGS, type Lang } from '../../lib/i18n';
import { getPostsByLang } from '../../lib/posts';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const siteUrl = (context.site?.toString() ?? 'https://news.artech-ict.com').replace(/\/$/, '');
  const posts = await getPostsByLang(lang);

  // Google News <news:language> requires ISO 639-1 (2-letter) codes; map Sorani 'ckb' -> 'ku'
  const newsLang = lang === 'ckb' ? 'ku' : lang;
  // Google News sitemap includes recent stories (up to 1000)
  const urls = posts.slice(0, 1000).map((post) => {
    const loc = `${siteUrl}/${lang}/posts/${post.data.postSlug}/`;
    const pubDate = post.data.date.toISOString();
    const title = escapeXml(post.data.title);
    const keywords = escapeXml(post.data.tags.join(', '));
    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>Artech News</news:name>
        <news:language>${newsLang}</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${title}</news:title>
      ${keywords ? `<news:keywords>${keywords}</news:keywords>` : ''}
    </news:news>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
