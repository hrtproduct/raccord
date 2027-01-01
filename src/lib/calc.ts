/**
 * Calculs d'apprentissage. Fonctions pures, sans texte : les mots sont dans src/content.
 * Une valeur impossible lève une erreur `RangeError` : on n'affiche jamais un résultat faux.
 */
export const G = 9.81;
/** Chaleur massique de l'eau, en Wh/(kg·K). Un litre d'eau est compté pour un kilo. */
export const C_EAU = 1.163;
/** Ce que l'air transporte, en Wh/(m³·K), à température ambiante. */
export const C_AIR = 0.34;

/** Masse volumique de l'eau (kg/m³), calculée avec CoolProp à 2 bar absolus. */
const RHO: [number, number][] = [[10, 999.75], [20, 998.25], [40, 992.26], [50, 988.08], [60, 983.24], [70, 977.81], [80, 971.83], [90, 965.35]];
/** Viscosité dynamique de l'eau (mPa·s), même source. */
const MU: [number, number][] = [[10, 1.3058], [20, 1.0016], [40, 0.6527], [50, 0.5465], [60, 0.4661], [70, 0.4036], [80, 0.3541]];

const check = (ok: boolean, what: string) => { if (!ok) throw new RangeError(what); };
const between = (x: number, min: number, max: number, what: string) => check(Number.isFinite(x) && x >= min && x <= max, what);

export function interpolate(table: readonly [number, number][], x: number): number {
  between(x, table[0]![0], table[table.length - 1]![0], 'hors table');
  const i = Math.max(1, table.findIndex(p => p[0] >= x));
  const [x0, y0] = table[i - 1]!, [x1, y1] = table[i]!;
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}

/** Part d'eau en plus entre deux températures : 0,02 veut dire 2 %. */
export function expansion(cold: number, hot: number): number {
  check(hot > cold, 'chaud > froid');
  return interpolate(RHO, cold) / interpolate(RHO, hot) - 1;
}

/** Vase d'expansion fermé de chauffage. Pressions en bar, lues au manomètre. */
export function vessel(p: { volume: number; cold: number; hot: number; height: number; valve: number }) {
  between(p.volume, 10, 5000, 'volume'); between(p.height, 0, 50, 'hauteur'); between(p.valve, 1, 10, 'soupape');
  const ratio = expansion(p.cold, p.hot), extra = p.volume * ratio;
  const gas = Math.max(0.5, p.height / 10);        // pression du gaz : la hauteur d'eau, 0,5 bar au moins
  const fill = gas + 0.2;                           // remplissage un peu au-dessus
  const max = p.valve * 0.9;                        // on reste 10 % sous la soupape
  check(max > fill, 'la soupape est trop basse pour cette hauteur');
  // Boyle-Mariotte, en pression absolue : eau à froid, puis eau à chaud.
  const useful = (gas + 1) / (fill + 1) - (gas + 1) / (max + 1);
  return { ratio, extra, gas, fill, max, useful, size: extra / useful };
}

/** Pression du circuit à chaud, quand l'eau en plus entre dans un vase donné. `null` : le vase est plein d'eau. */
export function hotPressure(p: { size: number; gas: number; fill: number; extra: number }): number | null {
  between(p.size, 0.1, 5000, 'vase'); between(p.gas, 0, 10, 'gaz'); between(p.fill, 0, 10, 'remplissage');
  const gasVolume = p.fill >= p.gas ? (p.size * (p.gas + 1)) / (p.fill + 1) : p.size;
  const left = gasVolume - p.extra;
  return left <= 0.02 * p.size ? null : Math.max(p.fill, (p.size * (p.gas + 1)) / left - 1);
}

/** Débit d'eau (L/h) pour porter une puissance (W) avec un écart de température. */
export function waterFlow(power: number, dt: number) { between(power, 1, 1e6, 'puissance'); between(dt, 1, 60, 'écart'); return power / (C_EAU * dt); }
export function waterPower(flow: number, dt: number) { between(flow, 1, 1e6, 'débit'); between(dt, 0.5, 60, 'écart'); return flow * C_EAU * dt; }

/** Vitesse de l'eau (m/s), débit en L/h, diamètre intérieur en mm. */
export function velocity(flow: number, d: number) { between(flow, 1, 1e6, 'débit'); between(d, 4, 300, 'diamètre'); return flow / 3.6e6 / ((Math.PI * (d / 1000) ** 2) / 4); }

/** Perte de charge d'un tuyau droit (Pa par mètre), tube lisse : Poiseuille ou Blasius. */
export function pressureDrop(flow: number, d: number, temp: number) {
  const v = velocity(flow, d), rho = interpolate(RHO, temp), re = (rho * v * (d / 1000)) / (interpolate(MU, temp) / 1000);
  check(re < 1e5, 'débit trop fort pour cette formule');
  const f = re < 2300 ? 64 / re : 0.316 / re ** 0.25;
  return { v, re, perMetre: (f / (d / 1000)) * (rho * v * v) / 2 };
}
/** Hauteur manométrique (m d'eau) à partir d'une perte de charge (Pa). */
export const head = (pa: number, rho = 1000) => pa / (rho * G);

