import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;

export interface EditorProfile {
  id: string;
  initials: string;
  avatar: string;
  url: string;
  color: string;
  name: Record<Lang, string>;
  role: Record<Lang, string>;
  bio: Record<Lang, string>;
}

export const ARTECH_URL = 'https://artech-ict.com';

export const AUTHOR_ARAM: EditorProfile = {
  id: 'aram-azarm',
  initials: 'AA',
  avatar: '/images/aram-azarm.webp',
  url: ARTECH_URL,
  color: '#0f766e',
  name: {
    en: 'Aram Azarm',
    fa: 'Aram Azarm',
    ar: 'Aram Azarm',
    ckb: 'Aram Azarm',
  },
  role: {
    en: 'Founder & Editor, Artech',
    fa: 'مؤسس و سردبیر، Artech',
    ar: 'المؤسس ورئيس التحرير، Artech',
    ckb: 'دامەزرێنەر و سەرنووسەر، Artech',
  },
  bio: {
    en: 'Founder of Artech (artech-ict.com). Curating and publishing notable AI breakthroughs, research, and practical software across four languages.',
    fa: 'مؤسس مجموعه Artech (artech-ict.com). گردآوری و انتشار مهم‌ترین تحولات هوش مصنوعی، پژوهش‌ها و ابزارهای کاربردی جدید به چهار زبان.',
    ar: 'مؤسس Artech (artech-ict.com). ينتقي وينشر أبرز تطورات الذكاء الاصطناعي والأبحاث والأدوات العملية بأربع لغات.',
    ckb: 'دامەزرێنەری Artech (artech-ict.com). هەڵبژاردن و بڵاوکردنەوەی گرنگترین پێشکەوتنەکانی ژیری دەستکرد، توێژینەوە و ئامرازە بەسوودەکان بە چوار زمان.',
  },
};

export function getEditorForCategory(_category?: PostEntry['data']['category']): EditorProfile {
  return AUTHOR_ARAM;
}

export async function getPostsByLang(lang: Lang): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => data.lang === lang);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAllPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getDomainFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
