import { describe, expect, it } from 'vitest';
import * as c from '../src/lib/calc';

describe('calculateurs : valeurs de contrôle', () => {
  it('dilatation de l’eau de 10 à 80 °C : près de 2,9 %', () => expect(100 * c.expansion(10, 80)).toBeCloseTo(2.87, 1));
  it('vase : refait le calcul à la main', () => {
    const v = c.vessel({ volume: 100, cold: 10, hot: 80, height: 5, valve: 3 });
    expect(v.gas).toBe(0.5); expect(v.fill).toBeCloseTo(0.7); expect(v.max).toBeCloseTo(2.7);
    expect(v.size).toBeCloseTo(2.873 / (1.5 / 1.7 - 1.5 / 3.7), 1);
    // Cohérence : ce vase, rempli comme prévu, arrive juste à la pression maximale choisie.
    expect(c.hotPressure({ size: v.size, gas: v.gas, fill: v.fill, extra: v.extra })).toBeCloseTo(v.max, 5);
  });
  it('vase : plus haut ou plus d’eau demande un vase plus gros', () => {
    const b = { volume: 100, cold: 10, hot: 80, height: 5, valve: 3 }, s = c.vessel(b).size;
    expect(c.vessel({ ...b, volume: 200 }).size).toBeCloseTo(2 * s); expect(c.vessel({ ...b, height: 12 }).size).toBeGreaterThan(s); expect(c.vessel({ ...b, hot: 50 }).size).toBeLessThan(s);
  });
  it('vase dégonflé ou trop petit : la pression monte plus', () => {
    const ok = c.hotPressure({ size: 12, gas: 1, fill: 1.2, extra: 2.5 })!, flat = c.hotPressure({ size: 12, gas: 0.2, fill: 1.2, extra: 2.5 })!;
    expect(ok).toBeLessThan(3); expect(flat).toBeGreaterThan(ok); expect(c.hotPressure({ size: 2, gas: 1, fill: 1.2, extra: 2.5 })).toBeNull();
  });
  it('eau : débit et puissance sont inverses', () => { expect(c.waterFlow(11630, 10)).toBeCloseTo(1000); expect(c.waterPower(c.waterFlow(5000, 7), 7)).toBeCloseTo(5000); });
  it('vitesse : 1 000 L/h en 20 mm', () => expect(c.velocity(1000, 20)).toBeCloseTo(0.884, 2));
  it('perte de charge : ordre de grandeur et raccord avec Poiseuille', () => {
    const r = c.pressureDrop(1000, 20, 60); expect(r.re).toBeGreaterThan(30000); expect(r.perMetre).toBeGreaterThan(400); expect(r.perMetre).toBeLessThan(600);
    const l = c.pressureDrop(20, 20, 20), v = c.velocity(20, 20); expect(l.re).toBeLessThan(2300); expect(l.perMetre).toBeCloseTo((32 * 1.0016e-3 * v) / 0.02 ** 2, 2);
    expect(c.head(9810)).toBeCloseTo(1);
  });
  it('bâtiment et radiateur', () => { expect(c.heatLoss(50, 1, 20, 0)).toBe(1000); expect(c.radiator(1000, 75, 65, 20).power).toBeCloseTo(1000); expect(c.radiator(1000, 45, 40, 20).power).toBeCloseTo(1000 * 0.45 ** 1.3); });
  it('ballon', () => { const r = c.heatingTime(200, 15, 65, 2000); expect(r.wh).toBeCloseTo(11630); expect(r.hours).toBeCloseTo(5.8, 1); expect(c.mixedWater(100, 60, 10, 40)).toBeCloseTo(166.67, 1); });
  it('électricité', () => { expect(c.resistor(2300, 230)).toEqual({ amps: 10, ohms: 23 }); expect(c.threePhase(9000, 400, 1)).toBeCloseTo(12.99, 2); expect(c.voltageDrop(16, 20, 2.5).drop).toBeCloseTo(5.76); });
  it('froid : surchauffe et sous-refroidissement', () => {
    expect(c.satTemp('R32', 7.13)).toBeCloseTo(0, 5); // 8,13 bar absolus
    expect(c.superheat('R32', 8.51, 12).value).toBeCloseTo(7, 5); expect(c.subcooling('R32', 26.95, 40).value).toBeCloseTo(5, 5);
  });
  it('air', () => { expect(c.dewPoint(20, 50)).toBeCloseTo(9.3, 1); expect(c.dewPoint(20, 100)).toBeCloseTo(20, 5); expect(c.airVelocity(150, 125)).toBeCloseTo(3.4, 1); expect(c.airPower(100, 20)).toBeCloseTo(680); });
  it('traçage', () => { expect(c.offset(100, 45).between).toBeCloseTo(141.4, 1); expect(c.offset(100, 30).between).toBeCloseTo(200); expect(c.bendLength(100, 90)).toBeCloseTo(157.1, 1); expect(c.slope(3, 1)).toBe(3); expect(c.pipeExpansion(10, 0.017, 50)).toBeCloseTo(8.5); });
  it('devis', () => expect(c.quote(4, 50, 300, 10)).toEqual({ ht: 500, tax: 50, ttc: 550 }));
});

describe('calculateurs : valeurs impossibles refusées', () => {
  it.each([
    ['eau qui refroidit', () => c.expansion(80, 10)], ['soupape trop basse', () => c.vessel({ volume: 100, cold: 10, hot: 80, height: 30, valve: 3 })], ['volume négatif', () => c.vessel({ volume: -5, cold: 10, hot: 80, height: 5, valve: 3 })],
    ['écart nul', () => c.waterFlow(1000, 0)], ['diamètre nul', () => c.velocity(100, 0)], ['dehors plus chaud', () => c.heatLoss(50, 1, 18, 20)], ['retour sous la pièce', () => c.radiator(1000, 40, 18, 20)],
    ['mélange trop chaud', () => c.mixedWater(100, 50, 10, 55)], ['humidité 120 %', () => c.dewPoint(20, 120)], ['pression hors table', () => c.satTemp('R32', 60)], ['texte vide', () => c.waterPower(NaN, 5)], ['angle 0', () => c.offset(50, 0)], ['puissance nulle', () => c.cop(5, 0)],
  ])('%s', (_, f) => expect(f).toThrow(RangeError));
});
