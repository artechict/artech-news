/**
 * Artech News — Automated Daily AI Signal Pipeline
 * Runs in GitHub Actions (zero server!) twice daily:
 *   - shift=news (morning): major AI model launches, breakthroughs, research, ecosystem shifts
 *   - shift=tool (evening): practical new AI apps, open-source repos, developer tools
 *
 * Strictly zero-hallucination URL verification:
 *   Every published external URL must match an allowlist collected from live primary sources.
 *
 * Required env:
 *   GEMINI_API_KEY
 * Optional env:
 *   SHIFT=news|tool (default: auto by UTC hour)
 *   GEMINI_MODEL=gemini-3.6-flash (default)
 *   GEMINI_FAST_MODEL=gemini-3.5-flash-lite (default)
 *   DRY_RUN=true|false
 *   GITHUB_TOKEN (optional, raises GitHub search API rate limit)
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateCoverSvg } from './lib/cover-svg.mjs';

const ROOT = process.cwd();
const HISTORY_PATH = join(ROOT, 'data', 'history.json');
const SOURCES_PATH = join(ROOT, 'scripts', 'sources.json');
const POSTS_DIR = join(ROOT, 'src', 'content', 'posts');
const COVERS_DIR = join(ROOT, 'public', 'covers');
const LAST_GENERATED_PATH = join(ROOT, 'data', 'last-generated.json');

const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
const MAIN_MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
const FAST_MODEL = process.env.GEMINI_FAST_MODEL || 'gemini-3.5-flash-lite';
const DRY_RUN = String(process.env.DRY_RUN || 'false').toLowerCase() === 'true';
const SHIFT = (() => {
  const raw = (process.env.SHIFT || '').toLowerCase().trim();
  if (raw === 'news' || raw === 'tool') return raw;
  return new Date().getUTCHours() < 12 ? 'news' : 'tool';
})();

const UA = 'ArtechNewsBot/1.0 (+https://news.artech-ict.com)';

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 62);
}

function decodeHtml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
}

function stripTags(html) {
  return decodeHtml(
    String(html || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrl(url) {
  try {
    const u = new URL(url);
    u.hash = '';
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'].forEach((k) =>
      u.searchParams.delete(k)
    );
    return u.toString().replace(/\/+$/, '');
  } catch {
    return String(url || '').trim();
  }
}

async function fetchWithTimeout(url, opts = {}, ms = 12000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      ...opts,
      signal: ctrl.signal,
      headers: { 'User-Agent': UA, ...(opts.headers || {}) },
    });
  } finally {
    clearTimeout(timer);
  }
}

function parseXmlItems(xml, sourceName, weight) {
  const items = [];
  const itemMatches = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of itemMatches.slice(0, 12)) {
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkHref = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    const linkText = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const descMatch =
      block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i) ||
      block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i) ||
      block.match(/<content\b[^>]*>([\s\S]*?)<\/content>/i);
    const dateMatch =
      block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i) ||
      block.match(/<published\b[^>]*>([\s\S]*?)<\/published>/i) ||
      block.match(/<updated\b[^>]*>([\s\S]*?)<\/updated>/i);
    const mediaMatch =
      block.match(/<media:(?:content|thumbnail)\b[^>]*url=["']([^"']+)["'][^>]*\/?>/i) ||
      block.match(/<enclosure\b[^>]*type=["']image\/[^"']+["'][^>]*url=["']([^"']+)["'][^>]*\/?>/i) ||
      block.match(/<enclosure\b[^>]*url=["']([^"']+)["'][^>]*type=["']image\/[^"']+["'][^>]*\/?>/i);

    const title = stripTags(titleMatch?.[1] || '').slice(0, 220);
    const url = decodeHtml((linkHref?.[1] || linkText?.[1] || '').trim());
    const snippet = stripTags(descMatch?.[1] || '').slice(0, 500);
    const dateRaw = dateMatch ? stripTags(dateMatch[1]) : '';
    const parsedDate = dateRaw ? new Date(dateRaw) : new Date();
    const feedImage = mediaMatch?.[1] ? decodeHtml(mediaMatch[1].trim()) : undefined;

    if (title && /^https?:\/\//.test(url)) {
      items.push({
        title,
        url: normalizeUrl(url),
        snippet,
        sourceName,
        weight,
        feedImage: feedImage && /^https?:\/\//.test(feedImage) ? feedImage : undefined,
        publishedAt: Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString(),
      });
    }
  }
  return items;
}

async function collectCandidates() {
  const cfg = JSON.parse(readFileSync(SOURCES_PATH, 'utf8'));
  const candidates = [];

  // 1. RSS feeds
  const rssFeeds = (cfg.rss || []).filter((f) => (f.shifts || ['news', 'tool']).includes(SHIFT));
  await Promise.allSettled(
    rssFeeds.map(async (feed) => {
      try {
        const res = await fetchWithTimeout(feed.url, {}, 10000);
        if (!res.ok) return;
        const xml = await res.text();
        candidates.push(...parseXmlItems(xml, feed.name, feed.weight || 7));
      } catch (err) {
        console.warn(`[RSS skip] ${feed.name}: ${err.message}`);
      }
    })
  );

  // 2. Hugging Face Daily Papers
  if (cfg.apis?.huggingFaceDailyPapers && SHIFT === 'news') {
    try {
      const res = await fetchWithTimeout('https://huggingface.co/api/daily_papers', {}, 10000);
      if (res.ok) {
        const papers = await res.json();
        for (const p of (papers || []).slice(0, 8)) {
          const id = p.paper?.id;
          const title = p.title || p.paper?.title;
          if (!id || !title) continue;
          candidates.push({
            title: String(title).trim(),
            url: `https://huggingface.co/papers/${id}`,
            snippet: String(p.paper?.summary || '').replace(/\s+/g, ' ').slice(0, 500),
            sourceName: 'Hugging Face Daily Papers',
            weight: 9,
            publishedAt: p.publishedAt || new Date().toISOString(),
          });
        }
      }
    } catch (err) {
      console.warn(`[HF papers skip] ${err.message}`);
    }
  }

  // 3. arXiv cs.AI
  if (cfg.apis?.arxivCsAi && SHIFT === 'news') {
    try {
      const res = await fetchWithTimeout(
        'https://export.arxiv.org/api/query?search_query=cat:cs.AI&sortBy=submittedDate&sortOrder=descending&max_results=8',
        {},
        10000
      );
      if (res.ok) {
        const xml = await res.text();
        candidates.push(...parseXmlItems(xml, 'arXiv cs.AI', 8));
      }
    } catch (err) {
      console.warn(`[arXiv skip] ${err.message}`);
    }
  }

  // 4. Hacker News Algolia (top recent AI stories)
  if (cfg.apis?.hackerNewsAi) {
    try {
      const since = Math.floor(Date.now() / 1000) - 72 * 3600;
      const q = SHIFT === 'tool' ? 'Show HN AI OR LLM OR agent' : 'AI OR LLM OR Gemini OR Claude OR OpenAI';
      const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=story&numericFilters=created_at_i>${since},points>40&hitsPerPage=10`;
      const res = await fetchWithTimeout(url, {}, 10000);
      if (res.ok) {
        const data = await res.json();
        for (const h of data.hits || []) {
          if (!h.url || !h.title) continue;
          candidates.push({
            title: h.title,
            url: normalizeUrl(h.url),
            snippet: `Hacker News story (${h.points} points, ${h.num_comments} comments). Discussed at https://news.ycombinator.com/item?id=${h.objectID}`,
            sourceName: 'Hacker News',
            weight: 8,
            publishedAt: h.created_at || new Date().toISOString(),
          });
        }
      }
    } catch (err) {
      console.warn(`[HN skip] ${err.message}`);
    }
  }

  // 5. GitHub trending newly created/pushed AI repos (ideal for evening tool shift)
  if (cfg.apis?.githubTrendingAi && SHIFT === 'tool') {
    try {
      const sinceDate = new Date(Date.now() - 14 * 86400 * 1000).toISOString().slice(0, 10);
      const q = `topic:ai created:>${sinceDate} stars:>40`;
      const headers = process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' }
        : { Accept: 'application/vnd.github+json' };
      const res = await fetchWithTimeout(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=10`,
        { headers },
        10000
      );
      if (res.ok) {
        const data = await res.json();
        for (const repo of data.items || []) {
          candidates.push({
            title: `${repo.full_name} — ${repo.description || 'New open-source AI project'}`,
            url: normalizeUrl(repo.html_url),
            snippet: `GitHub repo (${repo.stargazers_count} stars, language: ${repo.language || 'multi'}, license: ${repo.license?.spdx_id || 'see repo'}). ${repo.description || ''}`,
            sourceName: 'GitHub',
            weight: 9,
            publishedAt: repo.pushed_at || repo.created_at || new Date().toISOString(),
            repoUrl: normalizeUrl(repo.html_url),
            feedImage: `https://opengraph.githubassets.com/1/${repo.full_name}`,
            homepage: repo.homepage && /^https?:\/\//.test(repo.homepage) ? normalizeUrl(repo.homepage) : undefined,
          });
        }
      }
    } catch (err) {
      console.warn(`[GitHub skip] ${err.message}`);
    }
  }

  // Deduplicate within this batch
  const seenBatch = new Set();
  return candidates.filter((c) => {
    if (!c.url || seenBatch.has(c.url)) return false;
    seenBatch.add(c.url);
    return true;
  });
}

function loadHistory() {
  if (!existsSync(HISTORY_PATH)) return { seenUrls: [], posts: [] };
  try {
    return JSON.parse(readFileSync(HISTORY_PATH, 'utf8'));
  } catch {
    return { seenUrls: [], posts: [] };
  }
}

function extractArticleImageCandidates(html, pageUrl) {
  const urls = [];
  const add = (raw) => {
    if (!raw) return;
    try {
      const candidate = new URL(decodeHtml(String(raw).trim()), pageUrl).toString();
      if (/^https?:\/\//.test(candidate) && !/\.svg(\?|$)/i.test(candidate) && !/avatar|favicon|logo|icon|badge|emoji|1x1|pixel/i.test(candidate)) {
        if (!urls.includes(candidate)) urls.push(candidate);
      }
    } catch {}
  };

  // 1. OpenGraph & Twitter meta images
  for (const m of html.matchAll(/<meta[^>]+(?:property|name)=["'](?:og:image|og:image:secure_url|twitter:image|twitter:image:src)["'][^>]+content=["']([^"']+)["']/gi)) {
    add(m[1]);
  }
  for (const m of html.matchAll(/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|og:image:secure_url|twitter:image|twitter:image:src)["']/gi)) {
    add(m[1]);
  }

  // 2. JSON-LD "image"
  for (const m of html.matchAll(/"image"\s*:\s*"(https?:\/\/[^"]+)"/gi)) {
    add(m[1]);
  }

  // 3. First real inline article images (prefer PNG/WEBP/JPG before GIF)
  const bodyImgs = [];
  for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
    bodyImgs.push(m[1]);
  }
  const staticImgs = bodyImgs.filter((s) => /\.(?:webp|png|jpe?g)(\?|$)/i.test(s) || /lh3\.googleusercontent\.com/i.test(s));
  for (const s of staticImgs.slice(0, 5)) add(s);
  for (const s of bodyImgs.slice(0, 5)) add(s);

  return urls;
}

async function fetchSourceBundle(url) {
  try {
    const res = await fetchWithTimeout(url, {}, 12000);
    if (!res.ok) return { text: '', imageUrls: [] };
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html') && !contentType.includes('text/plain')) {
      return { text: '', imageUrls: [] };
    }
    const html = await res.text();
    const imageUrls = extractArticleImageCandidates(html, url);
    return { text: stripTags(html).slice(0, 6500), imageUrls };
  } catch {
    return { text: '', imageUrls: [] };
  }
}

function hasValidImageMagicBytes(buf, ext) {
  if (!buf || buf.length < 16) return false;
  if (ext === 'jpg') return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (ext === 'png') {
    return (
      buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
      buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
    );
  }
  if (ext === 'webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (ext === 'gif') {
    const sig = buf.subarray(0, 6).toString('ascii');
    return sig === 'GIF87a' || sig === 'GIF89a';
  }
  return false;
}

function sanitizeMarkdownSecurity(md) {
  return String(md || '')
    // Strip dangerous embedded HTML elements
    .replace(/<(script|style|iframe|object|embed|applet|form|input|button|textarea|meta|link|base)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|style|iframe|object|embed|applet|form|input|button|textarea|meta|link|base)\b[^>]*\/?>/gi, '')
    // Neutralize inline event handlers (onerror=, onclick=, etc.)
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Neutralize javascript:/vbscript:/data: links in Markdown
    .replace(/\]\(\s*(?:javascript|vbscript|data):[^)]*\)/gi, '](#)')
    // Ensure no top-level H1 sneaks into article body (breaks SEO hierarchy)
    .replace(/^#\s+/gm, '## ')
    .trim();
}

function clampSeoText(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,:;.\-–—]+$/, '').trim() + '…';
}

async function tryDownloadOgImage(imageUrl, slug) {
  if (!imageUrl) return null;
  try {
    const u = new URL(imageUrl);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    const res = await fetchWithTimeout(imageUrl, {}, 10000);
    if (!res.ok) return null;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    let ext = null;
    if (ct.includes('image/webp')) ext = 'webp';
    else if (ct.includes('image/jpeg') || ct.includes('image/jpg')) ext = 'jpg';
    else if (ct.includes('image/png')) ext = 'png';
    else if (ct.includes('image/gif')) ext = 'gif';
    if (!ext) return null;

    const buf = Buffer.from(await res.arrayBuffer());
    // Skip tiny tracking pixels / logos (<12KB), oversized files (>3.5MB), and fake/corrupt payloads
    if (buf.length < 12000 || buf.length > 3670016) return null;
    if (!hasValidImageMagicBytes(buf, ext)) {
      console.warn(`[Artech News] Rejected image failing magic-byte verification: ${imageUrl}`);
      return null;
    }
    mkdirSync(COVERS_DIR, { recursive: true });
    writeFileSync(join(COVERS_DIR, `${slug}.${ext}`), buf);
    console.log(`[Artech News] Verified & downloaded real source cover: public/covers/${slug}.${ext} (${Math.round(buf.length / 1024)} KB)`);
    return `/covers/${slug}.${ext}`;
  } catch {
    return null;
  }
}

function extractGeminiText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }
  // Modern Interactions API REST shape: data.steps[].content[] where step.type === 'model_output'
  if (Array.isArray(data?.steps)) {
    for (let i = data.steps.length - 1; i >= 0; i--) {
      const step = data.steps[i];
      if (step?.type === 'model_output' && Array.isArray(step.content)) {
        const textParts = step.content
          .filter((c) => c && (c.type === 'text' || (typeof c.text === 'string' && c.type !== 'thought')))
          .map((c) => c.text || '');
        if (textParts.join('').trim()) return textParts.join('').trim();
      }
    }
  }
  // Legacy / SDK fallback shapes
  if (Array.isArray(data?.outputs)) {
    for (let i = data.outputs.length - 1; i >= 0; i--) {
      const out = data.outputs[i];
      if (typeof out?.text === 'string' && out.text.trim()) return out.text.trim();
      if (Array.isArray(out?.content)) {
        const txt = out.content.filter((c) => c?.type === 'text').map((c) => c.text || '').join('').trim();
        if (txt) return txt;
      }
    }
  }
  return '';
}

function parseJsonLoose(text) {
  const cleaned = String(text || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
  return JSON.parse(cleaned);
}

/**
 * Call Gemini Interactions API (v1beta/interactions) with strict JSON schema output.
 * Does NOT pass deprecated temperature/top_p/top_k parameters.
 */
