import type { ComponentChildren } from 'preact';
import type { FigName } from '../lib/types';
import { getContent } from '../i18n';

/** Aides passées à chaque schéma. */
interface Kit {
  /** Classe d'un élément : mis en avant ou non. */
  c: (key: string, base?: string) => string;
  /** Étiquette, montrée seulement si l'élément est mis en avant (ou si rien ne l'est). */
  L: (p: { k: string; x: number; y: number; a?: 'start' | 'middle' | 'end'; always?: boolean }) => ComponentChildren;
}

type Pt = [number, number];
/** Tracé d'un tube cintré : lignes droites entre les points, coudes arrondis de rayon r. */
const bend = (r: number, ...p: Pt[]) => p.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const n = p[i + 1]; if (!n) return `L${x} ${y}`;
  const [a, b] = p[i - 1]!;
  const ux = a - x, uy = b - y, vx = n[0] - x, vy = n[1] - y, u = Math.hypot(ux, uy), v = Math.hypot(vx, vy);
  const d = r / Math.tan(Math.acos((ux * vx + uy * vy) / (u * v)) / 2); // du sommet au début du coude
  const f = (q: number) => Math.round(q * 10) / 10;
  return `L${f(x + ux / u * d)} ${f(y + uy / u * d)}A${r} ${r} 0 0 ${ux * vy - uy * vx > 0 ? 0 : 1} ${f(x + vx / v * d)} ${f(y + vy / v * d)}`;
}).join('');
/** Quatre cases numérotées, pour montrer un geste étape par étape. */
const grid = <path class="line" d="M180 8v204M8 110h344" opacity=".35" />;
const P = ({ n, children }: { n: number; children?: ComponentChildren }) => <g transform={`translate(${n % 2 * 180} ${n > 1 ? 108 : 0})`}>{children}</g>;
const grid6 = <path class="line" d="M120 8v204M240 8v204M8 110h344" opacity=".35" />;
const Q = ({ n, children }: { n: number; children?: ComponentChildren }) => <g transform={`translate(${n % 3 * 120} ${n > 2 ? 108 : 0})`}>{children}</g>;
const tube = 'pipe copperline';

