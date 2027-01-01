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
    <L k="depart" x={250} y={30} /><L k="retour" x={262} y={212} /><L k="soupape" x={99} y={14} /><L k="circulateur" x={180} y={74} /><L k="vase" x={134} y={122} /><L k="filtre" x={64} y={214} a="end" /><L k="disconnecteur" x={206} y={122} />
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