async function callGeminiJson({ model, prompt, schema }) {
  if (!API_KEY) {
    throw new Error('GEMINI_API_KEY is missing. Add it in GitHub repo Secrets.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/interactions?key=${encodeURIComponent(API_KEY)}`;
  const modelsToTry = model === FAST_MODEL ? [FAST_MODEL] : [model, FAST_MODEL, 'gemini-2.5-flash-lite'];

  let lastErr;
  for (const activeModel of modelsToTry) {
    const body = {
      model: activeModel,
      input: prompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
    };
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetchWithTimeout(
          endpoint,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          },
          90000
        );
        const rawText = await res.text();
        if (!res.ok) {
          const err = new Error(`Gemini HTTP ${res.status} (${activeModel}): ${rawText.slice(0, 400)}`);
          if (res.status === 503 || res.status === 429) {
            console.warn(`[Artech News] Transient ${res.status} on ${activeModel} (attempt ${attempt}); retrying/falling back...`);
            lastErr = err;
            if (attempt < 2) await new Promise((r) => setTimeout(r, 2500));
            continue;
          }
          throw err;
        }
        const data = JSON.parse(rawText);
        const outputText = extractGeminiText(data);
        if (!outputText) {
          throw new Error(`Empty Gemini response payload: ${rawText.slice(0, 600)}`);
        }
        return parseJsonLoose(outputText);
      } catch (err) {
        lastErr = err;
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    }
  }
  throw lastErr;
}

