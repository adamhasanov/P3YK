const PALETTES: [string, string][] = [
  ['#3a3410', '#0a0a0a'],
  ['#0f2e2a', '#0a0a0a'],
  ['#1a2540', '#0a0a0a'],
  ['#3a1414', '#0a0a0a'],
  ['#2a1f3a', '#0a0a0a'],
  ['#1f3a1f', '#0a0a0a'],
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/** Deterministic, self-contained SVG placeholder (no network dependency). */
export function placeholderImage(seed: string, label?: string): string {
  const idx = hashSeed(seed) % PALETTES.length;
  const [c1, c2] = PALETTES[idx];
  const gradId = `g${idx}`;
  const text = label ?? seed;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <defs>
      <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}" />
        <stop offset="1" stop-color="${c2}" />
      </linearGradient>
    </defs>
    <rect width="600" height="450" fill="url(#${gradId})" />
    <g opacity="0.08" stroke="#FFD400" stroke-width="2">
      <line x1="0" y1="450" x2="600" y2="0" />
      <line x1="0" y1="300" x2="450" y2="0" />
      <line x1="150" y1="450" x2="600" y2="150" />
    </g>
    <text x="300" y="235" font-family="system-ui, sans-serif" font-size="20" font-weight="700"
      fill="#FFD400" fill-opacity="0.55" text-anchor="middle">${text}</text>
  </svg>`;
  // encodeURIComponent leaves ( ) unescaped, which breaks an unquoted CSS url(...) wrapper.
  const encoded = encodeURIComponent(svg).replace(/\(/g, '%28').replace(/\)/g, '%29');
  return `data:image/svg+xml;utf8,${encoded}`;
}
