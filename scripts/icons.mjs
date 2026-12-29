// Refait les icônes PNG depuis public/icon.svg (à lancer seulement si le logo change).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const svg = readFileSync('public/icon.svg', 'utf8');
for (const s of [180, 192, 512]) { const p = await b.newPage({ viewport: { width: s, height: s } }); await p.setContent(`<style>body{margin:0}svg{display:block}</style>${svg}`); await p.screenshot({ path: `public/icon-${s}.png` }); }
await b.close();
