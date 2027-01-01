# Artech News — AI Signal Lab

Automated, zero-server, **4-language** AI & technology briefing hub live at **[news.artech-ict.com](https://news.artech-ict.com)**.

- **Languages:** English (`en`), Persian (`fa`), Arabic (`ar`), Sorani Kurdish (`ckb`) — auto-detected from browser/OS language with manual switcher persistence.
- **Storage:** 100% GitHub repository (Markdown posts + JSON history + ~3 KB bespoke branded SVG covers). Zero database, zero R2 bucket required.
- **Automation:** GitHub Actions runs **twice daily** (morning `news` shift + evening `tool` shift) using verified primary sources and the Gemini Interactions API.
- **Hosting:** Static Astro build served globally via **Cloudflare Pages** (`artech-news`).
- **Social Promotion (Optional & Free):** Auto cross-posting to **Telegram Channel** and **Bluesky** when secrets are configured.

## Required GitHub Secret

Go to **Repository Settings → Secrets and variables → Actions → New repository secret**:

- `GEMINI_API_KEY` — Your Gemini API key (Google AI Studio).

Optional GitHub Secrets (for automatic social promotion):

- `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` — Free Telegram channel posting.
- `BLUESKY_HANDLE` & `BLUESKY_APP_PASSWORD` — Free Bluesky posting.

Optional Repository Variables:

- `GEMINI_MODEL` (default: `gemini-3.6-flash`)
- `GEMINI_FAST_MODEL` (default: `gemini-3.5-flash-lite`)

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build + search index
npm run preview  # Preview dist/
```

Manual pipeline test:

```bash
GEMINI_API_KEY=your_key SHIFT=tool DRY_RUN=true node scripts/generate-post.mjs
```
