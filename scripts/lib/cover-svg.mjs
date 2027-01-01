/**
 * Shared bespoke SVG cover generator for Artech News.
 * Produces lightweight (~3 KB), crisp, branded editorial graphics
 * with zero external dependencies or broken hotlinks.
 */

const PALETTES = {
  model: {
    bg1: '#07151a',
    bg2: '#0f2830',
    accent: '#2dd4bf',
    accent2: '#38bdf8',
    label: 'MODEL SIGNAL',
  },
  tool: {
    bg1: '#181207',
    bg2: '#2d1f0a',
    accent: '#fbbf24',
    accent2: '#fb923c',
    label: 'TOOL SPOTLIGHT',
  },
  research: {
    bg1: '#081224',
    bg2: '#112240',
    accent: '#60a5fa',
    accent2: '#2dd4bf',
    label: 'RESEARCH PAPER',
  },
  ecosystem: {
    bg1: '#1a0b14',
    bg2: '#2c1322',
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

function wrapLines(text, maxChars = 34, maxLines = 3) {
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

export function generateCoverSvg({ slug, category = 'model', title = 'Artech News', sourceName = 'Primary Source', date = '' }) {
  const pal = PALETTES[category] || PALETTES.model;
  const seed = hashCode(slug);
  const lines = wrapLines(title, 30, 3);

  // Deterministic geometric node motif
  const nodes = [];
  for (let i = 0; i < 8; i++) {
    const x = 680 + ((seed >> (i * 2)) % 460);
    const y = 70 + (((seed * (i + 3)) >> 4) % 490);
    const r = 4 + ((seed + i * 7) % 10);
    nodes.push({ x, y, r });
  }

  let edgesSvg = '';
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i];
    const b = nodes[(i + 1) % nodes.length];
    edgesSvg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${pal.accent}" stroke-opacity="0.22" stroke-width="1.5"/>`;
    if (i % 2 === 0) {
      const c = nodes[(i + 3) % nodes.length];
      edgesSvg += `<line x1="${a.x}" y1="${a.y}" x2="${c.x}" y2="${c.y}" stroke="${pal.accent2}" stroke-opacity="0.14" stroke-width="1"/>`;
    }
  }

  const nodesSvg = nodes
    .map(
      (n, idx) =>
        `<circle cx="${n.x}" cy="${n.y}" r="${n.r + 6}" fill="${idx % 2 ? pal.accent2 : pal.accent}" fill-opacity="0.12"/>
         <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${idx % 2 ? pal.accent2 : pal.accent}" fill-opacity="0.72"/>`
    )
    .join('');

  const ringCx = 940 + (seed % 90) - 45;
  const ringCy = 315 + (seed % 70) - 35;

  const titleTspans = lines
    .map((ln, idx) => `<tspan x="72" dy="${idx === 0 ? 0 : 62}">${escapeXml(ln)}</tspan>`)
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
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${ringCx} ${ringCy}) rotate(90) scale(360 420)">
      <stop stop-color="${pal.accent}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${pal.accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Concentric signal rings -->
  <circle cx="${ringCx}" cy="${ringCy}" r="110" stroke="${pal.accent}" stroke-opacity="0.24" stroke-width="1.5"/>
  <circle cx="${ringCx}" cy="${ringCy}" r="195" stroke="${pal.accent2}" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="6 10"/>
  <circle cx="${ringCx}" cy="${ringCy}" r="285" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>

  ${edgesSvg}
  ${nodesSvg}

  <!-- Frame -->
  <rect x="28" y="28" width="1144" height="574" rx="20" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5"/>

  <!-- Brand Header -->
  <g transform="translate(72, 74)">
    <rect width="38" height="38" rx="10" fill="#0B0E14" stroke="${pal.accent}" stroke-opacity="0.65" stroke-width="1.5"/>
    <path d="M10 28L19 9.5L28 28" stroke="#EEF2F6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M13.5 22H24.5" stroke="${pal.accent}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="29" cy="11" r="2.6" fill="${pal.accent2}"/>
    <text x="52" y="16" fill="#EEF2F6" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="2.2">ARTECH NEWS</text>
    <text x="52" y="34" fill="#94A3B8" font-family="JetBrains Mono, Consolas, monospace" font-size="12" letter-spacing="1.4">${signalId} · ${safeDate}</text>
  </g>

  <!-- Category Pill -->
  <g transform="translate(72, 166)">
    <rect width="212" height="34" rx="17" fill="${pal.accent}" fill-opacity="0.16" stroke="${pal.accent}" stroke-opacity="0.55" stroke-width="1.2"/>
    <circle cx="19" cy="17" r="4.5" fill="${pal.accent}"/>
    <text x="34" y="22" fill="${pal.accent}" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700" letter-spacing="1.6">${pal.label}</text>
  </g>

  <!-- Title -->
  <text x="72" y="274" fill="#F8FAFC" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="50" font-weight="800" letter-spacing="-1">
    ${titleTspans}
  </text>

  <!-- Footer -->
  <line x1="72" y1="518" x2="720" y2="518" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>
  <text x="72" y="556" fill="#94A3B8" font-family="JetBrains Mono, Consolas, monospace" font-size="14" letter-spacing="1.4">SOURCE // ${safeSource}</text>
  <text x="1128" y="556" text-anchor="end" fill="#64748B" font-family="JetBrains Mono, Consolas, monospace" font-size="14" letter-spacing="1.2">news.artech-ict.com</text>
</svg>
`;
}