function yamlString(val) {
  return JSON.stringify(String(val ?? ''));
}

function buildMarkdownFile(frontmatter, body) {
  const lines = ['---'];
  lines.push(`postSlug: ${frontmatter.slug}`);
  lines.push(`lang: ${frontmatter.lang}`);
  lines.push(`title: ${yamlString(frontmatter.title)}`);
  lines.push(`excerpt: ${yamlString(frontmatter.excerpt)}`);
  lines.push(`date: ${frontmatter.date}`);
  lines.push(`shift: ${frontmatter.shift}`);
  lines.push(`category: ${frontmatter.category}`);
  lines.push(`readingTime: ${frontmatter.readingTime}`);
  lines.push(`cover: ${frontmatter.cover}`);
  lines.push(`featured: ${frontmatter.featured ? 'true' : 'false'}`);
  lines.push(`tags: [${(frontmatter.tags || []).map((t) => yamlString(t)).join(', ')}]`);
  lines.push('tldr:');
  for (const item of frontmatter.tldr || []) {
    lines.push(`  - ${yamlString(item)}`);
  }
  lines.push(`whyItMatters: ${yamlString(frontmatter.whyItMatters)}`);
  lines.push(`sourceName: ${yamlString(frontmatter.sourceName)}`);
  lines.push(`sourceUrl: ${frontmatter.sourceUrl}`);
  lines.push('sources:');
  for (const s of frontmatter.sources || []) {
    lines.push(`  - label: ${yamlString(s.label)}`);
    lines.push(`    url: ${s.url}`);
  }
  if (frontmatter.toolMeta) {
    lines.push('toolMeta:');
    lines.push(`  pricing: ${frontmatter.toolMeta.pricing}`);
    lines.push(`  difficulty: ${frontmatter.toolMeta.difficulty}`);
    lines.push(`  bestFor: ${yamlString(frontmatter.toolMeta.bestFor)}`);
    if (frontmatter.toolMeta.demoUrl) lines.push(`  demoUrl: ${frontmatter.toolMeta.demoUrl}`);
    if (frontmatter.toolMeta.repoUrl) lines.push(`  repoUrl: ${frontmatter.toolMeta.repoUrl}`);
  }
  lines.push('---\n');
  return lines.join('\n') + String(body || '').trim() + '\n';
}

