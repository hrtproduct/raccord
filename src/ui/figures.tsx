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
