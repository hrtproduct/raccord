// Mesure sur un téléphone lent simulé : processeur 4× plus lent, réseau 1,6 Mbit/s et 150 ms. Serveur local, compression non comprise.
import { createRequire } from 'node:module'; import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const s = spawn('npx', ['vite', 'preview', '--port', '4174', '--strictPort'], { stdio: 'ignore', detached: true }); await new Promise(r => setTimeout(r, 1500));
const b = await chromium.launch(); const out = [];
for (let i = 0; i < 5; i++) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }); const p = await c.newPage(); const d = await c.newCDPSession(p);
  await d.send('Network.enable'); await d.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 2e5, uploadThroughput: 9e4 }); await d.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.addInitScript(() => { window.m = { lcp: 0, cls: 0, inp: 0 }; new PerformanceObserver(l => { for (const e of l.getEntries()) m.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver(l => { for (const e of l.getEntries()) m.inp = Math.max(m.inp, e.duration); }).observe({ type: 'event', durationThreshold: 16 }); });
  await p.goto('http://localhost:4174/'); await p.waitForTimeout(1200); await p.locator('.cta').click(); await p.locator('.stack .btn').first().click(); await p.locator('.actions .btn').last().click(); await p.waitForTimeout(400);
  out.push(await p.evaluate(() => m)); await c.close();
}
const med = k => out.map(o => o[k]).sort((a, z) => a - z)[2];
console.log(`Médiane de 5 : LCP ${Math.round(med('lcp'))} ms · plus longue interaction ${med('inp')} ms · CLS ${med('cls').toFixed(3)}`);
await b.close(); process.kill(-s.pid);
