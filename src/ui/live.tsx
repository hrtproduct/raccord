import { useId, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { LiveName } from '../lib/types';
import { live } from '../content/fr/live';
import { expansion, hotPressure, satTemp } from '../lib/calc';
import { t } from '../i18n';

const n = (x: number, d = 1) => x.toLocaleString('fr-FR', { maximumFractionDigits: d });
const say = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');

function Range({ label, value, min, max, step = 1, unit, set }: { label: string; value: number; min: number; max: number; step?: number; unit: string; set: (x: number) => void }) {
  const id = useId();
  return <div class="range"><label for={id}>{label}<b>{n(value)} {unit}</b></label><input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={`${n(value)} ${unit}`} onInput={e => set(Number(e.currentTarget.value))} /></div>;
}
const Pick = ({ label, value, options, set }: { label: string; value: string; options: [string, string][]; set: (x: string) => void }) =>
  <div class="chips" role="group" aria-label={label}>{options.map(([v, x]) => <button key={v} type="button" class="chip" aria-pressed={v === value} onClick={() => set(v)}>{x}</button>)}</div>;

/** Cadre commun : le dessin, les réglages, le résultat annoncé, puis les pièces à toucher. */
function Frame({ name, part, setPart, draw, controls, children }: { name: LiveName; part?: string; setPart: (x: string) => void; draw: ComponentChildren; controls: ComponentChildren; children: ComponentChildren }) {
  const L = live[name];
  return <div class="live">
    <svg class="fig" viewBox="0 0 360 220" role="img" aria-label={L.alt}>{draw}</svg>
    {controls}<div class="live-out" role="status">{children}</div>
    <p class="note">{t('liveParts')}</p>
    <div class="chips" role="group" aria-label={t('liveParts')}>{Object.entries(L.parts).map(([k, [x]]) => <button key={k} type="button" class="chip" aria-pressed={part === k} onClick={() => setPart(k)}>{x}</button>)}</div>
    <p class="live-role" role="status">{part && L.parts[part]![1]}</p>
  </div>;
}
const on = (part: string | undefined, k: string, c: string) => `${c}${part === k ? ' on' : ''}`;

function Vase() {
  const [temp, setTemp] = useState(20), [kind, setKind] = useState('ok'), [part, setPart] = useState<string>();
  const w = live.vase.w, size = kind === 'petit' ? 4 : 12, gas = kind === 'plat' ? 0 : 1, fill = 1.2;
  const extra = temp > 10 ? 100 * expansion(10, temp) : 0, real = hotPressure({ size, gas, fill, extra }), open = real === null || real >= 3, p = open ? 3 : real;
  const water = Math.min(0.97, 1 - (gas + 1) / (p + 1)), h = 150 * water, y = 28 + h, a = (-120 + 60 * p) * Math.PI / 180;
  return <Frame name="vase" part={part} setPart={setPart}
    draw={<><defs><clipPath id="lv"><rect x="62" y="28" width="96" height="150" rx="34" /></clipPath></defs>
      <path class="pipe red" d="M110 28V6" /><g clip-path="url(#lv)"><rect class={on(part, 'gaz', 'glass')} x="62" y="28" width="96" height="150" /><path class={on(part, 'eau', 'hot')} d={`M62 20H158V${y}Q110 ${y + 16} 62 ${y}Z`} /></g>
      <path class={on(part, 'membrane', 'line')} style="stroke-width:5" d={`M${62} ${y}Q110 ${y + 16} 158 ${y}`} /><rect class="line" x="62" y="28" width="96" height="150" rx="34" /><path class={on(part, 'valve', 'needle')} d="M110 180v14" />
      <circle class="paper" cx="262" cy="70" r="48" /><path class="line" d={`M262 70L${262 + 36 * Math.sin(a)} ${70 - 36 * Math.cos(a)}`} /><text x="262" y="106" text-anchor="middle">{n(p)} bar</text>
      {[0, 1, 2, 3, 4].map(i => { const b = (-120 + 60 * i) * Math.PI / 180; return <text key={i} x={262 + 36 * Math.sin(b) * (i === 2 ? 1 : 1.05)} y={74 - 37 * Math.cos(b)} text-anchor="middle" style="font-size:10px">{i}</text>; })}
      <path class={on(part, 'soupape', 'brass')} d="M244 142h36l-12 22h-12z" />{open && <path class="line cold" d="M254 172v14M262 176v18M270 172v14" />}<text x="262" y="212" text-anchor="middle">{live.vase.parts.soupape![0]}</text></>}
    controls={<><Pick label={w.state!} value={kind} set={setKind} options={[['ok', w.ok!], ['plat', w.plat!], ['petit', w.petit!]]} /><Range label={w.temp!} value={temp} min={10} max={80} step={5} unit="°C" set={setTemp} /></>}>
    <p>{say(w.extra!, { x: n(extra, 2) })} <b>{say(w.press!, { x: n(p) })}</b></p><p>{open ? w.open : w.fine}</p></Frame>;
}

const FRIGO = { ok: { bp: 8.5, hp: 27, sh: 6, sc: 5 }, manque: { bp: 4.9, hp: 19, sh: 18, sc: 1 }, sale: { bp: 9.5, hp: 37, sh: 6, sc: 5 } } as const;
function Frigo() {
  const keys = Object.keys(live.frigo.parts), [part, setPart] = useState(keys[0]!), [kind, setKind] = useState<keyof typeof FRIGO>('ok');
  const w = live.frigo.w, v = FRIGO[kind], move = (d: number) => setPart(keys[(keys.indexOf(part) + d + 4) % 4]!);
  const box = (k: string, x: number, y: number, c: string) => <g><rect class={on(part, k, c)} x={x - 50} y={y - 19} width="100" height="38" rx="8" /><text class={on(part, k, 'label')} x={x} y={y + 5} text-anchor="middle">{live.frigo.parts[k]![0].slice(3)}</text></g>;
  return <Frame name="frigo" part={part} setPart={setPart}
    draw={<><path class="pipe thin red" d="M70 95V32H290V95" /><path class="pipe thin blue" d="M290 125V188H70V125" /><path class="line" d="M118 20l10 12-10 12M242 176l-10 12 10 12" />
      {box('compresseur', 70, 110, 'nut')}{box('condenseur', 180, 32, 'hot')}{box('detendeur', 290, 110, 'brass')}{box('evaporateur', 180, 188, 'glass')}
      <text x="180" y="90" text-anchor="middle">{n(v.hp)} bar · {n(satTemp('R32', v.hp), 0)} °C</text><text x="180" y="142" text-anchor="middle">{n(v.bp)} bar · {n(satTemp('R32', v.bp), 0)} °C</text></>}
    controls={<><Pick label={w.state!} value={kind} set={x => setKind(x as keyof typeof FRIGO)} options={[['ok', w.ok!], ['manque', w.manque!], ['sale', w.sale!]]} />
      <div class="actions two"><button type="button" class="btn ghost" onClick={() => move(-1)}>{w.prev}</button><button type="button" class="btn ghost" onClick={() => move(1)}>{w.next}</button></div></>}>
    <p>{w.hp} : <b>{n(v.hp)} bar</b>. {w.bp} : <b>{n(v.bp)} bar</b>.</p><p>{w.sh} : <b>{v.sh} °C</b>. {w.sc} : <b>{v.sc} °C</b>.</p><p class="note">{w.note}</p></Frame>;
}

function Pompe() {
  const [speed, setSpeed] = useState(2), [close, setClose] = useState(0), [part, setPart] = useState<string>(), w = live.pompe.w;
  // Circulateur : H = H0 − a·Q². Réseau : H = k·Q². Lois de similitude : H0 suit le carré de la vitesse.
  const H0 = 6 * (speed / 3) ** 2, a = 0.5, k = 1.2 / (1 - close / 100) ** 2, q = Math.sqrt(H0 / (a + k)), h = k * q * q;
  const X = (x: number) => 44 + x * 90, Y = (y: number) => 190 - y * 27, curve = (f: (x: number) => number) => { let d = ''; for (let x = 0; x <= 3.4; x += 0.05) { const y = f(x); if (y < 0 || y > 6.3) continue; d += `${d ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; } return d; };
  return <Frame name="pompe" part={part} setPart={setPart}
    draw={<><path class="line" d="M44 14V190H350" /><path class={on(part, 'pompe', 'line cold')} style="stroke-width:5" d={curve(x => H0 - a * x * x)} /><path class={on(part, 'reseau', 'pipe copperline')} style="stroke-width:5" d={curve(x => k * x * x)} />
      <path class="dash" d={`M${X(q)} 190V${Y(h)}H44`} /><circle class={on(part, 'point', 'red2')} cx={X(q)} cy={Y(h)} r="8" /><text x="346" y="210" text-anchor="end">{w.q}</text><text x="50" y="18">{w.h}</text></>}
    controls={<><Range label={w.speed!} value={speed} min={1} max={3} step={0.5} unit="" set={setSpeed} /><Range label={w.close!} value={close} min={0} max={80} step={10} unit="%" set={setClose} /></>}>
    <p><b>{say(w.res!, { q: n(q, 2), h: n(h) })}</b></p></Frame>;
}

function V3v() {
  const [open, setOpen] = useState(20), [part, setPart] = useState<string>(), w = live.v3v.w, temp = (60 * open + 30 * (100 - open)) / 100;
  return <Frame name="v3v" part={part} setPart={setPart}
    draw={<><path class={on(part, 'chaud', 'pipe red')} style={`stroke-width:${4 + open / 5}px`} d="M20 90H150" /><path class={on(part, 'retour', 'pipe blue')} style={`stroke-width:${4 + (100 - open) / 5}px`} d="M180 200V120" /><path class={on(part, 'sortie', `pipe ${temp > 45 ? 'red' : 'copperline'}`)} style="stroke-width:24px" d="M210 90H340" />
      <circle class="brass" cx="180" cy="90" r="34" /><path class="line" d="M164 90h32M180 90v18" /><text x="70" y="66" text-anchor="middle">60 °C</text><text x="222" y="190" text-anchor="middle">30 °C</text><text x="280" y="66" text-anchor="middle">{n(temp)} °C</text></>}
    controls={<Range label={w.open!} value={open} min={0} max={100} step={5} unit="%" set={setOpen} />}><p><b>{say(w.res!, { t: n(temp) })}</b></p><p>{temp > 45 ? w.hot : w.fine}</p></Frame>;
}

function Decouplage() {
  const [p, setP] = useState(1000), [s, setS] = useState(1000), [part, setPart] = useState<string>(), w = live.decouplage.w;
  const dep = p >= s ? 60 : (p * 60 + (s - p) * 40) / s, ret = p > s ? (s * 40 + (p - s) * 60) / p : 40, d = p - s;
  return <Frame name="decouplage" part={part} setPart={setPart}
    draw={<><g class={on(part, 'primaire', '')}><path class="pipe red" d="M14 54H150" /><path class="pipe blue" d="M14 166H150" /></g><g class={on(part, 'secondaire', '')}><path class="pipe red" d="M210 54H346" /><path class="pipe blue" d="M210 166H346" /></g>
      <rect class={on(part, 'bouteille', 'nut')} x="150" y="20" width="60" height="180" rx="16" />{d !== 0 && <path class="needle" d={d > 0 ? 'M180 82v52m-10-10l10 12 10-12' : 'M180 138V86m-10 10l10-12 10 12'} />}{d === 0 && <path class="line" d="M158 54h44M202 166h-44" />}
      <text x="76" y="36" text-anchor="middle">60 °C</text><text x="76" y="196" text-anchor="middle">{n(ret, 0)} °C</text><text x="284" y="36" text-anchor="middle">{n(dep, 0)} °C</text><text x="284" y="196" text-anchor="middle">40 °C</text></>}
    controls={<><Range label={w.p!} value={p} min={400} max={2000} step={100} unit="L/h" set={setP} /><Range label={w.s!} value={s} min={400} max={2000} step={100} unit="L/h" set={setS} /></>}>
    <p><b>{say(w.dep!, { a: n(dep), b: n(ret) })}</b></p><p>{d === 0 ? w.eq : d > 0 ? w.more : w.less}</p></Frame>;
}

function Branchement() {
  const [kind, setKind] = useState('serie'), [cut, setCut] = useState(false), [part, setPart] = useState<string>(), w = live.branchement.w;
  const serie = kind === 'serie', lit = (i: number) => !cut || (!serie && i === 1), R = 529; // lampe de 100 W sous 230 V
  const lamp = (i: number, x: number, y: number) => <g key={i}><circle class={lit(i) ? 'flame2' : 'paper'} cx={x} cy={y} r="20" style="stroke:var(--ink);stroke-width:2" opacity={serie && lit(i) ? 0.6 : 1} /><path class="line" d={`M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18`} /></g>;
  return <Frame name="branchement" part={part} setPart={x => { setPart(x); setKind(x); }}
    draw={<><circle class="nut" cx="50" cy="110" r="26" /><text x="50" y="115" text-anchor="middle">230 V</text>
      {serie ? <><path class="line" d="M50 84V40H320V180H50V136" />{lamp(0, 150, 40)}{lamp(1, 250, 40)}</> : <><path class="line" d="M50 84V40H290V180H50V136M180 40V180" />{lamp(0, 180, 110)}{lamp(1, 290, 110)}</>}</>}
    controls={<><Pick label={w.kind!} value={kind} set={setKind} options={[['serie', w.serie!], ['parallele', w.parallele!]]} /><button type="button" class="chip" aria-pressed={cut} onClick={() => setCut(!cut)}>{w.burnt}</button></>}>
    <p><b>{cut ? (serie ? w.none : w.one) : say(w.each!, serie ? { u: '115', i: n(230 / (2 * R), 2) } : { u: '230', i: n((2 * 230) / R, 2) })}</b></p></Frame>;
}

const ALL: Record<LiveName, () => ComponentChildren> = { vase: Vase, frigo: Frigo, pompe: Pompe, v3v: V3v, decouplage: Decouplage, branchement: Branchement };
export function Live({ name }: { name: LiveName }) { const C = ALL[name]; return <C key={name} />; }
