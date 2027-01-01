/**
 * Optional free social cross-poster for Artech News.
 * Automatically skips any platform whose GitHub Secrets are not configured.
 *
 * Supported free platforms:
 *   1. Telegram Channel — requires TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID
 *   2. Bluesky (ATProto) — requires BLUESKY_HANDLE & BLUESKY_APP_PASSWORD
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const LAST_PATH = join(process.cwd(), 'data', 'last-generated.json');

if (!existsSync(LAST_PATH)) {
  console.log('[social] No data/last-generated.json found. Skipping.');
  process.exit(0);
}

const post = JSON.parse(readFileSync(LAST_PATH, 'utf8'));

async function postToTelegram() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.log('[social:telegram] Secrets not set — skipping.');
    return;
  }

  const label = post.shift === 'tool' ? '🛠 ابزار کاربردی جدید' : '⚡ تحول مهم هوش مصنوعی';
  const text = [
    `${label} | Artech News`,
    '',
    `<b>${escapeHtml(post.fa.title)}</b>`,
    '',
    escapeHtml(post.fa.excerpt),
    '',
    `🔗 <a href="${post.fa.url}">مطالعه فارسی</a> · <a href="${post.en.url}">English</a>`,
    `📎 منبع: ${escapeHtml(post.sourceName)}`,
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: false,
    }),
  });
  if (!res.ok) {
    throw new Error(`Telegram HTTP ${res.status}: ${await res.text()}`);
  }
  console.log('[social:telegram] Posted successfully.');
}

async function postToBluesky() {
  const handle = process.env.BLUESKY_HANDLE;
  const password = process.env.BLUESKY_APP_PASSWORD;
  if (!handle || !password) {
    console.log('[social:bluesky] Secrets not set — skipping.');
    return;
  }

  const sessionRes = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: handle, password }),
  });
  if (!sessionRes.ok) {
    throw new Error(`Bluesky auth HTTP ${sessionRes.status}: ${await sessionRes.text()}`);
  }
  const session = await sessionRes.json();

  const tag = post.shift === 'tool' ? 'AI Tool' : 'AI Signal';
  const bodyText = `${tag}: ${post.en.title}\n\n${post.en.excerpt.slice(0, 140)}`.slice(0, 295);

  const recordRes = await fetch('https://bsky.social/xrpc/com.atproto.repo.createRecord', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.accessJwt}`,
    },
    body: JSON.stringify({
      repo: session.did,
      collection: 'app.bsky.feed.post',
      record: {
        $type: 'app.bsky.feed.post',
        text: bodyText,
        createdAt: new Date().toISOString(),
        embed: {
          $type: 'app.bsky.embed.external',
          external: {
            uri: post.en.url,
            title: post.en.title,
            description: post.en.excerpt,
          },
        },
      },
    }),
  });
  if (!recordRes.ok) {
    throw new Error(`Bluesky post HTTP ${recordRes.status}: ${await recordRes.text()}`);
  }
  console.log('[social:bluesky] Posted successfully.');
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

await Promise.allSettled([
  postToTelegram().catch((e) => console.warn('[social:telegram] Error:', e.message)),
  postToBluesky().catch((e) => console.warn('[social:bluesky] Error:', e.message)),
]);
