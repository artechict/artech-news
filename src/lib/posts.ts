import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPostsByLang(lang: Lang): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => data.lang === lang);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAllPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getCategoryBadgeClass(category: PostEntry['data']['category']): string {
  switch (category) {
    case 'model':
      return 'badge-model';
    case 'tool':
      return 'badge-tool';
    case 'research':
      return 'badge-research';
    case 'ecosystem':
      return 'badge-ecosystem';
  }
}

export function getDomainFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export const MONITORED_SOURCES = [
  { name: 'OpenAI News', url: 'https://openai.com/news/', type: 'Official Lab' },
  { name: 'Anthropic', url: 'https://www.anthropic.com/news', type: 'Official Lab' },
  { name: 'Google DeepMind', url: 'https://deepmind.google/discover/blog/', type: 'Official Lab' },
  { name: 'Hugging Face Blog', url: 'https://huggingface.co/blog', type: 'Open Ecosystem' },
  { name: 'HF Daily Papers', url: 'https://huggingface.co/papers', type: 'Research' },
  { name: 'arXiv cs.AI / cs.LG', url: 'https://arxiv.org/list/cs.AI/recent', type: 'Research' },
  { name: 'GitHub Trending AI', url: 'https://github.com/trending', type: 'Open Source' },
  { name: 'Hacker News', url: 'https://news.ycombinator.com/', type: 'Community' },
  { name: 'MIT Tech Review AI', url: 'https://www.technologyreview.com/topic/artificial-intelligence/', type: 'Journalism' },
  { name: 'The Verge AI', url: 'https://www.theverge.com/ai-artificial-intelligence', type: 'Journalism' },
];
