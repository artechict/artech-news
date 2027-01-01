/**
 * Multi-layout editorial SVG fallback cover generator for Artech News.
 * Provides 6 genuinely distinct geometric compositions (not one template with swapped colors)
 * used only when a primary source does not expose a usable OpenGraph thumbnail.
 */

const PALETTES = {
  model: {
    bg1: '#07151a',
    bg2: '#0f2b36',
    accent: '#2dd4bf',
    accent2: '#38bdf8',
    label: 'MODEL SIGNAL',
  },
  tool: {
    bg1: '#191206',
    bg2: '#312008',
    accent: '#fbbf24',
    accent2: '#fb923c',
    label: 'TOOL SPOTLIGHT',
  },
  research: {
    bg1: '#081326',
    bg2: '#13274a',
    accent: '#60a5fa',
    accent2: '#a78bfa',
    label: 'RESEARCH PAPER',
  },
  ecosystem: {
    bg1: '#1b0b14',
    bg2: '#311226',
    accent: '#fb7185',
    accent2: '#fbbf24',
    label: 'ECOSYSTEM SHIFT',
  },
};

function hashCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars = 28, maxLines = 3) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  const consumed = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(consumed).join(' ');
  if (remaining && lines.length < maxLines) {
    lines.push(remaining.length > maxChars ? remaining.slice(0, maxChars - 1).trim() + '…' : remaining);
  } else if (!lines.length && current) {
    lines.push(current);
  }
  return lines;
}

function artWaveform(seed, pal) {
  let bars = '';
  for (let i = 0; i < 28; i++) {
    const x = 670 + i * 17;
    const h = 44 + ((seed * (i + 5) * 13) % 240);
    const y = 315 - h / 2;
    const opacity = (0.28 + ((i * 19 + seed) % 60) / 100).toFixed(2);
    const color = i % 3 === 0 ? pal.accent2 : pal.accent;
    bars += `<rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${color}" fill-opacity="${opacity}"/>`;
  }
  return `${bars}
    <path d="M655 315 Q 760 ${175 + (seed % 80)}, 865 315 T 1140 315" stroke="#fff" stroke-opacity="0.35" stroke-width="2" fill="none"/>`;
}

function artTerminal(seed, pal) {
  const widths = [180, 260, 140, 290, 210, 160, 240];
  let rows = '';
  for (let i = 0; i < widths.length; i++) {
    const w = widths[(i + seed) % widths.length];
    const y = 210 + i * 32;
    const c = i % 3 === 0 ? pal.accent : i % 3 === 1 ? '#e2e8f0' : pal.accent2;
    rows += `<rect x="708" y="${y}" width="22" height="10" rx="3" fill="${pal.accent}" fill-opacity="0.45"/>
      <rect x="742" y="${y}" width="${w}" height="10" rx="5" fill="${c}" fill-opacity="${i % 2 ? 0.35 : 0.65}"/>`;
  }
  return `<rect x="676" y="138" width="460" height="340" rx="18" fill="#06090f" fill-opacity="0.88" stroke="${pal.accent}" stroke-opacity="0.4" stroke-width="1.5"/>
    <rect x="676" y="138" width="460" height="44" rx="18" fill="#ffffff" fill-opacity="0.05"/>
    <circle cx="708" cy="160" r="6" fill="#fb7185"/>
    <circle cx="730" cy="160" r="6" fill="#fbbf24"/>
    <circle cx="752" cy="160" r="6" fill="#2dd4bf"/>
    ${rows}`;
}

function artStackedLayers(seed, pal) {
  let layers = '';
  for (let i = 0; i < 4; i++) {
    const dy = i * 48;
    const fillOp = (0.1 + i * 0.08).toFixed(2);
    const strokeC = i % 2 === 0 ? pal.accent : pal.accent2;
    layers += `<polygon points="910,${145 + dy} 1095,${225 + dy} 910,${305 + dy} 725,${225 + dy}" fill="${strokeC}" fill-opacity="${fillOp}" stroke="${strokeC}" stroke-opacity="0.65" stroke-width="1.8"/>`;
  }
  return layers;
}

function artBlueprintGrid(seed, pal) {
  let cells = '';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const x = 708 + c * 68;
      const y = 128 + r * 64;
      const active = ((seed + r * 11 + c * 17) % 5) === 0;
      const semi = ((seed + r * 7 + c * 5) % 4) === 0;
      if (active) {
        cells += `<rect x="${x}" y="${y}" width="52" height="48" rx="10" fill="${pal.accent}" fill-opacity="0.62" stroke="${pal.accent}" stroke-width="1.5"/>`;
      } else if (semi) {
        cells += `<rect x="${x}" y="${y}" width="52" height="48" rx="10" fill="${pal.accent2}" fill-opacity="0.22" stroke="${pal.accent2}" stroke-opacity="0.45" stroke-width="1"/>`;
      } else {
        cells += `<rect x="${x}" y="${y}" width="52" height="48" rx="10" fill="#ffffff" fill-opacity="0.03" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>`;
      }
    }
  }
  return cells;
}

