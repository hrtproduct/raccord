// Écrit dist-single/index.html : toute l'application dans une seule page, pour un essai rapide.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
let html = readFileSync('dist/index.html', 'utf8');
const file = p => readFileSync(`dist/${p.replace(/^\.\//, '')}`);
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, p) => {
  const css = file(p).toString().replace(/@font-face\{[^}]*\}/g, f => {
    // Seul l'alphabet latin est embarqué : le vietnamien et le latin étendu alourdiraient la page.
    if (!/U\+20-7E/i.test(f)) return '';
    return f.replace(/url\((?:\.\/)?([^)]+\.woff2)\)/, (__, u) => `url(data:font/woff2;base64,${file(`assets/${u}`).toString('base64')})`);
  });
  return `<style>${css}</style>`;
});
let js = '';
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, p) => { js = file(p).toString(); return ''; })
  .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>|<link rel="(?:icon|manifest|apple-touch-icon)"[^>]*>/g, '')
  .replace('<html lang="fr">', '<html lang="fr" data-single="1">')
  .replace('</title>', '</title>\n<meta name="claude:search" content="Application de révision pour apprendre la théorie du métier de plombier-chauffagiste. On suit des fiches illustrées en étapes courtes, puis on répond à des QCM, devinettes et exercices de remise en ordre. Plomberie, chauffage, électricité, pompe à chaleur, climatisation, ventilation, calculs, sécurité, lecture de plans. Recherche, lexique et aide-mémoire en tableaux.">')
  .replace('</body>', () => `<script type="module">${js.replace(/<\/script/g, '<\\/script')}</script>\n</body>`);
mkdirSync('dist-single', { recursive: true });
writeFileSync('dist-single/index.html', html);
console.log(`dist-single/index.html : ${Math.round(html.length / 1024)} Ko`);