/** Chaleur perdue par une pièce (W) : G en W/(m³·K). */
export function heatLoss(volume: number, g: number, inside: number, outside: number) {
  between(volume, 1, 20000, 'volume'); between(g, 0.1, 4, 'G'); check(inside > outside, 'dedans > dehors'); between(inside, 5, 30, 'dedans'); between(outside, -40, 25, 'dehors');
  return volume * g * (inside - outside);
}
/** Puissance réelle d'un radiateur, à partir de sa puissance à ΔT 50. */
export function radiator(p50: number, flow: number, ret: number, room: number, n = 1.3) {
  between(p50, 50, 20000, 'puissance'); check(flow >= ret && ret > room, 'départ ≥ retour > pièce'); between(flow, 25, 90, 'départ');
  const dt = (flow + ret) / 2 - room;
  return { dt, power: p50 * (dt / 50) ** n };
}
/** Temps de chauffe d'un ballon (h), pertes non comptées. */
export function heatingTime(litres: number, from: number, to: number, power: number) {
  between(litres, 5, 3000, 'volume'); check(to > from, 'eau chaude > eau froide'); between(from, 1, 40, 'eau froide'); between(to, 20, 90, 'eau chaude'); between(power, 100, 50000, 'puissance');
  const wh = litres * C_EAU * (to - from);
  return { wh, hours: wh / power };
}
/** Litres d'eau mélangée à `use` °C que donne un ballon. */
export function mixedWater(litres: number, hot: number, cold: number, use: number) {
  between(litres, 5, 3000, 'volume'); check(hot > use && use > cold, 'chaud > mélange > froid');
  return (litres * (hot - cold)) / (use - cold);
}
/** Loi d'Ohm pour une résistance chauffante. */
export function resistor(power: number, volts: number) { between(power, 1, 20000, 'puissance'); between(volts, 1, 400, 'tension'); return { amps: power / volts, ohms: (volts * volts) / power }; }
/** Courant d'un appareil triphasé équilibré. */
export function threePhase(power: number, volts: number, cos: number) { between(power, 1, 1e6, 'puissance'); between(volts, 100, 690, 'tension'); between(cos, 0.3, 1, 'cos φ'); return power / (Math.sqrt(3) * volts * cos); }
export function voltageDrop(amps: number, length: number, section: number, volts = 230) {
  between(amps, 0.1, 200, 'courant'); between(length, 1, 300, 'longueur'); between(section, 1, 50, 'section');
  const drop = (2 * length * 0.0225 * amps) / section; // cuivre en service : 0,0225 Ω·mm²/m
  return { drop, percent: (100 * drop) / volts };
}
export function cop(heat: number, power: number) { between(heat, 0.1, 1000, 'chaleur'); between(power, 0.05, 1000, 'électricité'); return heat / power; }

/** Pression relative de saturation (bar) ↔ température (°C), CoolProp, vapeur saturée. Absolu dans la table. */
export const SAT = {
  R32: [[-25, 3.35], [-20, 4.06], [-15, 4.88], [-10, 5.83], [-5, 6.91], [0, 8.13], [5, 9.51], [10, 11.07], [15, 12.81], [20, 14.75], [25, 16.9], [30, 19.28], [35, 21.9], [40, 24.78], [45, 27.95], [50, 31.41], [55, 35.2], [60, 39.33], [65, 43.84]] as [number, number][],
  R290: [[-20, 2.45], [-10, 3.45], [0, 4.74], [10, 6.37], [20, 8.36], [30, 10.79], [40, 13.69], [50, 17.13], [60, 21.17]] as [number, number][],
};
export type Fluid = keyof typeof SAT;
/** Température de changement d'état pour une pression lue au manomètre. */
export const satTemp = (f: Fluid, gauge: number) => interpolate(SAT[f].map(([t, p]) => [p, t] as [number, number]), gauge + 1);
export function superheat(f: Fluid, low: number, suction: number) { const sat = satTemp(f, low); return { sat, value: suction - sat }; }
export function subcooling(f: Fluid, high: number, liquid: number) { const sat = satTemp(f, high); return { sat, value: sat - liquid }; }

/** Point de rosée (°C), formule de Magnus. */
export function dewPoint(temp: number, rh: number) {
  between(temp, -10, 50, 'température'); between(rh, 5, 100, 'humidité');
  const a = 17.62, b = 243.12, g = Math.log(rh / 100) + (a * temp) / (b + temp);
  return (b * g) / (a - g);
}
export function airVelocity(flow: number, d: number) { between(flow, 1, 1e5, 'débit'); between(d, 50, 1000, 'diamètre'); return flow / 3600 / ((Math.PI * (d / 1000) ** 2) / 4); }
export function airPower(flow: number, dt: number) { between(flow, 1, 1e5, 'débit'); between(dt, 0.5, 60, 'écart'); return flow * C_AIR * dt; }

/** Baïonnette : longueur de tube entre les deux coudes. */
export function offset(gap: number, angle: number) { between(gap, 1, 5000, 'écart'); between(angle, 10, 90, 'angle'); const r = (angle * Math.PI) / 180; return { between: gap / Math.sin(r), advance: gap / Math.tan(r) }; }
/** Longueur de tube dans un coude, rayon mesuré à l'axe. */
export function bendLength(radius: number, angle: number) { between(radius, 5, 2000, 'rayon'); between(angle, 1, 180, 'angle'); return (Math.PI * radius * angle) / 180; }
export function slope(length: number, percent: number) { between(length, 0.1, 500, 'longueur'); between(percent, 0.1, 20, 'pente'); return length * percent; } // m × % = cm
export function pipeExpansion(length: number, coef: number, dt: number) { between(length, 0.1, 500, 'longueur'); between(coef, 0.005, 0.3, 'coefficient'); between(dt, 1, 150, 'écart'); return length * coef * dt; }
export function quote(hours: number, rate: number, goods: number, vat: number) { between(hours, 0, 5000, 'heures'); between(rate, 0, 500, 'taux'); between(goods, 0, 1e6, 'fournitures'); between(vat, 0, 30, 'TVA'); const ht = hours * rate + goods, tax = (ht * vat) / 100; return { ht, tax, ttc: ht + tax }; }
