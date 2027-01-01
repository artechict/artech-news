import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateCoverSvg } from './lib/cover-svg.mjs';

const outDir = join(process.cwd(), 'public', 'covers');
mkdirSync(outDir, { recursive: true });

const seeds = [
  {
    slug: 'small-reasoning-models-shift',
    category: 'model',
    title: 'Compact Reasoning Models Reshape AI Workflows',
    sourceName: 'Hugging Face Blog',
    date: '2027-01-01',
  },
  {
    slug: 'mcp-developer-workflows',
    category: 'tool',
    title: 'Daily AI Tooling with Model Context Protocol',
    sourceName: 'GitHub · MCP',
    date: '2027-01-01',
  },
  {
    slug: 'verifiable-citations-in-ai-research',
    category: 'research',
    title: 'Source-Grounded Citations in AI Research',
    sourceName: 'HF Daily Papers',
    date: '2026-12-31',
  },
  {
    slug: 'local-open-weights-stack',
    category: 'ecosystem',
    title: 'Zero-Subscription Open-Weights AI Stack',
    sourceName: 'Hugging Face Hub',
    date: '2026-12-31',
  },
];

for (const s of seeds) {
  const svg = generateCoverSvg(s);
  writeFileSync(join(outDir, `${s.slug}.svg`), svg, 'utf8');
  console.log(`Generated cover: public/covers/${s.slug}.svg`);
}