const DRAW: Record<FigName, (k: Kit) => ComponentChildren> = {
  tubes: ({ c, L }) => <>
    <g class={c('filete')}>
      <rect class="brass" x="20" y="48" width="50" height="54" rx="4" /><rect class="brass" x="70" y="56" width="44" height="38" />
      <path class="line" d="M78 56v38M86 56v38M94 56v38M102 56v38" /><path class="dash" d="M20 66h94M20 84h94" />
    </g><L k="filete" x={66} y={130} />
    <g class={c('cuivre')}><circle class="copper" cx="180" cy="75" r="35" /><circle class="paper" cx="180" cy="75" r="29" /><path class="line" d="M151 75h58" /></g>
    <L k="cuivre" x={180} y={130} /><text class="small" x="180" y="68">{getContent().figs.tubes.labels.int}</text>
    <g class={c('per')}><circle class="hot" cx="294" cy="75" r="40" /><circle class="paper" cx="294" cy="75" r="31" /><path class="line" d="M263 75h62" /></g>
    <L k="per" x={294} y={135} /><text class="small" x="294" y="68">{getContent().figs.tubes.labels.int2}</text>
  </>,
  brasure: ({ c, L }) => <>
    <rect class={c('tube', 'copper')} x="20" y="80" width="150" height="34" /><rect class={c('tube', 'copper')} x="220" y="80" width="120" height="34" />
    <rect class={c('raccord', 'brass')} x="130" y="72" width="110" height="50" rx="5" />
    <path class={c('flamme', 'hot')} d="M185 128c-22 20-20 44 0 62 20-18 22-42 0-62z" /><path class="flame2" d="M185 150c-9 10-8 22 0 32 8-10 9-22 0-32z" />
    <path class={c('baguette', 'rod')} d="M243 78l62-52" />
    <L k="tube" x={62} y={68} /><L k="raccord" x={185} y={60} /><L k="flamme" x={222} y={170} a="start" /><L k="baguette" x={262} y={24} a="end" />
  </>,
  evacuation: ({ c, L }) => <>
    <path class="china" d="M30 60h110c0 34-20 48-55 48S30 94 30 60z" /><path class="line" d="M85 60V42h22v8" />
    <path class={c('siphon', 'pipe grey')} d="M85 108v24c0 26 34 26 34 0v-6h20" />
    <path class={c('tuyau', 'pipe grey')} d="M139 126l125 16" /><path class={c('pente', 'dash')} d="M139 110l125 16m-10-7l10 7-11 4" />
    <path class={c('chute', 'pipe big grey')} d="M282 26v184" /><path class={c('event', 'line')} d="M282 24V8m-7 7l7-8 7 8" />
    <L k="siphon" x={100} y={172} /><L k="tuyau" x={205} y={162} /><L k="pente" x={208} y={102} /><L k="chute" x={300} y={186} a="start" /><L k="event" x={272} y={18} a="end" />
  </>,
  receveur: ({ c, L }) => <>
    <rect class="wall" x="30" y="10" width="20" height="200" /><rect class="wall" x="50" y="150" width="290" height="60" />
    <rect class={c('support', 'wood')} x="50" y="132" width="230" height="18" />
    <path class={c('receveur', 'china')} d="M50 104h230v28H50zM62 104h206l-90 12h-24z" />
    <rect class={c('bonde', 'brass')} x="150" y="112" width="34" height="26" rx="3" />
    <path class={c('evac', 'pipe grey')} d="M167 140v24l160 14" /><path class={c('joint', 'seal')} d="M52 22v82" />
    <L k="receveur" x={225} y={94} /><L k="support" x={300} y={128} /><L k="bonde" x={165} y={92} /><L k="evac" x={250} y={202} /><L k="joint" x={62} y={44} a="start" />
  </>,
  radiateur: ({ c, L }) => <>
    <g class={c('corps')}><rect class="china" x="80" y="40" width="200" height="120" rx="8" />{[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} class="line" d={`M${105 + i * 25} 52v96`} />)}</g>
    <path class="pipe thin red" d="M48 205V68" /><path class="pipe thin blue" d="M312 205v-58" />
    <path class={c('ecrou', 'nut')} d="M66 60h14v16H66zM280 139h14v16h-14z" />
    <g class={c('robinet')}><rect class="brass" x="38" y="58" width="28" height="20" rx="3" /><rect class="china" x="36" y="28" width="24" height="30" rx="6" /></g>
    <rect class={c('te', 'brass')} x="294" y="137" width="28" height="20" rx="3" />
    <circle class={c('purgeur', 'brass')} cx="286" cy="52" r="8" />
    <L k="corps" x={180} y={26} /><L k="robinet" x={10} y={20} a="start" /><L k="te" x={350} y={128} a="end" /><L k="purgeur" x={300} y={40} a="start" /><L k="ecrou" x={180} y={186} />
  </>,
  circuit: ({ c, L }) => <>
    <rect class="china" x="22" y="70" width="70" height="92" rx="8" /><path class="flame2" d="M57 142c-14-14-10-28 0-40 10 12 14 26 0 40z" />
    <path class={c('depart', 'pipe thin red')} d="M57 70V40h240v28" /><path class={c('retour', 'pipe thin blue')} d="M297 128v62H57v-28" />
    <rect class="china" x="262" y="68" width="70" height="60" rx="6" /><path class="line" d="M276 76v44M290 76v44M304 76v44M318 76v44" />
    <g class={c('soupape')}><path class="brass" d="M88 32h22v16H88zM93 32l6-12 6 12z" /></g>
    <g class={c('circulateur')}><circle class="brass" cx="180" cy="40" r="15" /><path class="line" d="M174 32l14 8-14 8z" /></g>
    <g class={c('vase')}><path class="line" d="M130 190v-22" /><circle class="hot" cx="130" cy="150" r="19" /><path class="line" d="M111 150h38" /></g>
    <rect class={c('filtre', 'brass')} x="82" y="181" width="20" height="28" rx="3" />
    <g class={c('disconnecteur')}><path class="pipe thin blue" d="M212 190v-60" /><rect class="brass" x="199" y="144" width="26" height="18" rx="3" /></g>
    <g class={c('purgeurs')}><circle class="brass" cx="332" cy="78" r="7" /><path class="brass" d="M289 22h16v12h-16z" /></g><L k="purgeurs" x={284} y={28} a="end" /><L k="depart" x={238} y={28} /><L k="retour" x={262} y={212} /><L k="soupape" x={99} y={14} /><L k="circulateur" x={180} y={74} /><L k="vase" x={134} y={122} /><L k="filtre" x={64} y={214} a="end" /><L k="disconnecteur" x={206} y={122} />
  </>,
  chaudiere: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="22" height="220" />
    <path class={c('ventouse', 'pipe big grey')} d="M0 30h166v16" />
    <rect class={c('support', 'nut')} x="118" y="46" width="98" height="9" />
    <g class={c('corps')}><rect class="china" x="106" y="50" width="122" height="98" rx="10" /><rect class="screen" x="146" y="116" width="42" height="18" rx="3" /><path class="flame2" d="M167 104c-12-12-9-22 0-32 9 10 12 20 0 32z" /></g>
    <path class={c('depart', 'pipe thin red')} d="M118 150v38" /><path class={c('ecs', 'pipe thin red')} d="M142 150v38" /><path class={c('gaz', 'pipe thin yellow')} d="M167 150v38" />
    <path class={c('ef', 'pipe thin blue')} d="M192 150v38" /><path class={c('retour', 'pipe thin blue')} d="M216 150v38" /><path class={c('condensats', 'line')} d="M226 146h34v20q0 12 10 12t10-12v-6h14v44" />
    <L k="ventouse" x={86} y={16} /><L k="corps" x={240} y={90} a="start" /><L k="support" x={226} y={50} a="start" />
    <L k="depart" x={110} y={176} a="end" /><L k="ecs" x={134} y={204} a="end" /><L k="gaz" x={167} y={206} /><L k="ef" x={194} y={204} a="start" /><L k="retour" x={226} y={184} a="start" /><L k="condensats" x={300} y={148} />
  </>,
  ventouse: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="240" height="220" />
    <rect class={c('fenetre', 'glass')} x="14" y="30" width="62" height="86" /><path class="line" d="M45 30v86" /><text class="small" x="45" y="132">{getContent().figs.ventouse.labels.fen}</text>
    <circle class="nut" cx="142" cy="74" r="20" /><circle class="paper" cx="142" cy="74" r="10" />
    <path class={c('fenetre', 'dash')} d="M78 74h60" />
    <path class={c('air', 'line')} d="M118 172h48M118 179h48M118 186h48" /><path class={c('air', 'dash')} d="M142 78v90" /><text class="small" x="142" y="206">{getContent().figs.ventouse.labels.ent}</text>
    <L k="fenetre" x={100} y={62} /><L k="air" x={150} y={132} a="start" />
    <rect class="china" x="292" y="64" width="60" height="96" rx="8" /><path class={c('pente', 'pipe grey')} d="M200 40l122 12v12" /><path class={c('pente', 'dash')} d="M214 26l84 9m-10-7l10 7-11 4" />
    <L k="pente" x={352} y={18} a="end" />
  </>,
  mano: ({ c, L }) => {
    const at = (bar: number, r: number) => { const a = (Math.PI * (225 - bar * 67.5)) / 180; return [180 + r * Math.cos(a), 104 - r * Math.sin(a)] as const; };
    const [x1, y1] = at(1, 72), [x2, y2] = at(1.5, 72), [nx, ny] = at(1.25, 62);
    return <>
      <circle class="china" cx="180" cy="104" r="92" /><path class={c('bon', 'zone')} d={`M${x1} ${y1}A72 72 0 0 1 ${x2} ${y2}`} />
      {[0, 1, 2, 3, 4].map(b => { const [x, y] = at(b, 50); const [a, d] = at(b, 80), [e, f] = at(b, 88); return <g key={b}><path class="line" d={`M${a} ${d}L${e} ${f}`} /><text class="small" x={x} y={y + 5}>{b}</text></g>; })}
      <path class="needle" d={`M180 104L${nx} ${ny}`} /><circle class="nut" cx="180" cy="104" r="7" />
      <text class="small" x="180" y="150">{getContent().figs.mano.labels.unite}</text><L k="bon" x={180} y={214} />
    </>;
  },
  volumes: ({ c, L }) => <>
    <rect class={c('hv', 'zone-hv')} x="10" y="10" width="340" height="190" />
    <rect class={c('v2', 'zone-2')} x="178" y="40" width="62" height="160" /><rect class={c('v1', 'zone-1')} x="240" y="40" width="110" height="160" />
    <path class={c('v0', 'zone-0')} d="M246 146h98v34q0 14-14 14h-70q-14 0-14-14z" /><path class="line" d="M178 28h62m-56-5l-6 5 6 5m50-10l6 5-6 5" /><text class="small" x="209" y="22">{getContent().figs.volumes.labels.l}</text>
    <text class="small" x="318" y="34">{getContent().figs.volumes.labels.h}</text>
    <L k="v0" x={295} y={174} always /><L k="v1" x={295} y={96} always /><L k="v2" x={209} y={122} always /><L k="hv" x={92} y={108} always />
  </>,
  tableau: ({ c, L }) => <>
    <rect class="china" x="20" y="20" width="200" height="110" rx="8" />
    <g class={c('ddr')}><rect class="nut" x="34" y="44" width="40" height="58" rx="3" /><circle class="paper" cx="64" cy="54" r="4" /><path class="line" d="M54 66v20" /></g>
    {[0, 1, 2].map(i => <g key={i} class={i === 1 ? c('disjoncteur') : ''}><rect class="nut" x={88 + i * 40} y="44" width="28" height="58" rx="3" /><path class="needle" d={i === 1 ? `M${102 + i * 40} 88v-12` : `M${102 + i * 40} 58v12`} /></g>)}
    <g class={c('cadenas')}><path class="line" d="M136 100v-8a7 7 0 0 1 14 0v8" /><rect class="hot" x="131" y="100" width="24" height="20" rx="3" /></g>
    <path class={c('terre', 'pipe thin green')} d="M60 132v74" /><path class={c('terre', 'dash yellow')} d="M60 132v74" /><path class={c('neutre', 'pipe thin blue')} d="M122 132v74" /><path class={c('phase', 'pipe thin red')} d="M184 132v74" />
    <g class={c('vat')}><rect class="hot" x="262" y="40" width="46" height="96" rx="8" /><rect class="paper" x="271" y="52" width="28" height="18" /><path class="line" d="M274 136v34M296 136v34" /></g>
    <L k="ddr" x={56} y={38} /><L k="disjoncteur" x={156} y={38} /><L k="cadenas" x={164} y={118} a="start" /><L k="vat" x={285} y={30} />
    <L k="terre" x={68} y={176} a="start" /><L k="neutre" x={130} y={176} a="start" /><L k="phase" x={192} y={176} a="start" />
  </>,
  cycle: ({ c, L }) => <>
    <rect class="zone-hv" x="6" y="22" width="112" height="176" rx="8" /><rect class="zone-1" x="242" y="22" width="112" height="176" rx="8" />
    <path class="pipe thin red" d="M180 48h118v36" /><path class="pipe thin red" d="M298 136v36H180" /><path class="pipe thin blue" d="M180 172H62v-36" /><path class="pipe thin blue" d="M62 84V48h118" />
    <path class={c('evaporateur', 'pipe thin blue')} d="M62 82h-26v14h52v14H36v14h26v14" /><path class={c('condenseur', 'pipe thin red')} d="M298 82h26v14h-52v14h52v14h-26v14" />
    <g class={c('compresseur')}><circle class="brass" cx="180" cy="48" r="20" /><path class="line" d="M170 36l20 6M170 60l20-6" /></g>
    <path class={c('detendeur', 'brass')} d="M164 160l32 24v-24l-32 24z" />
    <text class="small" x="62" y="16">{getContent().figs.cycle.labels.dehors}</text><text class="small" x="298" y="16">{getContent().figs.cycle.labels.dedans}</text>
    <L k="evaporateur" x={62} y={194} /><L k="compresseur" x={180} y={84} /><L k="condenseur" x={298} y={194} /><L k="detendeur" x={180} y={202} />
  </>,
  pac: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="46" height="196" /><rect class="wood" x="0" y="196" width="360" height="24" />
    <path class={c('liaison', 'pipe thin copperline')} d="M20 96h100" />
    <g class={c('unite')}><rect class="china" x="118" y="42" width="170" height="106" rx="8" /><circle class="nut" cx="230" cy="95" r="42" /><circle class="paper" cx="230" cy="95" r="35" /><path class="blade" d="M230 95q-4-24 12-30 8 14-12 30zM230 95q24 8 20 24-16 0-20-24zM230 95q-20 16-32 4 8-14 32-4z" /></g>
    <path class={c('plots', 'hot')} d="M136 148h22v14h-22zM248 148h22v14h-22z" /><path class={c('support', 'nut')} d="M126 162h42v28h-42zM238 162h42v28h-42z" />
    <g class={c('condensats')}><path class="dash" d="M203 150v32" />{[180, 192, 204, 216, 226].map((x, i) => <circle key={x} class="nut" cx={x} cy={i % 2 ? 190 : 194} r="7" />)}</g>
    <L k="unite" x={204} y={32} /><L k="liaison" x={82} y={84} /><L k="plots" x={280} y={160} a="start" /><L k="support" x={290} y={182} a="start" /><L k="condensats" x={203} y={214} />
  </>,
  split: ({ c, L }) => <>
    <rect class="wall" x="168" y="0" width="22" height="220" />
    <g class={c('interieure')}><rect class="china" x="28" y="38" width="124" height="44" rx="10" /><path class="line" d="M40 70h100" /></g>
    <path class="dash cold" d="M60 92l-10 26M90 92l-6 28M120 92l-2 28" />
    <path class={c('liaisons', 'pipe thin copperline')} d="M150 58h70v72" /><path class={c('condensats', 'pipe thin blue')} d="M140 78l64 10v116" />
    <g class={c('exterieure')}><rect class="china" x="222" y="100" width="122" height="88" rx="8" /><circle class="nut" cx="300" cy="144" r="34" /><circle class="paper" cx="300" cy="144" r="28" /><path class="blade" d="M300 144q-3-20 10-24 6 12-10 24zM300 144q19 6 16 19-13 0-16-19zM300 144q-16 13-26 3 7-11 26-3z" /></g>
    <L k="interieure" x={90} y={28} /><L k="exterieure" x={284} y={90} /><L k="liaisons" x={228} y={50} a="start" /><L k="condensats" x={160} y={206} a="end" />
  </>,
  ballon: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="24" height="220" /><path class={c('chaude', 'pipe thin red')} d="M168 60v150" /><path class={c('froide', 'pipe thin blue')} d="M132 158v52" />
    <g class={c('cuve')}><rect class="china" x="90" y="8" width="120" height="148" rx="26" /><path class="flame2" d="M92 70h116V40q0-30-26-30h-64q-26 0-26 30z" opacity=".55" /><path class="pipe thin red" d="M168 26v128" /></g>
    <path class={c('anode', 'rod')} d="M190 64v84" /><path class={c('resistance', 'pipe thin copperline')} d="M144 152v-46h-24v46" />
    <g class={c('groupe')}><rect class="brass" x="118" y="172" width="28" height="22" rx="3" /><circle class="hot" cx="110" cy="183" r="7" /></g>
    <L k="cuve" x={222} y={34} a="start" /><L k="anode" x={222} y={104} a="start" /><L k="resistance" x={84} y={130} a="end" /><L k="froide" x={104} y={212} a="end" /><L k="chaude" x={180} y={200} a="start" /><L k="groupe" x={222} y={178} a="start" />
  </>,
  wc: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="40" height="220" /><rect class="wood" x="40" y="194" width="320" height="26" />
    <g class={c('reservoir')}><rect class="china" x="86" y="34" width="62" height="78" rx="6" /><rect class="nut" x="108" y="26" width="18" height="8" rx="2" /><path class="line cold" d="M92 62h50" /></g>
    <g class={c('cuvette')}><path class="china" d="M90 112h150q0 44-46 54v28h-74v-40q-30-10-30-42z" /><rect class="nut" x="140" y="104" width="104" height="9" rx="4" /></g>
    <path class={c('pipe', 'pipe big grey')} d="M112 158H40" /><path class={c('robinet', 'pipe thin blue')} d="M40 74h22v-20h24" /><rect class={c('robinet', 'brass')} x="54" y="66" width="16" height="16" rx="3" />
    <L k="reservoir" x={158} y={56} a="start" /><L k="cuvette" x={252} y={134} a="start" /><L k="pipe" x={48} y={188} a="start" /><L k="robinet" x={48} y={20} a="start" />
  </>,
  plancher: ({ c, L }) => <>
    <rect class="wall" x="0" y="0" width="30" height="220" /><rect class={c('dalle', 'nut')} x="30" y="168" width="330" height="52" /><rect class={c('isolant', 'zone-2')} x="30" y="132" width="330" height="36" />
    <rect class={c('chape', 'zone-hv')} x="40" y="78" width="320" height="54" /><rect class={c('carrelage', 'wood')} x="40" y="66" width="320" height="12" /><rect class={c('bande', 'hot')} x="30" y="62" width="10" height="70" />
    {[70, 120, 170, 220, 270, 320].map((x, i) => <g key={x} class={c('tube')}><circle class={i % 2 ? 'glass' : 'hot'} cx={x} cy="116" r="13" /><circle class="paper" cx={x} cy="116" r="7" /></g>)}
    {[95, 195, 295].map(x => <path key={x} class="line" d={`M${x} 52V26m-6 7l6-7 6 7`} />)}
    <L k="tube" x={196} y={96} /><L k="isolant" x={196} y={155} /><L k="dalle" x={196} y={200} /><L k="chape" x={316} y={96} /><L k="carrelage" x={240} y={56} /><L k="bande" x={46} y={52} a="start" />
  </>,
  vmc: ({ c, L }) => <>
    <path class="zone-hv" d="M20 84L180 14l160 70v130H20z" /><path class="line" d="M20 214V84L180 14l160 70v130zM20 84h320M190 84v98" />
    <g class={c('entree')}><rect class="glass" x="14" y="112" width="12" height="56" /><path class="line cold" d="M4 102h38m-8-6l8 6-8 6" /></g>
    <g class={c('porte')}><path class="line cold" d="M120 200h130m-8-6l8 6-8 6" /></g>
    <g class={c('bouche')}><rect class="nut" x="272" y="82" width="34" height="9" rx="3" /><path class="line" d="M289 134v-32m-6 8l6-8 6 8" /></g>
    <path class={c('gaine', 'pipe grey')} d="M289 82V68h-84" /><g class={c('caisson')}><rect class="china" x="150" y="50" width="56" height="30" rx="5" /><circle class="nut" cx="178" cy="65" r="9" /></g>
    <path class={c('rejet', 'pipe grey')} d="M166 50V8" />
    <L k="entree" x={46} y={106} a="start" /><L k="porte" x={110} y={192} a="end" /><L k="bouche" x={270} y={150} /><L k="gaine" x={262} y={62} /><L k="caisson" x={140} y={76} a="end" /><L k="rejet" x={154} y={18} a="end" />
  </>,
  pression: ({ c, L }) => <>
    <rect class="wood" x="0" y="200" width="360" height="20" /><path class="line" d="M96 70v130M184 70v130" /><rect class="glass" x="84" y="14" width="112" height="56" rx="6" />
    <path class="pipe blue" d="M140 70v112h110" /><g class={c('mano')}><circle class="china" cx="272" cy="150" r="34" /><path class="needle" d="M272 150l-14-20" /><circle class="nut" cx="272" cy="150" r="5" /></g>
    <path class={c('hauteur', 'line')} d="M40 40v142m-6-134l6-8 6 8m-12 126l6 8 6-8" /><L k="hauteur" x={52} y={118} a="start" /><L k="mano" x={272} y={106} />
  </>,
  symboles: ({ c, L }) => <>
    {[60, 180, 300].flatMap(x => [58, 158].map(y => <path key={`${x}${y}`} class="line" d={`M${x - 46} ${y}h92`} />))}
    <path class={c('vanne', 'china')} d="M38 42l44 32V42L38 74z" /><g class={c('clapet')}><path class="china" d="M162 42l34 16-34 16z" /><path class="needle" d="M199 40v36" /></g>
    <g class={c('pompe')}><circle class="china" cx="300" cy="58" r="22" /><path class="nut" d="M290 44l24 14-24 14z" /></g>
    <g class={c('soupape')}><path class="china" d="M42 158h36l-18-26z" /><path class="line" d="M60 132l-8-6 16-6-16-6 8-6" /></g>
    <g class={c('vase')}><path class="line" d="M180 158v-8" /><circle class="china" cx="180" cy="128" r="22" /><path class="line" d="M158 128h44" /></g>
    <g class={c('mano')}><path class="line" d="M300 158v-8" /><circle class="china" cx="300" cy="128" r="22" /><path class="line" d="M292 140l16-24" /></g>
    <L k="vanne" x={60} y={98} /><L k="clapet" x={180} y={98} /><L k="pompe" x={300} y={98} /><L k="soupape" x={60} y={184} /><L k="vase" x={180} y={184} /><L k="mano" x={300} y={184} />
  </>,
  melange: ({ c, L }) => <>
    <path class={c('chaud', 'pipe red')} d="M20 96h140" /><path class={c('froid', 'pipe blue')} d="M180 206v-90" /><g class={c('sortie')}><path class="pipe copperline" d="M200 96h110" /><path class="line" d="M318 96h24m-8-8l8 8-8 8" /></g>
    <g class={c('vanne')}><path class="china" d="M150 74l30 22-30 22zM210 74l-30 22 30 22zM158 126l22-30 22 30z" /><rect class="nut" x="160" y="34" width="40" height="28" rx="4" /><path class="line" d="M180 62v34" /></g>
    <L k="chaud" x={74} y={78} /><L k="froid" x={196} y={178} a="start" /><L k="vanne" x={180} y={24} /><L k="sortie" x={278} y={72} />
  </>,
  solaire: ({ c, L }) => <>
    <circle class="flame2" cx="36" cy="22" r="16" /><path class={c('capteur', 'glass')} d="M44 122l62-74 30 22-62 76z" /><path class="line" d="M66 118l42-50M80 128l42-50" />
    <path class={c('boucle', 'pipe thin red')} d="M124 62h96v84h22" /><path class={c('boucle', 'pipe thin blue')} d="M66 138v56h176v-18" />
    <g class={c('ballon')}><rect class="china" x="232" y="30" width="88" height="160" rx="20" /></g><path class="pipe thin copperline" d="M242 146h56v14h-48v16h48" /><path class={c('appoint', 'pipe thin red')} d="M318 62h-52v18h52" />
    <g class={c('pompe')}><circle class="brass" cx="150" cy="194" r="14" /><path class="line" d="M156 187l-12 7 12 7z" /></g>
    <L k="capteur" x={66} y={62} a="end" /><L k="boucle" x={170} y={50} /><L k="ballon" x={276} y={22} /><L k="appoint" x={276} y={104} /><L k="pompe" x={150} y={172} />
  </>,
  formes: ({ c, L }) => <>
    <path class={c('a90', tube)} d={bend(22, [24, 88], [24, 24], [92, 24])} /><path class={c('a45', tube)} d={bend(30, [132, 88], [132, 54], [172, 14])} />
    <path class={c('epin', tube)} d="M340 30h-76a20 20 0 0 0 0 40h76" />
    <path class={c('baio', tube)} d={bend(18, [14, 182], [56, 182], [98, 140], [140, 140])} /><path class={c('gend', tube)} d={bend(14, [170, 182], [214, 182], [258, 138], [302, 182], [346, 182])} />
    <L k="a90" x={62} y={72} /><L k="a45" x={170} y={72} /><L k="epin" x={290} y={98} /><L k="baio" x={78} y={212} /><L k="gend" x={258} y={212} />
  </>,
  outilsCintrage: ({ c, L }) => <>
    {grid}
    <path class={tube} d={bend(40, [14, 70], [86, 70], [160, 14])} /><g class={c('ressort')}>{[[34, 70, 0], [43, 70, 0], [52, 70, 0], [61, 70, -4], [70, 68, -12], [79, 65, -20], [88, 60, -28], [96, 55, -34], [103, 50, -36], [110, 45, -37], [117, 39, -37]].map(([x, y, r]) => <ellipse key={x} class="line" cx={x} cy={y} rx="4" ry="11" transform={`rotate(${r} ${x} ${y})`} />)}</g>
    <g class={c('pince')}><path class="rod" d="M262 42L204 78M262 42l70-22" /><circle class="nut" cx="262" cy="42" r="20" /></g><path class={tube} d="M218 14h44a28 28 0 0 1 28 28v34" /><path class={c('pince', 'line')} d="M262 32v-8M269 35l6-6M272 42h8" />
    <g class={c('arbalete')}><path class="rod" d="M88 180l58 14" /><rect class="nut" x="75" y="164" width="18" height="26" /><path class="brass" d="M58 166a26 26 0 0 1 52 0z" /><circle class="nut" cx="32" cy="146" r="8" /><circle class="nut" cx="136" cy="146" r="8" /></g><path class={tube} d={bend(30, [16, 178], [84, 128], [152, 178])} />
    <g class={c('etabli')}><path class="rod" d="M252 168l84-44M252 168v32M232 200h40" /><circle class="brass" cx="252" cy="162" r="24" /><circle class="nut" cx="294" cy="146" r="8" /></g><path class={tube} d="M196 130h56a32 32 0 0 1 32 32v28" />
    <L k="ressort" x={86} y={102} /><L k="pince" x={316} y={102} /><L k="arbalete" x={84} y={210} /><L k="etabli" x={292} y={212} />
  </>,
  cote90: ({ c, L }) => <>
    <path class="pipe big copperline" d={bend(70, [30, 60], [250, 60], [250, 206])} /><path class="dash" d="M30 60h240M250 40v166" />
    <path class={c('cote', 'line')} d="M30 22h220m-212-6l-8 6 8 6m204-12l8 6-8 6M30 16v30M250 16v22" />
    <g class={c('debut')}><path class="needle" d="M180 44v32" /></g><g class={c('rayon')}><path class="line" d="M180 130v-54M180 130h54" /><circle class="hot" cx="180" cy="130" r="5" /></g>
    <L k="cote" x={140} y={16} /><L k="debut" x={128} y={96} /><L k="rayon" x={180} y={154} />
  </>,
  geste90: ({ c, L }) => <>
    {grid}
    <path class={tube} d="M20 52h140" /><g class={c('e1')}><path class="needle" d="M92 42v20" /><path class="rod" d="M94 36l22-24" /></g>
    <path class={tube} d="M200 34h140" /><g class={c('e2')}><circle class="nut" cx="270" cy="64" r="22" /><path class="needle" d="M270 26v16" /><text class="small" x="270" y="68">0</text></g>
    <g class={c('e3')}><circle class="nut" cx="80" cy="166" r="18" /><path class="line" d="M128 134a52 52 0 0 1 2 46m-9-5l9 5 3-10" /></g><path class={tube} d="M18 142h62a24 24 0 0 1 24 24v36" />
    <path class={tube} d={bend(24, [204, 142], [304, 142], [304, 204])} /><path class={c('e4', 'glass')} d="M214 123h109v81h-12v-69h-97z" />
    <L k="e1" x={60} y={92} /><L k="e2" x={320} y={92} /><L k="e3" x={46} y={204} /><L k="e4" x={232} y={204} />
  </>,
  defauts: ({ c, L }) => <>
    <path class={c('bon', 'copper')} d="M14 60h44a46 46 0 0 1 46 46v60H82v-60a24 24 0 0 0-24-24H14z" />
    <path class={c('plat', 'copper')} d="M130 60h40q28 4 40 24 10 16 10 82h-22q0-52-2-66-4-14-18-18h-48z" />
    <path class={c('pli', 'copper')} d="M246 60h54l12 20 22 10v76h-22v-62l-10 2 2-12-10-12h-48z" /><path class={c('pli', 'line')} d="M304 92l8-12M310 96l10-8" />
    <path class="line" d="M88 40l8 8 14-18" /><path class={c('plat', 'line')} d="M206 30l16 16m0-16l-16 16" /><path class={c('pli', 'line')} d="M326 30l16 16m0-16l-16 16" />
    <L k="bon" x={60} y={196} /><L k="plat" x={184} y={196} /><L k="pli" x={300} y={196} />
  </>,
  coteBaio: ({ c, L }) => <>
    <path class="pipe big copperline" d={bend(40, [14, 170], [120, 170], [220, 70], [346, 70])} /><path class="dash" d="M14 170h330M120 170L220 70M120 70h226" />
    <path class={c('deport', 'line')} d="M320 88v78m-6-70l6-8 6 8m-12 62l6 8 6-8" /><path class={c('angle', 'line')} d="M168 170a48 48 0 0 0-14-34" />
    <path class={c('ecart', 'line')} d="M92 142L192 42m-90 84l-10 16 16-6m70-80l14-14-6 16" /><circle class={c('ecart', 'hot')} cx="120" cy="170" r="5" /><circle class={c('ecart', 'hot')} cx="220" cy="70" r="5" />
    <L k="deport" x={308} y={132} a="end" /><L k="angle" x={172} y={156} a="start" /><L k="ecart" x={130} y={78} a="end" />
  </>,
  gesteBaio: ({ c, L }) => <>
    {grid}
    <path class={tube} d="M20 48h140" /><path class={c('e1', 'needle')} d="M66 38v20M112 38v20" /><path class="dash" d="M20 48h140" />
    <path class={tube} d={bend(22, [200, 70], [250, 70], [312, 8])} /><g class={c('e2')}><circle class="nut" cx="243" cy="40" r="15" /><path class="needle" d="M276 36l14 14" /></g>
    <path class={tube} d={bend(22, [20, 134], [70, 134], [126, 190])} /><g class={c('e3')}><path class="line" d="M30 156a9 20 0 1 0 8-40m-2 10l2-10 10 2" /><path class="needle" d="M93 171l14-14" /></g>
    <path class={tube} d={bend(22, [196, 178], [238, 178], [284, 132], [346, 132])} /><g class={c('e4')}><circle class="nut" cx="292" cy="162" r="15" /><path class="dash" d="M240 178h106M196 132h86" /></g>
    <L k="e1" x={90} y={92} /><L k="e2" x={296} y={96} /><L k="e3" x={58} y={206} /><L k="e4" x={270} y={206} />
  </>,
  coteGendarme: ({ c, L }) => <>
    <path class="pipe big copperline" d={bend(28, [10, 164], [90, 164], [180, 74], [270, 164], [350, 164])} /><path class="dash" d="M10 164h340" />
    <g class={c('obstacle')}><circle class="glass" cx="180" cy="164" r="22" /><circle class="paper" cx="180" cy="164" r="15" /></g>
    <path class={c('milieu', 'hot')} d="M180 78l-8-14h16z" /><path class={c('cotes', 'hot')} d="M90 180l-8 14h16zM270 180l-8 14h16z" />
    <path class={c('hauteur', 'line')} d="M330 90v68m-6-60l6-8 6 8m-12 52l6 8 6-8M206 86h130" />
    <L k="hauteur" x={318} y={124} a="end" /><L k="obstacle" x={180} y={206} /><L k="milieu" x={180} y={52} /><L k="cotes" x={48} y={140} />
  </>,
  gesteGendarme: ({ c, L }) => <>
    {grid}
    <rect class="paper" x="14" y="12" width="152" height="62" rx="4" /><path class={c('e1', 'line')} d={bend(10, [24, 62], [54, 62], [90, 26], [126, 62], [156, 62])} /><circle class="glass" cx="90" cy="62" r="9" /><path class="dash" d="M20 62h140" />
    <path class={tube} d={bend(16, [214, 80], [270, 24], [326, 80])} /><g class={c('e2')}><circle class="nut" cx="270" cy="62" r="14" /><path class="needle" d="M270 20v20" /></g>
    <path class={tube} d={bend(14, [12, 176], [48, 176], [90, 134], [158, 202])} /><g class={c('e3')}><path class="dash" d="M12 176h156" /><path class="needle" d="M125 183l14-14" /></g>
    <path class={tube} d={bend(12, [194, 176], [228, 176], [270, 134], [312, 176], [348, 176])} /><g class={c('e4')}><circle class="glass" cx="270" cy="172" r="12" /><path class="dash" d="M194 176h154" /></g>
    <L k="e1" x={90} y={98} /><L k="e2" x={270} y={102} /><L k="e3" x={62} y={210} /><L k="e4" x={270} y={210} />
  </>,
  etanche: ({ c, L }) => <>
    {grid}
    <P n={0}><rect class="brass" x="16" y="34" width="44" height="36" /><rect class="brass" x="60" y="38" width="78" height="28" /><path class="line" d="M68 38v28M76 38v28M130 38v28" /><g class={c('filasse')}><path class="rod" d="M86 36l8 32M96 36l8 32M106 36l8 32M116 36l8 32" /><path class="line" d="M146 74q16-22 0-44m-1 11l1-11 11 3" /></g><L k="filasse" x={88} y={94} /></P>
    <P n={1}><rect class="brass" x="16" y="34" width="44" height="36" /><rect class="brass" x="60" y="38" width="78" height="28" /><path class={c('teflon', 'china')} d="M72 34h16l8 36H80zM92 34h16l8 36h-16zM112 34h14l8 36h-14z" /><g class={c('teflon')}><path class="line" d="M126 34l24-10" /><circle class="china" cx="154" cy="24" r="12" /><circle class="nut" cx="154" cy="24" r="4" /></g><L k="teflon" x={88} y={94} /></P>
    <P n={2}><path class="brass" d="M12 40h48v-8h12v44H60v-8H12zM168 40h-42V26h-22v56h22V68h42z" /><rect class={c('joint', 'hot')} x="82" y="34" width="10" height="40" rx="2" /><L k="joint" x={88} y={102} /></P>
    <P n={3}><path class="pipe big copperline" d="M10 48h160" /><path class="nut" d="M60 32h24v32H60zM94 32h24v32H94z" /><g class={c('cles')}><path class="rod" d="M72 62v34M106 34V8" /><path class="line" d="M118 20q14 4 20 16m-10-4l10 4 2-11" /></g><L k="cles" x={126} y={98} /></P>
  </>,
  sertir: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="pipe big grey" d="M12 52h150" /><path class="dash" d="M12 52h150" /><path class={c('e1', 'hot')} d="M84 62V16l22-8v46z" /><L k="e1" x={44} y={94} /></P>
    <P n={1}><path class="pipe big grey" d="M12 46h92" /><g class={c('e2')}><path class="brass" d="M98 38h24l8-6h12v28h-12l-8-6H98z" /><path class="rod" d="M146 24v44" /><path class="line" d="M158 30q12 16 0 32m0-11v11h10" /></g><L k="e2" x={70} y={94} /></P>
    <P n={2}><path class="brass" d="M104 32h44v28h-44z" /><path class="pipe big grey" d="M12 46h94" /><rect class="nut" x="74" y="30" width="36" height="32" rx="3" opacity=".8" /><g class={c('e3')}><circle class="hot" cx="102" cy="46" r="6" /><path class="line" d="M102 38V14" /></g><L k="e3" x={88} y={98} /></P>
    <P n={3}><path class="brass" d="M104 32h44v28h-44z" /><path class="pipe big grey" d="M12 46h94" /><path class="nut" d="M68 32h10l4 4h12l4-4h10v28H98l-4-4H82l-4 4H68z" /><path class={c('e4', 'brass')} d="M66 28V10h44v18l-12 0-4 4H82l-4-4zM66 64v16h44V64H98l-4-4H82l-4 4z" /><path class="line" d="M24 12v16m-5-6l5 6 5-6M24 80V66m-5 6l5-6 5 6" /><L k="e4" x={88} y={100} /></P>
  </>,
  glissement: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="pipe big red" d="M12 48h130" /><g class={c('e1')}><rect class="brass" x="62" y="32" width="30" height="32" rx="2" /><path class="line" d="M134 24H98m8-6l-8 6 8 6" /></g><L k="e1" x={88} y={94} /></P>
    <P n={1}><path class="hot" d="M12 38h74l20-8h20v36h-20l-20-8H12z" /><rect class="brass" x="30" y="32" width="30" height="32" rx="2" /><path class={c('e2', 'nut')} d="M100 42l12-6h14v24h-14l-12-6zM126 42h40v12h-40z" /><L k="e2" x={88} y={94} /></P>
    <P n={2}><path class="hot" d="M12 38h66l16-6h28v32H94l-16-6H12z" /><rect class="brass" x="30" y="32" width="30" height="32" rx="2" /><g class={c('e3')}><path class="nut" d="M96 40h34V26h12v44h-12V56H96z" /><path class="line" d="M172 48h-22m8-6l-8 6 8 6" /></g><L k="e3" x={88} y={98} /></P>
    <P n={3}><path class="hot" d="M12 38h72l10-3h34v26H94l-10-3H12z" /><path class="nut" d="M130 26h12v44h-12z" /><g class={c('e4')}><rect class="brass" x="96" y="30" width="33" height="36" rx="2" /><path class="line" d="M42 24h46m-8-6l8 6-8 6" /></g><L k="e4" x={88} y={98} /></P>
  </>,
  dudgeon: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="copper" d="M76 10h24v44H76z" /><g class={c('e1')}><path class="hot" d="M78 62h20l-10-22z" /><path class="rod" d="M88 64v10" /><circle class="flame2" cx="62" cy="70" r="3" /><circle class="flame2" cx="70" cy="62" r="3" /><circle class="flame2" cx="112" cy="68" r="3" /></g><L k="e1" x={88} y={96} /></P>
    <P n={1}><path class="pipe big copperline" d="M12 48h128" /><g class={c('e2')}><path class="brass" d="M58 28h34v40H58zM58 38H44v20h14z" /><path class="line" d="M70 28v40M130 24H98m8-6l-8 6 8 6" /></g><L k="e2" x={88} y={94} /></P>
    <P n={2}><path class={c('e3', 'copper')} d="M12 38h90l20-16v52l-20-16H12z" /><path class="brass" d="M44 28h34v40H44z" /><path class="nut" d="M108 48l34-26v52zM142 42h22v12h-22z" /><L k="e3" x={88} y={98} /></P>
    <P n={3}><path class="pipe copperline" d="M10 40h160" /><path class="brass" d="M70 24h24v32H70zM96 24h20v32H96z" /><g class={c('e4')}><path class="rod" d="M82 54v20h72" /><circle class="china" cx="154" cy="74" r="13" /><path class="needle" d="M154 74l6-7" /></g><L k="e4" x={62} y={100} /></P>
  </>,
  robinets: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="pipe" stroke="light-dark(#aab4d6,#8f9bcb)" d="M88 70V34q0-14 14-14h20q12 0 12 12v8" /><path class="china" d="M50 64h76v12H50z" /><g class={c('melangeur')}><circle class="pipe thin red" cx="56" cy="50" r="7" /><circle class="pipe thin blue" cx="118" cy="52" r="7" /></g><L k="melangeur" x={88} y={98} /></P>
    <P n={1}><path class="china" d="M62 78V38h36l52 8v14l-52-6v24z" /><path class="rod" d="M80 30l44-16" /><g class={c('mitigeur')}><path class="brass" d="M68 34h24v28H68z" /><path class="line" d="M68 44h24M68 54h24" /></g><L k="mitigeur" x={88} y={98} /></P>
    <P n={2}><rect class="china" x="36" y="36" width="104" height="24" rx="8" /><path class="pipe thin red" d="M56 36V16" /><path class="pipe thin blue" d="M120 36V16" /><path class="line" d="M88 60v14" /><g class={c('thermo')}><rect class="hot" x="18" y="34" width="28" height="28" rx="5" /><text class="small" x="32" y="52">38°</text></g><rect class="nut" x="132" y="34" width="28" height="28" rx="5" /><L k="thermo" x={88} y={98} /></P>
    <P n={3}><path class="china" d="M24 14h64q22 0 22 22v10H82v-4H24z" /><g class={c('mousseur')}><rect class="brass" x="80" y="48" width="32" height="14" rx="2" /><path class="line" d="M88 48v14M96 48v14M104 48v14" /></g><path class="dash cold" d="M88 68v16M96 68v16M104 68v16" /><L k="mousseur" x={88} y={102} /></P>
  </>,
  colliers: ({ c, L }) => <>
    {grid}
    <P n={0}><rect class="wall" x="10" y="12" width="160" height="62" /><path class={tube} d="M10 50h160" /><g class={c('hor')}><path class="nut" d="M34 40h10v20H34zM136 40h10v20h-10z" /><path class="line" d="M39 28h102m-94-6l-8 6 8 6m86-12l8 6-8 6" /></g><L k="hor" x={90} y={94} /></P>
    <P n={1}><rect class="wall" x="10" y="8" width="160" height="70" /><path class={tube} d="M60 8v70" /><g class={c('ver')}><path class="nut" d="M50 16h20v8H50zM50 62h20v8H50z" /><path class="line" d="M88 20v46m-6-38l6-8 6 8M82 58l6 8 6-8" /></g><L k="ver" x={90} y={94} /></P>
    <P n={2}><rect class="wall" x="10" y="12" width="26" height="70" /><path class="rod" d="M36 46h24" /><circle class="nut" cx="88" cy="46" r="32" /><circle class={c('bague', 'screen')} cx="88" cy="46" r="26" /><circle class="copper" cx="88" cy="46" r="19" /><circle class="paper" cx="88" cy="46" r="14" /><L k="bague" x={96} y={100} /></P>
    <P n={3}><path class="pipe thin copperline" d="M10 46h160" /><g class={c('isolant')}><rect class="zone-2" x="38" y="24" width="104" height="44" rx="12" /><path class="dash" d="M38 46h104" /></g><L k="isolant" x={90} y={98} /></P>
  </>,
  chevilles: ({ c, L }) => <>
    {grid}
    <P n={0}><rect class="wall" x="70" y="10" width="100" height="72" /><path class="paper" d="M70 38h66v16H70z" /><g class={c('trou')}>{[[58, 60], [50, 70], [62, 72], [44, 62], [54, 50]].map(([x, y]) => <circle key={`${x}${y}`} class="flame2" cx={x} cy={y} r="3.5" />)}<path class="line" d="M118 46H24m9-7l-9 7 9 7" /></g><L k="trou" x={90} y={98} /></P>
    <P n={1}><rect class="wall" x="70" y="10" width="100" height="72" /><path class="paper" d="M70 38h66v16H70z" /><g class={c('beton')}><path class="brass" d="M72 40h34l24-4v20l-24-4H72z" /><path class="rod" d="M30 46h86" /></g><rect class="nut" x="24" y="34" width="10" height="24" /><L k="beton" x={90} y={98} /></P>
    <P n={2}><rect class="zone-1" x="70" y="10" width="100" height="70" /><path class="paper" d="M80 16h36v24H80zM124 16h36v24h-36zM80 50h36v24H80zM124 50h36v24h-36z" /><path class={c('brique', 'flame2')} d="M70 36h8q4-12 20-10 14 0 16 10h10q6-8 18-8 12 2 10 17 2 17-14 17-10 0-14-8h-10q-4 10-18 10-14 0-18-10h-8z" /><path class="rod" d="M30 45h100" /><rect class="nut" x="24" y="33" width="10" height="24" /><L k="brique" x={90} y={98} /></P>
    <P n={3}><rect class="china" x="74" y="6" width="16" height="74" /><path class="rod" d="M30 44h106" /><rect class="nut" x="24" y="32" width="10" height="24" /><path class={c('plaque', 'brass')} d="M92 40l16-26 8 4-10 22 30 4-30 4 10 22-8 4-16-26z" /><L k="plaque" x={90} y={100} /></P>
  </>,
  porter: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('mauvais')}><circle class="hot" cx="62" cy="36" r="10" /><path class="needle" d="M70 42q28-14 40 4l2 32M78 42l-8 24M110 78h10" /></g><rect class="wood" x="40" y="62" width="34" height="18" /><path class="line" d="M142 20l16 16m0-16l-16 16" /><L k="mauvais" x={90} y={98} /></P>
    <P n={1}><g class={c('bon')}><circle class="hot" cx="82" cy="18" r="10" /><path class="needle" d="M84 30l8 30-24 2 8 16h12M85 38l-12 14" /></g><rect class="wood" x="38" y="42" width="34" height="18" /><path class="line" d="M140 28l8 8 14-18" /><L k="bon" x={90} y={98} /></P>
    <P n={2}><rect class="wall" x="120" y="6" width="50" height="74" /><path class="line" d="M10 80h160" /><g class={c('echelle')}><path class="needle" d="M102 80L120 4" /><path class="line" d="M102 90h18m-18-5v10m18-10v10" /></g><path class="line" d="M140 12v62m-5-54l5-8 5 8m-10 46l5 8 5-8" /><L k="echelle" x={10} y={102} a="start" /></P>
    <P n={3}><path class="line" d="M50 70V14h80v56M50 42h80M50 70l80-28M50 14V4h80v10" /><rect class="wood" x="46" y="40" width="88" height="6" /><g class={c('roues')}><circle class="nut" cx="50" cy="76" r="7" /><circle class="nut" cx="130" cy="76" r="7" /><path class="hot" d="M56 66h12v6H56zM112 66h12v6h-12z" /></g><L k="roues" x={90} y={102} /></P>
  </>,
  cles: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('plate')}><path class="nut" d="M56 40h94v14H56l-10 10H30l-8-8 14-3V41l-14-3 8-8h16z" /></g><L k="plate" x={90} y={94} /></P>
    <P n={1}><g class={c('molette')}><path class="nut" d="M64 40h88v14H62l-10 14H38l-12-10h22V46H26V34l14-10h12z" /><rect class="brass" x="52" y="44" width="16" height="10" rx="2" /></g><L k="molette" x={90} y={94} /></P>
    <P n={2}><g class={c('griffe')}><path class="hot" d="M62 40h94v14H62z" /><path class="nut" d="M62 62H26V48h24V36H26V20h10v6h26z" /><path class="line" d="M28 36l4 4 4-4 4 4 4-4M28 48l4-4 4 4 4-4 4 4" /></g><L k="griffe" x={90} y={98} /></P>
    <P n={3}><g class={c('multiprise')}><path class="nut" d="M74 44L44 26 24 34l4 6 16-4 22 18zM74 50L44 60l-18-6 2-6 14 4 24-12z" /><path class="rod" d="M72 46q50-2 84-26M72 48q50 2 84 26" /><circle class="brass" cx="72" cy="47" r="7" /></g><L k="multiprise" x={90} y={98} /></P>
  </>,
  plan: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('dessus')}><path class="needle" d="M40 14h100v64h-40M84 78H40V14M90 14v26M90 54v24" /><path class="line" d="M84 78a16 16 0 0 1 16-16v16" /><circle class="china" cx="124" cy="28" r="7" /></g><L k="dessus" x={90} y={98} /></P>
    <P n={1}><g class={c('coupe')}><path class="needle" d="M44 78V38L90 10l46 28v40zM44 40h92" /><path class="line" d="M90 46v26m-5-18l5-8 5 8m-10 10l5 8 5-8" /></g><L k="coupe" x={90} y={98} /></P>
    <P n={2}><g class={c('facade')}><path class="hot" d="M36 36L90 6l54 30z" /><path class="china" d="M44 36h92v42H44z" /><path class="glass" d="M54 46h20v16H54zM106 46h20v16h-20z" /><path class="wood" d="M82 48h16v30H82z" /></g><L k="facade" x={90} y={98} /></P>
    <P n={3}><path class="line" d="M28 8h124v72H28z" /><path class="dash" d="M40 20h60v30H40z" /><g class={c('cartouche')}><path class="paper" d="M96 54h56v26H96z" /><path class="line" d="M102 62h30M102 71h40" /></g><L k="cartouche" x={90} y={98} /></P>
  </>,
  reseaux: ({ c, L }) => <>
    <path class="line" d="M120 8v204M240 8v204" opacity=".35" />
    <g class={c('mono')}><path class="pipe thin copperline" d="M14 190V46h40M78 46h28v56H78M54 102H30v56h24M78 158h28v32H14" /></g>
    {[46, 102, 158].map(y => <rect key={y} class="china" x="50" y={y - 15} width="32" height="30" rx="3" />)}
    <g class={c('bi')}><path class="pipe thin red" d="M138 190V36h34M138 92h34M138 148h34" /><path class="pipe thin blue" d="M224 190V56h-28M224 112h-28M224 168h-28" /></g>
    {[46, 102, 158].map(y => <rect key={y} class="china" x="166" y={y - 15} width="34" height="30" rx="3" />)}
    <g class={c('pieuvre')}><path class="pipe thin red" d="M258 168V24h34M270 168V76h24M282 168v-40h12" /><path class="pipe thin blue" d="M352 168V40h-28M340 168V92h-16M328 168v-24h-8" /><rect class="brass" x="250" y="164" width="40" height="16" rx="3" /><rect class="brass" x="320" y="164" width="38" height="16" rx="3" /></g>
    {[32, 84, 136].map(y => <rect key={y} class="china" x="288" y={y - 14} width="32" height="28" rx="3" />)}
    <L k="mono" x={62} y={212} /><L k="bi" x={180} y={212} /><L k="pieuvre" x={302} y={200} />
  </>,
  gaz: ({ c, L }) => <>
    {[10, 186].map(x => <path key={x} class="line" d={`M${x} 22h164v150H${x}z`} />)}
    <g class={c('naturel')}><path class="flame2" d="M12 24h160v34q-20 12-40 0t-40 0-40 0-40 0z" opacity=".85" /><path class="line" d="M90 132V84m-7 9l7-9 7 9" /></g>
    <g class={c('propane')}><path class="flame2" d="M188 170h160v-34q-20-12-40 0t-40 0-40 0-40 0z" opacity=".85" /><path class="line" d="M268 62v48m-7-9l7 9 7-9" /></g>
    <rect class="nut" x="82" y="134" width="16" height="36" rx="3" /><rect class="nut" x="260" y="28" width="16" height="30" rx="3" />
    <L k="naturel" x={92} y={196} /><L k="propane" x={268} y={196} />
  </>,
  bornes: ({ c, L }) => <>
    <rect class="china" x="20" y="18" width="320" height="76" rx="8" />
    {[[52, '#L'], [94, '#N'], [136, ''], [206, '1'], [240, '2'], [294, 'S']].map(([x, n]) => <g key={x}><rect class="nut" x={Number(x) - 14} y="52" width="28" height="30" rx="3" /><circle class="paper" cx={x} cy="67" r="6" /><text class="small" x={x} y="42">{String(n).replace('#', '')}</text></g>)}
    <path class="line" d="M136 22v8m-10 0h20m-16 5h12m-8 5h4" />
    <path class={c('phase', 'pipe thin red')} d="M52 82v94" /><path class={c('neutre', 'pipe thin blue')} d="M94 82v94" /><path class={c('terre', 'pipe thin green')} d="M136 82v94" /><path class={c('terre', 'dash yellow')} d="M136 82v94" />
    <g class={c('thermostat')}><path class="line" d="M206 82v40h6M240 82v40h-6" /><rect class="glass" x="204" y="116" width="38" height="38" rx="5" /><path class="line" d="M212 140l18-10" /></g><g class={c('sonde')}><path class="line" d="M290 82v56M298 82v56" /><circle class="hot" cx="294" cy="144" r="9" /></g>
    <L k="phase" x={46} y={200} /><L k="neutre" x={94} y={214} /><L k="terre" x={140} y={200} /><L k="thermostat" x={222} y={176} /><L k="sonde" x={304} y={176} />
  </>,
  poele: ({ c, L }) => <>
    <path class="needle" d="M40 204V104L180 34l140 70v100z" /><path class={c('air', 'line cold')} d="M8 184h92m-10-7l10 7-10 7" />
    <path class="pipe big grey" d="M222 150V16" /><path class={c('sortie', 'line')} d="M242 36h34m-34-22h34M262 16v18" /><path class="dash" d="M180 34h80" />
    <rect class="nut" x="192" y="148" width="60" height="52" rx="5" /><rect class="glass" x="202" y="160" width="40" height="24" rx="2" /><path class="flame2" d="M222 182c-10-8-6-14 0-20 6 6 10 12 0 20z" />
    <rect class="wood" x="120" y="112" width="26" height="92" /><path class={c('distance', 'line')} d="M148 134h62m-54-6l-8 6 8 6m46-12l8 6-8 6" />
    <L k="sortie" x={284} y={30} a="start" /><L k="distance" x={178} y={124} /><L k="air" x={48} y={172} a="start" />
  </>,
  cuisine: ({ c, L }) => <>
    <path class="china" d="M20 26h130v50q0 8-8 8H34q-8 0-8-8V26z" /><path class="line" d="M84 26V8h24v8" />
    <g class={c('siphon')}><path class="pipe thin grey" d="M84 84v52q0 20 18 20t18-20v-12h40V76" /><path class="pipe thin grey" d="M120 124h48" /></g><path class="pipe grey" d="M164 124h14v84" />
    <path class={c('tuyau', 'rod')} d="M200 152h-12V66q0-12-14-12t-14 12v12" />
    <rect class="china" x="200" y="62" width="130" height="140" rx="6" /><circle class="glass" cx="265" cy="140" r="36" /><path class="line" d="M214 82h40" /><circle class="nut" cx="310" cy="82" r="6" />
    <g class={c('robinet')}><path class="pipe thin blue" d="M350 30h-60v32" /><rect class="brass" x="310" y="20" width="22" height="18" rx="3" /></g>
    <L k="siphon" x={74} y={178} /><L k="tuyau" x={160} y={42} a="start" /><L k="robinet" x={352} y={14} a="end" />
  </>,
  relevage: ({ c, L }) => <>
    <rect class="wood" x="0" y="66" width="360" height="154" opacity=".45" /><path class="line" d="M0 66h360" /><path class="paper" d="M60 86h130v120H60z" /><path class="glass" d="M60 150h130v56H60z" />
    <path class="pipe grey" d="M0 104h62" /><g class={c('pompe')}><rect class="nut" x="130" y="164" width="44" height="40" rx="6" /><path class="line" d="M145 176l16 8-16 8z" /></g>
    <path class="pipe thin grey" d="M152 164V36h150v28" /><path class={c('egout', 'pipe big grey')} d="M262 78h98" /><path class={c('clapet', 'brass')} d="M138 102h28v20h-28z" /><path class="line" d="M144 118l16-6" />
    <g class={c('flotteur')}><path class="line" d="M84 100v40" /><circle class="hot" cx="84" cy="150" r="11" /></g><path class={c('event', 'pipe thin grey')} d="M106 86V10" />
    <L k="pompe" x={204} y={188} a="start" /><L k="clapet" x={204} y={118} a="start" /><L k="flotteur" x={84} y={184} /><L k="event" x={94} y={26} a="end" /><L k="egout" x={304} y={110} />
  </>,
  surpresseur: ({ c, L }) => <>
    <rect class="wood" x="0" y="128" width="360" height="92" opacity=".45" /><path class="paper" d="M34 120h50v92H34z" /><path class="glass" d="M34 182h50v30H34z" /><path class="pipe thin blue" d="M59 198V92h74" /><path class="pipe thin blue" d="M160 92h170" /><g class={c('puits')}><path class="line" d="M100 92v90m-6-82l6-8 6 8m-12 74l6 8 6-8" /></g>
    <g class={c('pompe')}><rect class="nut" x="126" y="72" width="46" height="40" rx="6" /><path class="line" d="M141 84l16 8-16 8z" /></g><g class={c('pressostat')}><path class="line" d="M198 90V62" /><rect class="china" x="182" y="34" width="32" height="28" rx="4" /><path class="line" d="M190 54l14-10" /></g>
    <g class={c('reservoir')}><path class="line" d="M276 90v-8" /><rect class="china" x="240" y="8" width="72" height="74" rx="22" /><path class="glass" d="M242 50q34-22 68 0v10q0 20-20 20h-28q-20 0-20-20z" /></g>
    <L k="puits" x={114} y={152} a="start" /><L k="pompe" x={142} y={60} /><L k="pressostat" x={198} y={26} /><L k="reservoir" x={286} y={114} />
  </>,
  adoucisseur: ({ c, L }) => <>
    <path class="pipe thin blue" d="M6 46h100M174 46h180" /><path class={c('bypass', 'pipe thin blue')} d="M76 46V16h132v30" /><path class={c('bypass', 'brass')} d="M130 6l22 20V6l-22 20z" />
    <rect class="nut" x="102" y="36" width="76" height="26" rx="5" /><g class={c('resine')}><rect class="china" x="112" y="62" width="56" height="132" rx="18" />{[0, 1, 2, 3, 4].flatMap(y => [0, 1, 2].map(x => <circle key={`${x}${y}`} class="flame2" cx={125 + x * 15} cy={98 + y * 19} r="6" />))}</g>
    <g class={c('sel')}><path class="line" d="M178 56h40v40" /><path class="china" d="M196 96h84v98h-84z" /><path class="glass" d="M198 150h80v42h-80z" /><path class="paper" d="M204 190l34-32 34 32z" /></g><rect class={c('filtre', 'brass')} x="26" y="34" width="26" height="50" rx="4" />
    <L k="bypass" x={216} y={16} a="start" /><L k="resine" x={140} y={212} /><L k="sel" x={238} y={212} /><L k="filtre" x={40} y={104} />
  </>,
  doubleFlux: ({ c, L }) => <>
    <path class={c('neuf', 'pipe blue')} d="M8 40h110l124 124h40" /><path class={c('sale', 'pipe red')} d="M352 40H242L118 164H78" /><path class="line" d="M262 164h86m-9-7l9 7-9 7M98 164H12m9-7l-9 7 9 7" />
    <path class={c('echangeur', 'china')} d="M180 42l60 60-60 60-60-60z" opacity=".8" /><path class="line" d="M140 82l60 60M160 62l60 60M220 82l-60 60M200 62l-60 60" />
    <g class={c('filtre')}><path class="brass" d="M62 26h14v28H62zM284 26h14v28h-14z" /></g><g class={c('condensats')}><path class="line" d="M180 164v16q0 12 9 12t9-12v-4h10v32" /></g>
    <L k="neuf" x={10} y={22} a="start" /><L k="sale" x={350} y={22} a="end" /><L k="echangeur" x={180} y={34} /><L k="filtre" x={70} y={76} /><L k="condensats" x={216} y={206} a="start" />
  </>,
  batiSupport: ({ c, L }) => <>
    <rect class="wood" x="0" y="200" width="360" height="20" /><g class={c('cadre')}><path class="needle" d="M70 200V24h104v176M70 130h104" /><path class="nut" d="M58 194h26v8H58zM162 194h26v8h-26z" /></g>
    <g class={c('reservoir')}><rect class="glass" x="82" y="44" width="80" height="62" rx="6" /></g><rect class="china" x="190" y="10" width="12" height="190" /><rect class={c('plaque', 'hot')} x="202" y="58" width="8" height="30" rx="2" />
    <path class={c('cuvette', 'china')} d="M204 132h112q0 40-40 44h-44q-20 0-28-14z" /><path class="pipe grey" d="M204 156h-82v44" /><path class={c('hauteur', 'line')} d="M334 130v68m-6-60l6-8 6 8m-12 52l6 8 6-8" />
    <L k="cadre" x={62} y={18} a="start" /><L k="reservoir" x={122} y={80} /><L k="plaque" x={218} y={76} a="start" /><L k="cuvette" x={256} y={124} /><L k="hauteur" x={324} y={194} a="end" />
  </>,
  baignoire: ({ c, L }) => <>
    <rect class="wood" x="0" y="204" width="360" height="16" /><rect class="wall" x="0" y="0" width="24" height="204" /><path class="china" d="M26 62h300v12h-10l-14 74q-4 16-20 16H74q-18 0-22-16L38 74H26z" /><path class="glass" d="M44 92h264l-12 54q-4 10-16 10H76q-14 0-18-10z" />
    <path class={c('joint', 'seal')} d="M26 44v18" /><g class={c('tropplein')}><circle class="brass" cx="300" cy="84" r="6" /><path class="line" d="M306 86h28v88h-52" /></g><rect class={c('bonde', 'brass')} x="256" y="156" width="24" height="12" rx="2" />
    <path class={c('siphon', 'pipe thin grey')} d="M268 168v16q0 12-12 12t-12-12v-4H24" /><rect class={c('trappe', 'line')} x="222" y="172" width="70" height="30" /><path class="nut" d="M80 164h10v40H80zM180 164h10v40h-10z" />
    <L k="joint" x={36} y={40} a="start" /><L k="tropplein" x={290} y={52} /><L k="bonde" x={240} y={144} /><L k="siphon" x={136} y={170} /><L k="trappe" x={352} y={198} a="end" />
  </>,
  filetages: ({ c, L }) => <>
    <g class={c('male')}><rect class="brass" x="14" y="62" width="60" height="76" /><rect class="brass" x="74" y="72" width="84" height="56" /><path class="line" d="M88 72l6 56M102 72l6 56M116 72l6 56M130 72l6 56M144 72l6 56" /></g>
    <g class={c('femelle')}><rect class="brass" x="206" y="52" width="140" height="96" /><rect class="paper" x="208" y="72" width="90" height="56" /><path class="line" d="M214 72l6 56M228 72l6 56M242 72l6 56M256 72l6 56M270 72l6 56M284 72l6 56" /></g>
    <path class="line" d="M166 100h30m-9-8l9 8-9 8" /><L k="male" x={86} y={180} always /><L k="femelle" x={276} y={180} always />
  </>,
  prepaCuivre: ({ c, L }) => <>
    {grid}
    <P n={0}><path class={tube} d="M10 46h160" /><g class={c('e1')}><path class="nut" d="M66 14h48v12H78v40h36v12H66z" /><circle class="brass" cx="98" cy="28" r="9" /><path class="rod" d="M114 72h34" /></g><L k="e1" x={90} y={98} /></P>
    <P n={1}><path class={tube} d="M10 46h90" /><g class={c('e2')}><path class="hot" d="M92 36l24 10-24 10z" /><path class="rod" d="M116 46h44" /><path class="line" d="M134 28q14 18 0 36m0-11v11h10" /></g><L k="e2" x={90} y={98} /></P>
    <P n={2}><path class={tube} d="M10 46h150" /><g class={c('e3')}><rect class="wood" x="92" y="30" width="48" height="32" rx="6" /><path class="line" d="M88 20h56m-48-6l-8 6 8 6m40-12l8 6-8 6" /></g><L k="e3" x={90} y={98} /></P>
    <P n={3}><path class={tube} d="M10 46h110" /><g class={c('e4')}><rect class="zone-2" x="78" y="38" width="42" height="16" /><path class="brass" d="M104 32h16v28h-16z" opacity="0" /><path class="wood" d="M92 26h16v12H92z" /><path class="rod" d="M100 24l34-16" /></g><L k="e4" x={90} y={98} /></P>
  </>,
  epi: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('lunettes')}><path class="glass" d="M30 34h52v16q0 16-18 16H48q-18 0-18-16zM98 34h52v16q0 16-18 16h-16q-18 0-18-16z" /><path class="line" d="M82 40q8-6 16 0M30 38L16 30M150 38l14-8" /></g><L k="lunettes" x={90} y={98} /></P>
    <P n={1}><g class={c('gants')}><path class="hot" d="M62 76V46l-16-12q-4-10 8-8l14 8V16q0-6 6-6t6 6v-4q0-6 6-6t6 6v4q0-6 6-6t6 6v6q0-5 6-5t6 5v34q0 12-8 20z" /><path class="line" d="M62 64h46M80 16v20M92 16v20M104 18v18" /></g><L k="gants" x={90} y={98} /></P>
    <P n={2}><g class={c('chaussures')}><path class="nut" d="M50 12h34v28q10 10 36 12 16 2 16 18H50z" /><path class="brass" d="M116 51q20 2 20 19h-28q0-12 8-19z" /><path class="needle" d="M48 74h90" /></g><L k="chaussures" x={90} y={100} /></P>
    <P n={3}><g class={c('casque')}><path class="flame2" d="M44 58q0-42 46-42t46 42z" stroke="var(--ink)" stroke-width="2" /><path class="line" d="M78 18v28M102 18v28" /><path class="needle" d="M34 60h112" /></g><L k="casque" x={90} y={96} /></P>
  </>,
  pluie: ({ c, L }) => <>
    <rect class="wood" x="0" y="112" width="360" height="108" opacity=".45" /><path class="line" d="M0 112h360" />
    <path class="hot" d="M6 48L70 10l64 38z" /><path class="china" d="M18 48h104v64H18z" />
    <path class="pipe thin grey" d="M136 46v100h44" /><rect class={c('filtre', 'brass')} x="124" y="66" width="24" height="34" rx="4" />
    <g class={c('cuve')}><rect class="paper" x="176" y="128" width="130" height="82" rx="10" /><path class="glass" d="M178 166h126v34q0 8-8 8H186q-8 0-8-8z" /></g>
    <g class={c('garde')}><path class="pipe thin blue" d="M250 62v44" /><path class="nut" d="M236 128l6-12h16l6 12z" /><path class="line cold" d="M250 110v4" /></g>
    <path class="pipe thin green" d="M290 196V76h34v10" /><rect class="brass" x="316" y="72" width="18" height="12" rx="2" />
    <g class={c('plaque')}><rect class="china" x="304" y="22" width="46" height="36" rx="4" /><path class="glass" d="M319 30h16l-3 20h-10z" /><path class="pipe thin red" d="M310 54l34-28" stroke-width="4" style="stroke-width:4" /></g>
    <L k="filtre" x={166} y={88} a="start" /><L k="cuve" x={212} y={192} /><L k="garde" x={240} y={54} /><L k="plaque" x={352} y={16} a="end" />
  </>,
  autresEaux: ({ c, L }) => <>
    <path class="line" d="M120 8v204M240 8v204" opacity=".35" />
    <g class={c('forage')}><rect class="wood" x="8" y="70" width="104" height="108" opacity=".6" /><path class="paper" d="M44 58h32v118H44z" /><path class="glass" d="M44 128h32v48H44z" /><path class="pipe thin blue" d="M60 150V34h46" /><rect class="nut" x="51" y="140" width="18" height="30" rx="4" /></g>
    <g class={c('air')}><rect class="hot" x="136" y="84" width="88" height="48" rx="22" /><path class="rod" d="M154 132v14M206 132v14" /><path class="line" d="M180 84V66" /><circle class="china" cx="180" cy="50" r="17" /><path class="needle" d="M180 50l8-8" /></g><g class={c('air')}><rect class="brass" x="174" y="132" width="12" height="10" /><path class="glass" d="M180 148q10 14 0 18-10-4 0-18z" /></g>
    <g class={c('ria')}><circle class="hot" cx="300" cy="90" r="42" /><circle class="paper" cx="300" cy="90" r="32" /><path class="pipe thin red" d="M300 90m-23 0a23 23 0 1 1 46 0a23 23 0 1 1-46 0M322 96v62" /><circle class="nut" cx="300" cy="90" r="9" /><path class="brass" d="M316 156h12l4 20h-20z" /></g>
    <L k="forage" x={60} y={202} /><L k="air" x={180} y={202} /><L k="ria" x={300} y={202} />
  </>,
  energies: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="pipe thin yellow" d="M8 72h76V58" /><g class={c('gaz')}><rect class="china" x="58" y="8" width="52" height="52" rx="6" /><path class="flame2" d="M84 52c-16-10-10-20 0-32 10 12 16 22 0 32z" /></g><L k="gaz" x={90} y={98} /></P>
    <P n={1}><g class={c('fioul')}><rect class="nut" x="14" y="22" width="70" height="50" rx="10" /><path class="hot" d="M49 32q18 22 0 28-18-6 0-28z" /><path class="line" d="M84 62h34" /><rect class="china" x="118" y="18" width="46" height="56" rx="5" /><rect class="brass" x="106" y="52" width="16" height="16" rx="2" /></g><L k="fioul" x={90} y={98} /></P>
    <P n={2}><g class={c('bois')}><rect class="wood" x="18" y="52" width="62" height="18" rx="9" stroke="var(--ink)" stroke-width="2" /><rect class="wood" x="26" y="34" width="62" height="18" rx="9" stroke="var(--ink)" stroke-width="2" /><circle class="paper" cx="79" cy="43" r="6" /><circle class="paper" cx="71" cy="61" r="6" />{[[112, 66], [126, 66], [140, 66], [154, 66], [119, 54], [133, 54], [147, 54], [126, 42], [140, 42]].map(([x, y]) => <rect key={`${x}${y}`} class="brass" x={x! - 6} y={y! - 4} width="12" height="8" rx="3" />)}</g><L k="bois" x={90} y={98} /></P>
    <P n={3}><g class={c('elec')}><path class="flame2" d="M36 8L18 42h14l-8 28 28-38H36z" stroke="var(--ink)" stroke-width="2" /><rect class="china" x="80" y="18" width="84" height="54" rx="6" /><circle class="glass" cx="108" cy="45" r="20" /><path class="line" d="M108 30v30M93 45h30M140 32h16M140 45h16M140 58h16" /></g><L k="elec" x={90} y={98} /></P>
  </>,
  rendement: ({ c, L }) => <>
    <path class="line" d="M8 110h344" opacity=".35" />
    {[30, 138].map(y => <g key={y}><path class="flame2" d={`M34 ${y}l-16 30h12l-6 24 24-34H34z`} stroke="var(--ink)" stroke-width="2" /><path class="line" d={`M62 ${y + 26}h26m-9-7l9 7-9 7M178 ${y + 26}h26m-9-7l9 7-9 7`} /></g>)}
    <g class={c('radiateur')}><rect class="china" x="100" y="28" width="66" height="56" rx="5" /><path class="line" d="M116 36v40M133 36v40M150 36v40" /><rect class="hot" x="216" y="42" width="30" height="30" rx="5" /></g>
    <g class={c('pac')}><rect class="china" x="100" y="136" width="66" height="56" rx="5" /><circle class="glass" cx="133" cy="164" r="21" /><path class="line" d="M133 148v32M117 164h32" />{[216, 254, 292].map(x => <rect key={x} class="hot" x={x} y="150" width="30" height="30" rx="5" />)}</g>
    <L k="radiateur" x={300} y={62} /><L k="pac" x={268} y={206} />
  </>,
  condensation: ({ c, L }) => <>
    <path class="pipe big grey" d="M262 60V4" /><rect class="china" x="70" y="42" width="214" height="118" rx="10" />
    <path class="flame2" d="M100 148c-18-14-12-28 0-46 12 18 18 32 0 46z" />
    <path class="pipe thin red" d="M20 74h110v60h24V74h22" /><g class={c('retour')}><path class="pipe thin blue" d="M350 134H246V74h-24v60h-24V74h-24" /><path class="line cold" d="M344 116h-34m9-7l-9 7 9 7" /></g>
    <g class={c('vapeur')}>{[[210, 52], [234, 52], [262, 88], [262, 112]].map(([x, y]) => <path key={`${x}${y}`} class="glass" d={`M${x} ${y! - 6}q9 13 0 17-9-4 0-17z`} />)}</g>
    <g class={c('condensats')}><path class="pipe thin grey" d="M224 160v34h-60v22" /></g>
    <L k="vapeur" x={160} y={34} /><L k="retour" x={356} y={180} a="end" /><L k="condensats" x={154} y={196} a="end" />
  </>,
  eauElec: ({ c, L }) => <>
    <g class={c('tension')}><path class="china" d="M20 16h84v104H20z" /><path class="glass" d="M20 34h84v86H20z" /><path class="line" d="M118 36v82m-6-74l6-8 6 8m-12 66l6 8 6-8" /></g>
    <path class="pipe big blue" d="M62 120v44h66M200 164h62" /><g class={c('resistance')}><path class="pipe thin blue" d="M126 164h76" /><path class="nut" d="M128 150h72l-10 9h-52zM128 178h72l-10-9h-52z" /></g>
    <g class={c('intensite')}><path class="line" d="M206 138h44m-9-7l9 7-9 7" /></g>
    <g class={c('puissance')}><circle class="brass" cx="304" cy="158" r="32" /><path class="line" d="M304 126v64M272 158h64M281 135l46 46M327 135l-46 46" /><circle class="nut" cx="304" cy="158" r="7" /></g>
    <L k="tension" x={134} y={74} a="start" /><L k="resistance" x={164} y={202} /><L k="intensite" x={218} y={124} /><L k="puissance" x={304} y={212} />
  </>,
  triangle: ({ c, L }) => <>
    <path class="china" d="M120 18L214 198H26z" /><path class="line" d="M73 108h94M120 108v90" />
    <text class={c('p', 'label')} x="120" y="88" text-anchor="middle" style="font-size:34px">P</text><text class={c('u', 'label')} x="86" y="168" text-anchor="middle" style="font-size:34px">U</text><text class={c('i', 'label')} x="154" y="168" text-anchor="middle" style="font-size:34px">I</text>
    <L k="p" x={226} y={60} a="start" /><L k="u" x={226} y={112} a="start" /><L k="i" x={226} y={164} a="start" />
  </>,
  courants: ({ c, L }) => <>
    <path class="line" d="M180 8v204" opacity=".35" />
    <g class={c('alternatif')}><rect class="china" x="58" y="12" width="64" height="64" rx="10" /><circle class="paper" cx="90" cy="44" r="23" /><circle class="screen" cx="81" cy="46" r="3.5" /><circle class="screen" cx="99" cy="46" r="3.5" /><circle class="screen" cx="90" cy="32" r="3" /><path class="needle" d="M16 138q18-64 37 0t37 0 37 0 37 0" /></g><path class="line" d="M12 138h156M192 138h156" opacity=".5" />
    <g class={c('continu')}><rect class="brass" x="232" y="24" width="66" height="40" rx="5" /><rect class="nut" x="298" y="36" width="8" height="16" /><path class="line" d="M276 44h12m-6-6v12M240 44h12" /><path class="needle" d="M196 112h148" /></g>
    <L k="alternatif" x={90} y={204} /><L k="continu" x={270} y={204} />
  </>,
  pacTaille: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="china" d="M56 78V38l34-26 34 26v40z" /><g class={c('pertes')}><path class="hot" d="M84 58h12v20H84z" opacity="0" /><path class="line" d="M60 24L44 10m2 11l-2-11 11 1M120 24l16-14m-2 11l2-11-11 1M50 58H24m9-7l-9 7 9 7M130 58h26m-9-7l9 7-9 7" /></g><circle class="hot" cx="90" cy="54" r="11" /><L k="pertes" x={90} y={98} /></P>
    <P n={1}><path class="line" d="M16 78h150M16 78V10" /><g class={c('cycles')}><path class="needle" d="M20 72h8V24h10v48h12V24h10v48h12V24h10v48h12V24h10v48h12V24h10v48h12V24h10v48" /></g><L k="cycles" x={90} y={98} /></P>
    <P n={2}><rect class="nut" x="10" y="32" width="38" height="38" rx="5" /><circle class="paper" cx="29" cy="51" r="12" /><path class="pipe thin red" d="M48 42h80" /><path class="pipe thin blue" d="M48 62h80" /><g class={c('tampon')}><rect class="china" x="68" y="8" width="42" height="72" rx="14" /><path class="glass" d="M69 26h40v40q0 13-13 13H82q-13 0-13-13z" /></g><rect class="china" x="128" y="32" width="42" height="40" rx="4" /><path class="line" d="M139 38v28M149 38v28M159 38v28" /><L k="tampon" x={90} y={98} /></P>
    <P n={3}><path class="line" d="M28 8v56M14 20l28 32M42 20L14 52" /><path class="pipe big red" d="M58 42h112" /><g class={c('appoint')}><rect class="nut" x="76" y="62" width="62" height="14" rx="3" /><path class="needle" d="M88 62V34q0-7 7-7t7 7v16q0 7 7 7t7-7V34q0-7 7-7" /></g><L k="appoint" x={90} y={98} /></P>
  </>,
  pacEau: ({ c, L }) => <>
    <path class="line" d="M180 8v204" opacity=".35" />
    <g class={c('tiede')}><rect class="china" x="30" y="16" width="20" height="96" rx="10" /><circle class="flame2" cx="40" cy="118" r="17" stroke="var(--ink)" stroke-width="2" /><rect class="flame2" x="35" y="76" width="10" height="32" /><path class="flame2" d="M36 148l-10 18h8l-4 14 15-20h-9z" stroke="var(--ink)" stroke-width="2" /></g><text class="small" x="68" y="82">35°</text>
    <g class={c('chaude')}><rect class="china" x="112" y="16" width="20" height="96" rx="10" /><circle class="hot" cx="122" cy="118" r="17" /><rect x="117" y="40" width="10" height="66" fill="#e0603f" />{[0, 22].map(d => <path key={d} class="flame2" d={`M${112 + d} 148l-10 18h8l-4 14 15-20h-9z`} stroke="var(--ink)" stroke-width="2" />)}</g><text class="small" x="150" y="46">55°</text>
    <g class={c('debit')}><rect class="nut" x="194" y="56" width="52" height="82" rx="6" /><circle class="paper" cx="220" cy="97" r="18" /><path class="pipe big red" d="M246 72h98" /><path class="pipe big blue" d="M246 122h98" /><path class="line" d="M268 72h42m-9-7l9 7-9 7M316 122h-42m9-7l-9 7 9 7" /></g><text class="small" x="300" y="50">35°</text><text class="small" x="300" y="154">30°</text>
    <L k="tiede" x={44} y={204} /><L k="chaude" x={130} y={204} /><L k="debit" x={270} y={204} />
  </>,
  prg: ({ c, L }) => <>
    <path class="line" d="M96 14v180" /><g class={c('r410')}><rect class="hot" x="98" y="30" width="240" height="34" rx="3" /></g><g class={c('r32')}><rect class="brass" x="98" y="88" width="78" height="34" rx="3" /></g><g class={c('r290')}><rect x="98" y="146" width="4" height="34" class="pipe green" style="stroke-width:3" /></g>
    <L k="r410" x={88} y={52} a="end" always /><L k="r32" x={88} y={110} a="end" always /><L k="r290" x={88} y={168} a="end" always />
  </>,
  fluideGestes: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('feu')}><path class="flame2" d="M90 74c-34-16-22-38 0-64 22 26 34 48 0 64z" stroke="var(--ink)" stroke-width="2" /><path class="pipe thin red" d="M56 70L124 14" style="stroke-width:6" /></g><L k="feu" x={90} y={98} /></P>
    <P n={1}><rect class="china" x="10" y="26" width="46" height="46" rx="5" /><circle class="glass" cx="33" cy="49" r="15" /><g class={c('recuperer')}><path class="line" d="M56 48h18M108 48h22m-9-7l9 7-9 7" /><rect class="brass" x="74" y="32" width="34" height="34" rx="5" /><path class="nut" d="M132 30q0-10 15-10t15 10v46h-30zM142 10h10v10h-10z" /></g><L k="recuperer" x={90} y={98} /></P>
    <P n={2}><g class={c('attestations')}><rect class="china" x="14" y="16" width="70" height="56" rx="5" /><circle class="hot" cx="34" cy="36" r="8" /><path class="line" d="M22 62q2-14 12-14t12 14M54 34h20M54 46h20" /><rect class="china" x="96" y="16" width="70" height="56" rx="5" /><path class="nut" d="M104 62V40l10-8v8l10-8v30z" /><path class="line" d="M134 34h22M134 46h22" /></g><L k="attestations" x={90} y={98} /></P>
    <P n={3}><g class={c('aerer')}><path class="glass" d="M58 10h64v64H58z" /><path class="china" d="M58 10l-26 12v64l26-12zM122 10l26 12v64l-26-12z" /><path class="line" d="M66 32q10-8 20 0t24 0M66 52q10-8 20 0t24 0" /></g><L k="aerer" x={90} y={102} /></P>
  </>,
  amiante: ({ c, L }) => <>
    {grid}
    <P n={0}><path class="pipe big grey" d="M10 44h160" /><g class={c('ou')}><rect class="paper" x="40" y="22" width="100" height="44" rx="8" /><path class="line" d="M62 22l-8 44M86 22l-8 44M110 22l-8 44M134 22l-8 44" /></g><L k="ou" x={90} y={98} /></P>
    <P n={1}><rect class="wall" x="10" y="8" width="38" height="70" /><path class="rod" d="M48 42h22" /><path class="nut" d="M70 30h42v22H92l4 24H82l-4-24h-8z" /><g class={c('fibres')}><path class="line" d="M54 20l10-8M62 26l12-6M54 62l10 6M58 74l12 2M76 14l10 4M90 22l12-8M108 18l12 4M124 30l10-8M122 52l12 6M134 40l12-2" /></g><L k="fibres" x={90} y={98} /></P>
    <P n={2}><g class={c('rapport')}><path class="china" d="M50 8h56v70H50z" /><path class="line" d="M60 22h36M60 34h36M60 46h20" /><circle class="glass" cx="112" cy="48" r="17" /><path class="needle" d="M124 60l16 16" /></g><L k="rapport" x={90} y={98} /></P>
    <P n={3}><g class={c('fermer')}><path class="needle" d="M26 78V26M154 78V26" /><path class="china" d="M26 30h128v16H26zM26 54h128v16H26z" /><path class="hot" d="M36 30h16l-10 16H26zM72 30h16L78 46H62zM108 30h16l-10 16H98zM36 54h16L42 70H26zM72 54h16L78 70H62zM108 54h16l-10 16H98z" /></g><L k="fermer" x={90} y={98} /></P>
  </>,
  plomb: ({ c, L }) => <>
    <path class="line" d="M180 8v204" opacity=".35" />
    <g class={c('tuyau')}><path class="pipe big grey" d="M12 110q30-50 78-24t78-26" /><path class="nut" d="M76 74q16-12 32 4l-4 24q-16 8-30-4z" /><path d="M30 86l20-14" stroke="#fff" stroke-width="4" stroke-linecap="round" /></g>
    <g class={c('mains')}><path class="pipe grey" d="M212 30h54q12 0 12 12v10" /><path class="glass" d="M272 58h12v50h-12z" /><path class="hot" d="M212 128q30-26 66-20l46 6q10 4 2 12l-34 2 34 6q8 6-2 12l-62 4q-30 0-50-8z" /></g>
    <L k="tuyau" x={90} y={196} /><L k="mains" x={270} y={196} />
  </>,
  feu: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('permis')}><path class="china" d="M58 6h60v72H58z" /><path class="flame2" d="M88 34c-10-6-6-14 0-24 6 10 10 18 0 24z" /><path class="line" d="M68 44h40M68 54h40M72 68q6-8 10 0t10 0 12-4" /></g><L k="permis" x={90} y={98} /></P>
    <P n={1}><g class={c('ecarter')}><rect class="wood" x="12" y="36" width="36" height="40" stroke="var(--ink)" stroke-width="2" /><path class="line" d="M64 56h48m-40-7l-8 7 8 7m32-14l8 7-8 7" /></g><path class="flame2" d="M144 76c-22-14-14-28 0-46 14 18 22 32 0 46z" /><L k="ecarter" x={90} y={98} /></P>
    <P n={2}><g class={c('extincteur')}><rect class="hot" x="72" y="26" width="36" height="52" rx="10" /><path class="nut" d="M82 16h16v10H82z" /><path class="line" d="M98 18l16-8M82 20q-24 0-24 30" /><path class="screen" d="M53 48h10l3 14H50z" /><rect class="china" x="78" y="42" width="24" height="16" /></g><L k="extincteur" x={90} y={98} /></P>
    <P n={3}><g class={c('revenir')}><circle class="china" cx="62" cy="44" r="32" /><path class="needle" d="M62 44V24M62 44l14 8" /></g><rect class="wall" x="118" y="8" width="44" height="70" /><path class="flame2" d="M140 64c-10-7-7-13 0-22 7 9 10 15 0 22z" /><L k="revenir" x={90} y={98} /></P>
  </>,
  secours: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('proteger')}><rect class="china" x="50" y="10" width="80" height="66" rx="8" /><rect class="paper" x="76" y="20" width="28" height="46" rx="4" /><rect class="hot" x="78" y="44" width="24" height="20" rx="3" /><path class="line" d="M144 18v46m-7-9l7 9 7-9" /></g><L k="proteger" x={90} y={98} /></P>
    <P n={1}><g class={c('alerter')}><rect class="nut" x="16" y="6" width="46" height="74" rx="8" /><rect class="paper" x="21" y="14" width="36" height="52" /><path class="hot" d="M35 28h8v9h9v8h-9v9h-8v-9h-9v-8h9z" /></g>{[['15', 92, 34], ['18', 142, 34], ['112', 92, 66], ['114', 142, 66]].map(([t, x, y]) => <text key={t} x={x} y={y} text-anchor="middle" style="font-size:21px">{t}</text>)}<L k="alerter" x={90} y={98} /></P>
    <P n={2}><g class={c('brulure')}><path class="pipe thin grey" d="M28 12h54q8 0 8 8v6" /><path class="glass" d="M84 30h12v26H84z" /><path class="hot" d="M26 56h62l44 4q10 4 2 10l-24 2-20 8H26z" /></g><L k="brulure" x={90} y={102} /></P>
    <P n={3}><path class="hot" d="M8 48h164v24H8z" /><g class={c('saigne')}><rect class="china" x="68" y="40" width="46" height="18" rx="3" /><path class="nut" d="M74 40V26q0-10 16-10t18 10v14z" /><path class="line" d="M130 10v24m-7-9l7 9 7-9M52 10v24m-7-9l7 9 7-9" /></g><L k="saigne" x={90} y={98} /></P>
  </>,
  chantier: ({ c, L }) => <>
    {grid6}
    <Q n={0}><g class={c('lire')}><path class="china" d="M18 14h84v60H18z" /><path class="line" d="M28 24h40v40H28zM48 24v18M68 50h24M78 28h14M78 38h14" /></g><L k="lire" x={60} y={98} /></Q>
    <Q n={1}><g class={c('liste')}><path class="china" d="M34 6h52v72H34z" /><path class="line" d="M52 22h26M52 40h26M52 58h26" /><path class="brass" d="M41 18h6v6h-6zM41 36h6v6h-6zM41 54h6v6h-6z" /></g><L k="liste" x={60} y={98} /></Q>
    <Q n={2}><g class={c('livraison')}><path class="wood" d="M14 30h50v46H14z" stroke="var(--ink)" stroke-width="2" /><path class="line" d="M32 30v14h14V30M50 62l8-8M58 70l6-10" /><path class="china" d="M74 14h34v48H74z" /><path class="line" d="M80 24h22M80 34h22M80 52l10-8 6 6" /></g><L k="livraison" x={60} y={98} /></Q>
    <Q n={3}><g class={c('bache')}><path class="glass" d="M6 78l16-16h76l16 16z" /><path class="nut" d="M34 44h52v20H34zM26 36h12v28H26zM82 36h12v28H82zM38 24h44v20H38z" /><path class="paper" d="M30 30q30-20 60 0l6 26q-36-12-72 0z" opacity=".8" /></g><L k="bache" x={60} y={98} /></Q>
    <Q n={4}><g class={c('trier')}><path class="nut" d="M8 42h30l-4 36H12z" /><path class="wood" d="M45 42h30l-4 36H49z" stroke="var(--ink)" stroke-width="2" /><path class="hot" d="M82 42h30l-4 36H86z" /><path class="pipe thin copperline" d="M16 34l14-18" /><path class="brass" d="M50 22h20v12H50z" /><path class="screen" d="M97 12l10 20H87z" /></g><L k="trier" x={60} y={98} /></Q>
    <Q n={5}><g class={c('controle')}><path class="china" d="M30 8h60v70H30z" /><path class="line" d="M40 22l5 5 8-10M40 42l5 5 8-10M62 24h20M62 44h20M62 64h20M40 58h12v12H40z" /></g><L k="controle" x={60} y={98} /></Q>
  </>,
  client: ({ c, L }) => <>
    {grid6}
    <Q n={0}><path class="wood" d="M70 8h38v70H70z" stroke="var(--ink)" stroke-width="2" /><circle class="brass" cx="78" cy="46" r="3" /><g class={c('arriver')}><circle class="hot" cx="34" cy="22" r="11" /><path class="needle" d="M34 36v22l-10 20M34 58l10 20M34 42l20-10" /></g><L k="arriver" x={60} y={98} /></Q>
    <Q n={1}><g class={c('ecouter')}><path class="china" d="M14 10h66q8 0 8 8v24q0 8-8 8H44L30 64V50H14q-8 0-8-8V18q0-8 8-8z" /><text x="46" y="40" text-anchor="middle" style="font-size:26px">?</text><circle class="hot" cx="98" cy="62" r="13" /><path class="line" d="M84 54a16 16 0 0 0 0 18" /></g><L k="ecouter" x={60} y={98} /></Q>
    <Q n={2}><g class={c('devis')}><path class="china" d="M30 6h60v72H30z" /><path class="line" d="M38 18h28M38 28h28M38 38h28M40 68q5-10 9 0t9 0 10-6" /><text class="small" x="78" y="42">€</text></g><L k="devis" x={60} y={98} /></Q>
    <Q n={3}><path class={c('ligne', 'pipe thin copperline')} d="M14 20h92" /><text class={c('ligne', 'label')} x="60" y="50" text-anchor="middle" style="font-size:17px">6 × 8 €</text><text class={c('ligne', 'label')} x="60" y="74" text-anchor="middle" style="font-size:17px">= 48 €</text><L k="ligne" x={60} y={98} /></Q>
    <Q n={4}><g class={c('finir')}><rect class="china" x="10" y="26" width="54" height="44" rx="4" /><path class="line" d="M22 32v32M34 32v32M46 32v32" /><path class="paper" d="M74 30h34v44H74z" /><path class="line" d="M80 40h20M80 50h20M28 14l6 6 12-14" /></g><L k="finir" x={60} y={98} /></Q>
    <Q n={5}><g class={c('rappeler')}><rect class="nut" x="40" y="6" width="40" height="72" rx="8" /><rect class="paper" x="45" y="14" width="30" height="48" /><path class="line" d="M26 28q-10 14 0 28M94 28q10 14 0 28M54 30h12M54 40h12" /></g><L k="rappeler" x={60} y={98} /></Q>
  </>,
  regles: ({ c, L }) => <>
    {grid6}
    <Q n={0}><g class={c('loi')}><path class="needle" d="M60 14v58M42 76h36M26 22h68" /><path class="brass" d="M12 46h28q-2 14-14 14T12 46zM80 46h28q-2 14-14 14T80 46z" /><path class="line" d="M26 22L14 46M26 22l12 24M94 22L82 46M94 22l12 24" /></g><L k="loi" x={60} y={98} /></Q>
    <Q n={1}><g class={c('norme')}><path class="glass" d="M26 10h68v66H26z" /><path class="line" d="M36 10v66" /><text class="small" x="66" y="38">C 15-100</text><path class="flame2" d="M68 46l-10 14h8l-4 12 14-16h-9z" /></g><L k="norme" x={60} y={98} /></Q>
    <Q n={2}><g class={c('dtu')}>{[['60.1', 12, 'brass'], ['65.14', 46, 'hot'], ['65.16', 80, 'nut']].map(([t, x, k]) => <g key={t}><rect class={String(k)} x={x} y="10" width="30" height="66" rx="3" /><text class="small" transform={`translate(${Number(x) + 19} 43) rotate(-90)`}>{t}</text></g>)}</g><L k="dtu" x={60} y={98} /></Q>
    <Q n={3}><g class={c('organismes')}><path class="china" d="M60 6l38 12v22q0 26-38 38-38-12-38-38V18z" /><path class="flame2" d="M40 50q0-26 20-26t20 26z" stroke="var(--ink)" stroke-width="2" /><path class="needle" d="M36 52h48" /></g><L k="organismes" x={60} y={98} /></Q>
    <Q n={4}><g class={c('documents')}>{[['DUER', 4], ['PPSPS', 42], ['DIUO', 80]].map(([t, x]) => <g key={t}><path class="china" d={`M${x} 16h36v58H${x}z`} /><text x={Number(x) + 18} y="36" text-anchor="middle" style="font-size:10.5px">{t}</text><path class="line" d={`M${Number(x) + 8} 48h20M${Number(x) + 8} 60h20`} /></g>)}</g><L k="documents" x={60} y={98} /></Q>
    <Q n={5}><g class={c('ordre')}><path class="line" d="M10 12h100v64H10zM34 12v64M58 12v64" /><path class="pipe thin copperline" d="M22 76V30h48" /><path class="china" d="M70 12h40v64H70z" /></g><L k="ordre" x={60} y={98} /></Q>
  </>,
  anglais: ({ c, L }) => <>
    <path class={c('flow', 'pipe thin red')} d="M44 62V34h268v30" /><path class={c('return', 'pipe thin blue')} d="M312 118v58H44v-32" /><path class={c('drain', 'pipe thin grey')} d="M84 180v34" />
    <g class={c('boiler')}><rect class="china" x="14" y="62" width="60" height="84" rx="6" /><path class="flame2" d="M44 128c-14-10-10-22 0-34 10 12 14 24 0 34z" /></g>
    <g class={c('radiator')}><rect class="china" x="282" y="64" width="62" height="56" rx="5" /><path class="line" d="M297 72v40M313 72v40M329 72v40" /></g>
    <g class={c('tank')}><rect class="china" x="150" y="58" width="56" height="88" rx="18" /><path class="glass" d="M152 84h52v44q0 16-16 16h-20q-16 0-16-16z" /></g>
    <path class={c('cold', 'pipe thin blue')} d="M100 128h50" /><path class={c('hot', 'pipe thin red')} d="M206 76h46" />
    <g class={c('safety')}><rect class="brass" x="90" y="24" width="20" height="16" /><path class="brass" d="M100 10l9 14H91z" /></g>
    <path class={c('valve', 'brass')} d="M140 166l28 20v-20l-28 20z" /><g class={c('pump')}><circle class="brass" cx="234" cy="176" r="15" /><path class="line" d="M228 168l14 8-14 8z" /></g>
    <L k="flow" x={206} y={24} /><L k="return" x={292} y={200} /><L k="drain" x={96} y={212} a="start" /><L k="boiler" x={44} y={84} /><L k="radiator" x={312} y={138} /><L k="tank" x={178} y={112} /><L k="cold" x={120} y={114} /><L k="hot" x={232} y={98} /><L k="safety" x={120} y={20} a="start" /><L k="valve" x={154} y={208} /><L k="pump" x={232} y={208} />
  </>,
  ordres: ({ c, L }) => <>
    {grid6}
    <Q n={0}><path class="pipe blue" d="M8 56h104" /><g class={c('open')}><circle class="brass" cx="60" cy="56" r="14" /><path class="hot" d="M16 26h56v10H16z" transform="translate(16 -4)" /><path class="line" d="M60 42v-8M96 74h16m-7-6l7 6-7 6" /></g><L k="open" x={60} y={100} /></Q>
    <Q n={1}><path class="pipe blue" d="M8 56h40" /><path class="pipe grey" d="M70 56h42" opacity=".5" /><g class={c('close')}><circle class="brass" cx="60" cy="56" r="14" /><path class="hot" d="M55 6h10v50H55z" /></g><L k="close" x={60} y={98} /></Q>
    <Q n={2}><g class={c('tighten')}><path class="nut" d="M46 32h28l14 20-14 20H46L32 52z" /><circle class="paper" cx="60" cy="52" r="9" /><path class="line" d="M28 28q30-30 62-4m-11 0l11 0 0-11" /></g><L k="tighten" x={60} y={98} /></Q>
    <Q n={3}><g class={c('fill')}><path class="pipe thin grey" d="M16 12h40q6 0 6 6" /><path class="glass" d="M58 22h8v32h-8z" /><path class="china" d="M32 36h56l-6 42H38z" /><path class="glass" d="M34 54h52l-4 24H38z" /></g><L k="fill" x={60} y={98} /></Q>
    <Q n={4}><g class={c('check')}><circle class="china" cx="52" cy="40" r="28" /><path class="line" d="M52 40l12-14M30 40h5M74 40h-5M52 18v5" /><path class="needle" d="M72 60l10 12 24-32" /></g><L k="check" x={60} y={98} /></Q>
    <Q n={5}><g class={c('off')}><rect class="china" x="34" y="8" width="52" height="68" rx="8" /><rect class="paper" x="46" y="18" width="28" height="48" rx="4" /><rect class="nut" x="48" y="42" width="24" height="22" rx="3" /><circle class="line" cx="60" cy="53" r="5" /></g><L k="off" x={60} y={98} /></Q>
  </>,
  alertes: ({ c, L }) => <>
    {grid}
    <P n={0}><g class={c('warning')}><path class="hot" d="M90 8l42 70H48z" /><path class="needle" d="M90 32v22M90 66v1" /></g><L k="warning" x={90} y={98} /></P>
    <P n={1}><g class={c('caution')}><path class="flame2" d="M90 8l42 70H48z" stroke="var(--ink)" stroke-width="2" /><path class="needle" d="M90 32v22M90 66v1" /></g><L k="caution" x={90} y={98} /></P>
    <P n={2}><path class="pipe big copperline" d="M10 24h160" /><path class="nut" d="M74 10h32v28H74z" /><g class={c('leak')}><path class="glass" d="M90 42q13 18 0 24-13-6 0-24zM112 52q9 13 0 17-9-4 0-17z" /></g><L k="leak" x={90} y={98} /></P>
    <P n={3}><rect class="china" x="58" y="10" width="64" height="66" rx="5" /><circle class="brass" cx="110" cy="44" r="4" /><g class={c('donot')}><path class="pipe thin red" d="M62 72L118 14M62 14l56 58" style="stroke-width:6" /></g><L k="donot" x={90} y={98} /></P>
  </>,
};

export function Figure({ name, hl = [] }: { name: FigName; hl?: string[] }) {
  const { alt, labels } = getContent().figs[name];
  const c: Kit['c'] = (k, base = '') => `${base} ${hl.includes(k) ? 'on' : ''}`.trim();
  const L: Kit['L'] = ({ k, x, y, a = 'middle', always }) =>
    hl.length === 0 || hl.includes(k) || always ? <text class={`label ${hl.includes(k) ? 'on' : ''}`} x={x} y={y} text-anchor={a}>{labels[k]}</text> : null;
  const shown = hl.map(k => labels[k]).filter(Boolean).join(', ');
  return (
    <svg class={`fig ${hl.length ? 'has-hl' : ''}`} viewBox="0 0 360 220" role="img" aria-label={shown ? `${alt} ${shown}.` : alt}>
      {DRAW[name]({ c, L })}
    </svg>
  );
}