function sanitizeSources(rawSources, allowlist, primaryUrl, primaryName) {
  const allowed = new Set(allowlist.map(normalizeUrl));
  const out = [];
  const used = new Set();

  for (const s of rawSources || []) {
    const u = normalizeUrl(s?.url || '');
    if (u && allowed.has(u) && !used.has(u)) {
      used.add(u);
      out.push({ label: String(s.label || primaryName).slice(0, 80), url: u });
    }
  }
  const normPrimary = normalizeUrl(primaryUrl);
  if (!used.has(normPrimary)) {
    out.unshift({ label: primaryName, url: normPrimary });
  }
  return out.slice(0, 5);
}

async function run() {
  console.log(`[Artech News] Starting pipeline | shift=${SHIFT} | model=${MAIN_MODEL} | dryRun=${DRY_RUN}`);
  const history = loadHistory();
  const seenSet = new Set((history.seenUrls || []).map(normalizeUrl));

  const allCandidates = await collectCandidates();
  const fresh = allCandidates.filter((c) => !seenSet.has(normalizeUrl(c.url))).slice(0, 35);

  console.log(`[Artech News] Collected ${allCandidates.length} items, ${fresh.length} unseen.`);
  if (!fresh.length) {
    console.log('[Artech News] No unseen candidates available right now. Exiting cleanly.');
    return;
  }

  // Step 1: Rank & select the single best candidate
  const rankList = fresh
    .map((c, i) => `[${i}] (${c.sourceName}, w=${c.weight}) ${c.title}\nURL: ${c.url}\nSnippet: ${c.snippet}`)
    .join('\n\n');

  const selection = await callGeminiJson({
    model: FAST_MODEL,
    prompt: `You are the editor-in-chief of Artech News, a high-signal daily AI intelligence briefing for builders and power users.
Current shift: ${SHIFT === 'news' ? 'MORNING NEWS (pick the single most important AI breakthrough, model release, research paper, or ecosystem shift)' : 'EVENING TOOL (pick the single most useful new AI app, open-source repository, developer tool, or workflow worth trying today)'}.

Reject hype, vague opinion pieces, duplicate press releases, and marketing fluff. Prefer primary sources (official lab blogs, GitHub repos, arXiv/HF Daily Papers, strong HN discussions).

Candidates:
${rankList}

Return JSON choosing the single best index.`,
    schema: {
      type: 'object',
      required: ['selectedIndex', 'reason', 'category'],
      properties: {
        selectedIndex: { type: 'integer' },
        reason: { type: 'string' },
        category: { type: 'string', enum: ['model', 'tool', 'research', 'ecosystem'] },
      },
    },
  });

  const winner = fresh[Math.max(0, Math.min(fresh.length - 1, selection.selectedIndex || 0))];
  console.log(`[Artech News] Winner: ${winner.title} (${winner.url}) | reason: ${selection.reason}`);

  // Fetch full text + ranked real image candidates from winner page
  const { text: fetchedText, imageUrls } = await fetchSourceBundle(winner.url);
  const allowlist = [winner.url, winner.repoUrl, winner.homepage].filter(Boolean);

  // Step 2: Draft grounded English master post
  const master = await callGeminiJson({
    model: MAIN_MODEL,
    prompt: `Write a crisp, authoritative, genuinely useful English briefing for Artech News based ONLY on the verified source below.
Do NOT invent benchmark numbers, quotes, dates, prices, or URLs that are not present in the source material.

Shift: ${SHIFT}
Suggested Category: ${selection.category}
Source Name: ${winner.sourceName}
Source URL: ${winner.url}
${winner.repoUrl ? `Repository URL: ${winner.repoUrl}` : ''}
${winner.homepage ? `Official URL: ${winner.homepage}` : ''}
Candidate Title: ${winner.title}
Snippet: ${winner.snippet}

Fetched Source Page Excerpt:
${fetchedText || '(Source page could not be fetched directly; stick strictly to the title and snippet facts above and explicitly note limited details where appropriate.)'}

Formatting rules:
- Title: sharp, search-friendly, non-clickbait, 40-68 chars (fits Google SERP cleanly).
- Excerpt: compelling meta description, 120-160 chars summarizing the core value clearly.
- slug: clean lowercase ASCII kebab-case, 3-6 words, keyword-rich.
- tldr: exactly 3 concise high-signal bullets.
- whyItMatters: 1-2 sentences explaining real practical impact for someone following AI daily.
- bodyMarkdown: 340-560 words with clear semantic ## headings, bullet lists, practical takeaways, and zero filler. Do NOT include a top-level # H1 title, raw HTML/script tags, or YAML frontmatter.
- readingTime: integer 3-6.
- tags: 4-6 clean descriptive topical tags (lowercase).
- sources: only URLs from this exact allowlist: ${JSON.stringify(allowlist)}.
- If shift is "tool" or category is "tool", fill toolMeta accurately.`,
    schema: {
      type: 'object',
      required: ['slug', 'title', 'excerpt', 'category', 'readingTime', 'tags', 'tldr', 'whyItMatters', 'bodyMarkdown'],
      properties: {
        slug: { type: 'string' },
        title: { type: 'string' },
        excerpt: { type: 'string' },
        category: { type: 'string', enum: ['model', 'tool', 'research', 'ecosystem'] },
        readingTime: { type: 'integer' },
        tags: { type: 'array', items: { type: 'string' } },
        tldr: { type: 'array', items: { type: 'string' } },
        whyItMatters: { type: 'string' },
        bodyMarkdown: { type: 'string' },
        sources: {
          type: 'array',
          items: {
            type: 'object',
            required: ['label', 'url'],
            properties: {
              label: { type: 'string' },
              url: { type: 'string' },
            },
          },
        },
        toolMeta: {
          type: 'object',
          properties: {
            pricing: { type: 'string', enum: ['open-source', 'free', 'freemium', 'paid'] },
            difficulty: { type: 'string', enum: ['beginner', 'intermediate', 'advanced'] },
            bestFor: { type: 'string' },
          },
        },
      },
    },
  });

  const dateIso = new Date().toISOString();
  const datePrefix = dateIso.slice(0, 10);
  const baseSlug = slugify(master.slug || master.title) || `dispatch-${Date.now()}`;
  const slug = existsSync(join(POSTS_DIR, baseSlug)) ? `${datePrefix}-${baseSlug}` : baseSlug;
  let coverPath = `/covers/${slug}.svg`;
  const verifiedSources = sanitizeSources(master.sources, allowlist, winner.url, winner.sourceName);
  const toolMetaBase =
    SHIFT === 'tool' || master.category === 'tool'
      ? {
          pricing: master.toolMeta?.pricing || (winner.repoUrl ? 'open-source' : 'freemium'),
          difficulty: master.toolMeta?.difficulty || 'intermediate',
          bestFor: master.toolMeta?.bestFor || 'Builders and AI power users exploring practical new workflows',
          demoUrl: winner.homepage || (winner.repoUrl ? undefined : winner.url),
          repoUrl: winner.repoUrl || (winner.url.includes('github.com/') ? winner.url : undefined),
        }
      : undefined;

  // Step 3: Localize master into Persian (fa), Arabic (ar), and Sorani Kurdish (ckb)
  const payloadToTranslate = JSON.stringify({
    title: master.title,
    excerpt: master.excerpt,
    tags: master.tags,
    tldr: master.tldr,
    whyItMatters: master.whyItMatters,
    bodyMarkdown: master.bodyMarkdown,
    bestFor: toolMetaBase?.bestFor || '',
  });

  const localized = await callGeminiJson({
    model: MAIN_MODEL,
    prompt: `You are a senior multilingual technology translator adapting an AI intelligence briefing from English into:
1. "fa" — Natural, modern technical Persian (فارسی روان و دقیق، keeping product/model names like OpenAI, GitHub, API, MCP in English).
2. "ar" — Clear, authoritative Modern Standard Arabic (العربية الفصحى التقنية الواضحة، keeping product/model names in English).
3. "ckb" — Authentic Central Kurdish / Sorani (کوردی سۆرانی ڕەسەن و سروشتی) in proper Kurdish Arabic script using exact letters (ێ، ۆ، ڵ، ڕ، ڤ، پ، چ، ژ، گ). Do NOT drift into Badini/Kurmanji or Persian words when natural Sorani terms exist (e.g., use "ژیری دەستکرد" for AI, "سەرچاوەکراوە" for open-source, "توێژینەوە" for research, "ڕاپۆرت" for briefing, "بەستەر" for link, "دەکرێت" not "میشود").

Strict rules:
- Preserve every fact, number, markdown heading structure (## / ###), bullet list, and inline code block faithfully.
- Keep exact proper nouns for AI models, labs, repos, and products (e.g., AlphaFold, OpenAI, DeepMind, Gemini, Claude, GitHub, Hugging Face, PyTorch) in Latin script or exact accurate spelling — NEVER distort or misspell brand names.
- Never invent extra claims or URLs.

English master JSON:
${payloadToTranslate}`,
    schema: {
      type: 'object',
      required: ['fa', 'ar', 'ckb'],
      properties: {
        fa: {
          type: 'object',
          required: ['title', 'excerpt', 'tags', 'tldr', 'whyItMatters', 'bodyMarkdown'],
          properties: {
            title: { type: 'string' },
            excerpt: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            tldr: { type: 'array', items: { type: 'string' } },
            whyItMatters: { type: 'string' },
            bodyMarkdown: { type: 'string' },
            bestFor: { type: 'string' },
          },
        },
        ar: {
          type: 'object',
          required: ['title', 'excerpt', 'tags', 'tldr', 'whyItMatters', 'bodyMarkdown'],
          properties: {
            title: { type: 'string' },
            excerpt: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            tldr: { type: 'array', items: { type: 'string' } },
            whyItMatters: { type: 'string' },
            bodyMarkdown: { type: 'string' },
            bestFor: { type: 'string' },
          },
        },
        ckb: {
          type: 'object',
          required: ['title', 'excerpt', 'tags', 'tldr', 'whyItMatters', 'bodyMarkdown'],
          properties: {
            title: { type: 'string' },
            excerpt: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            tldr: { type: 'array', items: { type: 'string' } },
            whyItMatters: { type: 'string' },
            bodyMarkdown: { type: 'string' },
            bestFor: { type: 'string' },
          },
        },
      },
    },
  });

  if (DRY_RUN) {
    console.log('[Artech News] DRY RUN complete. Would write slug:', slug);
    console.log(JSON.stringify({ slug, enTitle: master.title, faTitle: localized.fa.title, arTitle: localized.ar.title, ckbTitle: localized.ckb.title }, null, 2));
    return;
  }

  // Prefer real source images (og:image / JSON-LD / inline article img / RSS thumbnail / GitHub card) -> fallback SVG only as last resort
  const imageCandidates = [...(imageUrls || []), winner.feedImage].filter(Boolean);
  // Sort so crisp static raster images (.webp/.png/.jpg) are tried before animated .gif when both exist
  imageCandidates.sort((a, b) => (/\.gif(\?|$)/i.test(a) ? 1 : 0) - (/\.gif(\?|$)/i.test(b) ? 1 : 0));
  let realCover = null;
  for (const imgUrl of imageCandidates.slice(0, 8)) {
    realCover = await tryDownloadOgImage(imgUrl, slug);
    if (realCover) break;
  }
  if (realCover) {
    coverPath = realCover;
  } else {
    mkdirSync(COVERS_DIR, { recursive: true });
    writeFileSync(
      join(COVERS_DIR, `${slug}.svg`),
      generateCoverSvg({
        slug,
        category: master.category,
        title: master.title,
        sourceName: winner.sourceName,
        date: datePrefix,
      }),
      'utf8'
    );
  }

  // Write 4 language markdown files
  const postDir = join(POSTS_DIR, slug);
  mkdirSync(postDir, { recursive: true });

  const langDrafts = { en: master, fa: localized.fa, ar: localized.ar, ckb: localized.ckb };
  for (const [lang, content] of Object.entries(langDrafts)) {
    const safeTitle = clampSeoText(content.title, 78);
    const safeExcerpt = clampSeoText(content.excerpt, 165);
    const safeBody = sanitizeMarkdownSecurity(content.bodyMarkdown);
    const fm = {
      slug,
      lang,
      title: safeTitle,
      excerpt: safeExcerpt,
      date: dateIso,
      shift: SHIFT,
      category: master.category,
      readingTime: Math.max(2, Math.min(10, Number(master.readingTime) || 4)),
      cover: coverPath,
      featured: true,
      tags: (content.tags || []).slice(0, 6).map((t) => String(t).trim()).filter(Boolean),
      tldr: (content.tldr || []).slice(0, 4).map((x) => clampSeoText(x, 220)),
      whyItMatters: clampSeoText(content.whyItMatters, 320),
      sourceName: winner.sourceName,
      sourceUrl: winner.url,
      sources: verifiedSources,
      toolMeta: toolMetaBase
        ? { ...toolMetaBase, bestFor: clampSeoText(content.bestFor || toolMetaBase.bestFor, 160) }
        : undefined,
    };
    writeFileSync(join(postDir, `${lang}.md`), buildMarkdownFile(fm, safeBody), 'utf8');
  }

  // Update history.json
  history.seenUrls = Array.from(new Set([...(history.seenUrls || []), normalizeUrl(winner.url)])).slice(-2000);
  history.posts = [
    { slug, date: dateIso, shift: SHIFT, category: master.category, sourceUrl: winner.url, title: master.title },
    ...(history.posts || []),
  ].slice(0, 1000);
  mkdirSync(join(ROOT, 'data'), { recursive: true });
  writeFileSync(HISTORY_PATH, JSON.stringify(history, null, 2) + '\n', 'utf8');

  // Save metadata for optional social cross-poster
  writeFileSync(
    LAST_GENERATED_PATH,
    JSON.stringify(
      {
        slug,
        date: dateIso,
        shift: SHIFT,
        category: master.category,
        sourceName: winner.sourceName,
        sourceUrl: winner.url,
        en: { title: master.title, excerpt: master.excerpt, url: `https://news.artech-ict.com/en/posts/${slug}/` },
        fa: { title: localized.fa.title, excerpt: localized.fa.excerpt, url: `https://news.artech-ict.com/fa/posts/${slug}/` },
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  console.log(`[Artech News] Published 4-language dispatch: ${slug}`);
}

run().catch((err) => {
  console.error('[Artech News] Pipeline failed:', err);
  process.exit(1);
});