function artDiagonalPrism(seed, pal) {
  const shift = (seed % 40) - 20;
  return `
    <polygon points="${740 + shift},520 960,110 1120,175 900,585" fill="${pal.accent}" fill-opacity="0.16" stroke="${pal.accent}" stroke-opacity="0.55" stroke-width="1.5"/>
    <polygon points="${690 - shift},450 930,150 1070,260 830,560" fill="${pal.accent2}" fill-opacity="0.14" stroke="${pal.accent2}" stroke-opacity="0.45" stroke-width="1.5"/>
    <line x1="690" y1="540" x2="1120" y2="120" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="10 8"/>`;
}

function artOrbitArcs(seed, pal) {
  const cx = 920 + (seed % 50) - 25;
  const cy = 315;
  return `
    <path d="M ${cx - 190} ${cy} A 190 95 -20 1 0 ${cx + 190} ${cy}" stroke="${pal.accent}" stroke-width="2.2" stroke-opacity="0.7" fill="none"/>
    <path d="M ${cx - 190} ${cy} A 190 95 -20 1 1 ${cx + 190} ${cy}" stroke="${pal.accent}" stroke-width="1.2" stroke-opacity="0.25" stroke-dasharray="6 8" fill="none"/>
    <path d="M ${cx - 140} ${cy} A 140 210 25 1 0 ${cx + 140} ${cy}" stroke="${pal.accent2}" stroke-width="2" stroke-opacity="0.55" fill="none"/>
    <circle cx="${cx}" cy="${cy}" r="34" fill="${pal.accent}" fill-opacity="0.25" stroke="${pal.accent}" stroke-width="2"/>
    <circle cx="${cx + 165}" cy="${cy - 42}" r="11" fill="${pal.accent2}"/>
    <circle cx="${cx - 122}" cy="${cy + 98}" r="8" fill="#ffffff" fill-opacity="0.85"/>`;
}

const ART_VARIANTS = [artWaveform, artTerminal, artStackedLayers, artBlueprintGrid, artDiagonalPrism, artOrbitArcs];

export function generateCoverSvg({ slug, category = 'model', title = 'Artech News', sourceName = 'Primary Source', date = '' }) {
  const pal = PALETTES[category] || PALETTES.model;
  const seed = hashCode(slug);
  const artFn =
    category === 'tool' && seed % 2 === 0
      ? artTerminal
      : category === 'research' && seed % 2 === 0
        ? artBlueprintGrid
        : ART_VARIANTS[seed % ART_VARIANTS.length];

  const lines = wrapLines(title, 27, 3);
  const titleTspans = lines
    .map((ln, idx) => `<tspan x="72" dy="${idx === 0 ? 0 : 60}">${escapeXml(ln)}</tspan>`)
    .join('');

  const safeDate = escapeXml(String(date).slice(0, 10));
  const safeSource = escapeXml(String(sourceName).toUpperCase().slice(0, 28));
  const signalId = `SIG-${String((seed % 900) + 100)}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${pal.bg1}"/>
      <stop offset="1" stop-color="${pal.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(920 315) rotate(90) scale(360 400)">
      <stop stop-color="${pal.accent}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${pal.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${artFn(seed, pal)}
  <rect x="28" y="28" width="1144" height="574" rx="20" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5"/>
  <g transform="translate(72, 74)">
    <rect width="38" height="38" rx="10" fill="#0B0E14" stroke="${pal.accent}" stroke-opacity="0.65" stroke-width="1.5"/>
    <path d="M10 28L19 9.5L28 28" stroke="#EEF2F6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M13.5 22H24.5" stroke="${pal.accent}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="29" cy="11" r="2.6" fill="${pal.accent2}"/>
    <text x="52" y="16" fill="#EEF2F6" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="2.2">ARTECH NEWS</text>
    <text x="52" y="34" fill="#94A3B8" font-family="JetBrains Mono, Consolas, monospace" font-size="12" letter-spacing="1.4">${signalId} · ${safeDate}</text>
  </g>
  <g transform="translate(72, 166)">
    <rect width="212" height="34" rx="17" fill="${pal.accent}" fill-opacity="0.16" stroke="${pal.accent}" stroke-opacity="0.55" stroke-width="1.2"/>
    <circle cx="19" cy="17" r="4.5" fill="${pal.accent}"/>
    <text x="34" y="22" fill="${pal.accent}" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700" letter-spacing="1.6">${pal.label}</text>
  </g>
  <text x="72" y="274" fill="#F8FAFC" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" letter-spacing="-1">${titleTspans}</text>
  <line x1="72" y1="518" x2="620" y2="518" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>
  <text x="72" y="556" fill="#94A3B8" font-family="JetBrains Mono, Consolas, monospace" font-size="14" letter-spacing="1.4">SOURCE // ${safeSource}</text>
  <text x="1128" y="556" text-anchor="end" fill="#64748B" font-family="JetBrains Mono, Consolas, monospace" font-size="14" letter-spacing="1.2">news.artech-ict.com</text>
</svg>
`;
}
