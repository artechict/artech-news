import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;

export interface EditorProfile {
  id: string;
  beat: PostEntry['data']['category'];
  initials: string;
  color: string;
  name: Record<Lang, string>;
  role: Record<Lang, string>;
  bio: Record<Lang, string>;
}

export const EDITORIAL_TEAM: EditorProfile[] = [
  {
    id: 'nima',
    beat: 'model',
    initials: 'NF',
    color: '#0f766e',
    name: { en: 'Nima Farhadi', fa: 'نیما فرهادی', ar: 'نيما فرهادي', ckb: 'نیما فەرهادی' },
    role: {
      en: 'AI Models Editor',
      fa: 'دبیر بخش مدل‌های هوش مصنوعی',
      ar: 'محرر قسم النماذج',
      ckb: 'سەرنووسەری بەشی مۆدێلەکان',
    },
    bio: {
      en: 'Covers foundation model launches, benchmarks, and inference architecture.',
      fa: 'معرفی مدل‌های جدید، ارزیابی‌های فنی و معماری استنتاج.',
      ar: 'يغطي إطلاق النماذج الجديدة ومعايير الأداء وهندسة الاستدلال.',
      ckb: 'ڕووماڵی مۆدێلە نوێیەکان، هەڵسەنگاندنی تەکنیکی و تەلارسازی کارپێکردن.',
    },
  },
  {
    id: 'sara',
    beat: 'tool',
    initials: 'SM',
    color: '#b45309',
    name: { en: 'Sara Mansouri', fa: 'سارا منصوری', ar: 'سارة منصوري', ckb: 'سارا مەنسووری' },
    role: {
      en: 'Software & Tools Editor',
      fa: 'دبیر نرم‌افزار و ابزارها',
      ar: 'محررة الأدوات والبرمجيات',
      ckb: 'سەرنووسەری ئامراز و نەرمەکاڵا',
    },
    bio: {
      en: 'Reviews practical AI apps, developer tooling, and open-source releases.',
      fa: 'بررسی اپلیکیشن‌های کاربردی، ابزارهای توسعه‌دهندگان و پروژه‌های متن‌باز.',
      ar: 'تراجع تطبيقات الذكاء الاصطناعي العملية والمشاريع مفتوحة المصدر.',
      ckb: 'پێداچوونەوەی ئەپە کردارییەکان و پڕۆژە سەرچاوەکراوەکان.',
    },
  },
  {
    id: 'karwan',
    beat: 'research',
    initials: 'KR',
    color: '#1d4ed8',
    name: { en: 'Karwan Rashid', fa: 'کاروان رشید', ar: 'كاروان رشيد', ckb: 'کاروان ڕەشید' },
    role: {
      en: 'Research Correspondent',
      fa: 'خبرنگار حوزه پژوهش',
      ar: 'مراسل الأبحاث العلمية',
      ckb: 'پەیامنێری توێژینەوەی زانستی',
    },
    bio: {
      en: 'Distills notable scientific papers and breakthroughs into clear briefings.',
      fa: 'ترجمه و تحلیل مقالات علمی و دستاوردهای تازه پژوهشی به زبان ساده و دقیق.',
      ar: 'يلخّص أبرز الأوراق العلمية والاختراقات البحثية بلغة واضحة.',
      ckb: 'پوختەکردنەوەی گرنگترین توێژینەوە زانستییەکان بە زمانێکی ڕوون.',
    },
  },
  {
    id: 'tariq',
    beat: 'ecosystem',
    initials: 'TJ',
    color: '#475569',
    name: { en: 'Tariq Al-Jamil', fa: 'طارق الجمیل', ar: 'طارق الجميل', ckb: 'تارق ئەلجەمیل' },
    role: {
      en: 'Industry Editor',
      fa: 'دبیر صنعت و بازار فناوری',
      ar: 'محرر قطاع التكنولوجيا',
      ckb: 'سەرنووسەری پیشەسازی و بازاڕ',
    },
    bio: {
      en: 'Tracks product strategy, open ecosystems, and real-world AI adoption.',
      fa: 'دنبال‌کردن روندهای بازار، اکوسیستم‌های باز و کاربرد واقعی AI در کسب‌وکارها.',
      ar: 'يتابع تحولات السوق والمنظومات المفتوحة وتبني الذكاء الاصطناعي عملياً.',
      ckb: 'چاودێریکردنی گۆڕانکارییەکانی بازاڕ و بەکارهێنانی کرداری ژیری دەستکرد.',
    },
  },
];

export function getEditorForCategory(category: PostEntry['data']['category']): EditorProfile {
  return EDITORIAL_TEAM.find((e) => e.beat === category) ?? EDITORIAL_TEAM[0];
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
