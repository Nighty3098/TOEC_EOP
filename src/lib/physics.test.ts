import { describe, expect, it } from "vitest";
import {
  attenuationDb,
  bandwidth,
  berg0,
  berg1,
  bergK,
  bergKNumeric,
  butterworthMag2,
  butterworthOrder,
  characteristicGamma,
  characteristicZ4p,
  characteristicZ,
  chebyshevMag2,
  chebyshevOrder,
  chebyshevT,
  couplingK,
  cutoffAngle,
  LsectionA,
  mul2,
  optimalCutoff,
  parallelAdmittance,
  parallelQ,
  pulseTrainHarmonic,
  rcCharge,
  rcLowPass,
  rectPulseSpectrum,
  reflectedImpedance,
  resonanceFreq,
  resonanceOmega,
  rlCurrent,
  rlcDischarge,
  seriesImpedance,
  seriesQ,
  seriesRlcRoots,
  squareWaveHarmonic,
  tauRC,
  tauRL,
  TsectionA,
} from "./physics";

const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

describe("RLC: импеданс и резонанс", () => {
  const R = 20;
  const L = 50e-3;
  const C = 5e-6;

  it("на резонансе Z = R, фаза 0", () => {
    const w0 = resonanceOmega(L, C);
    const z = seriesImpedance(R, L, C, w0);
    expect(near(z.re, R)).toBe(true);
    expect(Math.abs(z.im) < 1e-9).toBe(true);
  });

  it("резонансная частота: 50 мГн и 5 мкФ ≈ 318.3 Гц", () => {
    expect(near(resonanceFreq(L, C), 318.31, 1e-4)).toBe(true);
  });

  it("характеристическое сопротивление ρ = √(L/C) = 100 Ом", () => {
    expect(near(characteristicZ(L, C), 100)).toBe(true);
  });

  it("добротность последовательного контура Q = ρ/R = 5", () => {
    expect(near(seriesQ(R, L, C), 5)).toBe(true);
  });

  it("полоса пропускания Δf = f0/Q", () => {
    expect(near(bandwidth(resonanceFreq(L, C), 5), 318.31 / 5, 1e-4)).toBe(true);
  });

  it("параллельный контур: Y на резонансе = 1/R", () => {
    const w0 = resonanceOmega(L, C);
    const y = parallelAdmittance(R, L, C, w0);
    expect(near(y.re, 1 / R)).toBe(true);
    expect(Math.abs(y.im) < 1e-9).toBe(true);
  });

  it("добротность параллельного контура Q = R/ρ", () => {
    expect(near(parallelQ(1000, L, C), 10)).toBe(true);
  });
});

describe("RLC: корни характеристического уравнения", () => {
  const L = 50e-3;
  const C = 5e-6;

  it("R = 20 Ом → колебательный режим", () => {
    const r = seriesRlcRoots(20, L, C);
    expect(r.regime).toBe("oscillatory");
    expect(near(r.alpha, 200)).toBe(true);
    expect(near(r.omega0, 2000)).toBe(true);
    expect(near(r.omegaD, Math.sqrt(4e6 - 4e4), 1e-9)).toBe(true);
  });

  it("R = 2√(L/C) = 200 Ом → критический режим", () => {
    expect(seriesRlcRoots(200, L, C).regime).toBe("critical");
  });

  it("R = 400 Ом → апериодический режим", () => {
    expect(seriesRlcRoots(400, L, C).regime).toBe("aperiodic");
  });

  it("разряд конденсатора без потерь: uC(0) = U0", () => {
    expect(near(rlcDischarge(0, 10, 0.0001, L, C), 10, 1e-6)).toBe(true);
  });
});

describe("Переходные процессы первого порядка", () => {
  it("τ = RC", () => {
    expect(tauRC(1000, 1e-6)).toBeCloseTo(1e-3, 12);
  });

  it("заряд RC: u(τ) ≈ 0.632·E", () => {
    expect(rcCharge(0.001, 10, 1000, 1e-6)).toBeCloseTo(6.321, 2);
  });

  it("ток RL: i(τ) ≈ 0.632·E/R", () => {
    expect(tauRL(0.1, 100)).toBeCloseTo(1e-3, 12);
    expect(rlCurrent(0.001, 10, 100, 0.1)).toBeCloseTo(0.0632, 3);
  });

  it("заряд RC при t→∞ стремится к E", () => {
    expect(rcCharge(100, 10, 1000, 1e-6)).toBeCloseTo(10, 6);
  });
});

describe("Спектры", () => {
  it("спектр прямоугольного импульса: F(0) = площадь U·τ", () => {
    expect(rectPulseSpectrum(0, 2, 0.01)).toBeCloseTo(0.02, 12);
  });

  it("нули спектра прямоугольного импульса на ω = 2πk/τ", () => {
    expect(rectPulseSpectrum((2 * Math.PI) / 0.01, 2, 0.01)).toBeLessThan(1e-9);
  });

  it("фундаментальная гармоника меандра = 4U/π", () => {
    expect(squareWaveHarmonic(1, 1)).toBeCloseTo(4 / Math.PI, 12);
    expect(squareWaveHarmonic(2, 1)).toBe(0);
    expect(squareWaveHarmonic(3, 1)).toBeCloseTo(4 / (3 * Math.PI), 12);
  });

  it("постоянная составляющая последовательности импульсов = U·τ/T", () => {
    expect(pulseTrainHarmonic(0, 5, 0.001, 0.005)).toBeCloseTo(1, 12);
  });
});

describe("Фильтры: Баттерворт и Чебышев", () => {
  it("Баттерворт на Ω=1: |H|² = 0.5 (−3 дБ) при любом порядке", () => {
    expect(butterworthMag2(1, 1)).toBeCloseTo(0.5, 12);
    expect(butterworthMag2(1, 5)).toBeCloseTo(0.5, 12);
  });

  it("Баттерворт: на Ω=2 при n=2 |H|² = 1/17", () => {
    expect(butterworthMag2(2, 2)).toBeCloseTo(1 / 17, 12);
  });

  it("ослабление 3.0103 дБ при |H|² = 0.5", () => {
    expect(attenuationDb(0.5)).toBeCloseTo(3.0103, 4);
  });

  it("Чебышев T4(Ω) = 8Ω⁴−8Ω²+1", () => {
    for (const x of [0, 0.3, 0.5, 1, 1.7]) {
      expect(chebyshevT(4, x)).toBeCloseTo(8 * x ** 4 - 8 * x ** 2 + 1, 9);
    }
  });

  it("Чебышев на Ω=1: Tn = 1 и |H|² = 1/(1+ε²)", () => {
    expect(chebyshevT(5, 1)).toBeCloseTo(1, 12);
    expect(chebyshevMag2(1, 5, 0.5)).toBeCloseTo(1 / 1.25, 12);
  });

  it("порядок Баттерворта для Amin=40 дБ, Amax=3 дБ, Ωs=2 равен 7", () => {
    // n ≥ lg((10^4−1)/(10^0.3−1)) / (2 lg 2) ≈ lg(9999/0.9953)/0.602 ≈ 6.84 → 7
    expect(butterworthOrder(40, 3, 2)).toBe(7);
  });

  it("порядок Чебышева не больше порядка Баттерворта при тех же требованиях", () => {
    expect(chebyshevOrder(40, 3, 2)).toBeLessThanOrEqual(butterworthOrder(40, 3, 2));
  });
});

describe("Четырёхполюсники", () => {
  it("A-параметры Г-звена: [[1+R1/R2, R1], [1/R2, 1]]", () => {
    const a = LsectionA(10, 20);
    expect(a[0][0]).toBeCloseTo(1.5, 12);
    expect(a[0][1]).toBe(10);
    expect(a[1][0]).toBeCloseTo(0.05, 12);
    expect(a[1][1]).toBe(1);
  });

  it("Т-звено: известные A-параметры", () => {
    const R1 = 10;
    const R2 = 30;
    const R3 = 20;
    const [[a11, a12], [a21, a22]] = TsectionA(R1, R2, R3);
    expect(a11).toBeCloseTo(1 + R1 / R3, 12);
    expect(a12).toBeCloseTo(R1 + R2 + (R1 * R2) / R3, 12);
    expect(a21).toBeCloseTo(1 / R3, 12);
    expect(a22).toBeCloseTo(1 + R2 / R3, 12);
  });

  it("каскад двух Г-звеньев = произведение матриц", () => {
    const a1 = LsectionA(10, 20);
    const a2 = LsectionA(5, 15);
    const casc = mul2(a1, a2);
    const direct = TsectionA(10, 5, 20); // то же, что series(10) → shunt(20) → series(5)
    // shunt(15) во втором звене не то же самое; проверим только закон умножения
    expect(casc[1][1]).toBeCloseTo(a1[1][0] * a2[0][1] + a1[1][1] * a2[1][1], 12);
    expect(direct[0][0]).toBeCloseTo(1 + 10 / 20, 12);
  });

  it("характеристическая постоянная передачи симметричного ЧП", () => {
    // Симметричное Т-звено
    const A = TsectionA(10, 10, 20);
    const g = characteristicGamma(A);
    // e^g = A11 + √(A12·A21)
    expect(g.alpha).toBeCloseTo(Math.log(Math.abs(A[0][0] + Math.sqrt(A[0][1] * A[1][0]))), 9);
  });

  it("входное сопротивление Г-звена по Zc", () => {
    const A = LsectionA(10, 20);
    const zc = characteristicZ4p(A, 1);
    expect(zc).toBeGreaterThan(0);
  });

  it("идеальный трансформатор: Zвх = Zн/n²", () => {
    expect(reflectedImpedance(400, 2)).toBe(100);
  });

  it("коэффициент связи k = M/√(L1L2)", () => {
    expect(couplingK(Math.sqrt(0.1 * 0.4), 0.1, 0.4)).toBeCloseTo(1, 12);
  });
});

describe("Нелинейные цепи: Берг и угол отсечки", () => {
  it("угол отсечки: cosθ = (U0 − Uотс)/Um", () => {
    const th = cutoffAngle(0.2, 0.5, 0.8);
    expect(th).toBeCloseTo(Math.acos(-0.375), 12);
  });

  it("при U0 ≥ Uотс + Um отсечки нет (θ = 0)", () => {
    expect(cutoffAngle(1.5, 0.5, 0.8)).toBe(0);
  });

  it("θ = π/2: γ0 = 1/π, γ1 = 1/2", () => {
    expect(berg0(Math.PI / 2)).toBeCloseTo(1 / Math.PI, 12);
    expect(berg1(Math.PI / 2)).toBeCloseTo(0.5, 12);
  });

  it("θ = π: γ0 = 1, γ1 = 1 (полное проводение)", () => {
    expect(berg0(Math.PI)).toBeCloseTo(1, 12);
    expect(berg1(Math.PI)).toBeCloseTo(1, 12);
  });

  it("замкнутая формула γk совпадает с численным интегралом", () => {
    for (const k of [2, 3, 4]) {
      for (const th of [0.6, 1.2, 2.2]) {
        expect(bergK(th, k)).toBeCloseTo(bergKNumeric(th, k), 4);
      }
    }
  });

  it("оптимальный угол отсечки: ~120° для 1-й гармоники, ~60° для 2-й", () => {
    expect((optimalCutoff(1) * 180) / Math.PI).toBeGreaterThan(105);
    expect((optimalCutoff(1) * 180) / Math.PI).toBeLessThan(135);
    expect((optimalCutoff(2) * 180) / Math.PI).toBeGreaterThan(45);
    expect((optimalCutoff(2) * 180) / Math.PI).toBeLessThan(75);
  });
});

describe("RC-фильтры", () => {
  it("ФНЧ на частоте среза: |H| = 1/√2, фаза −45°", () => {
    const R = 1000;
    const C = 1e-6;
    const h = rcLowPass(1000, R, C);
    expect(Math.hypot(h.re, h.im)).toBeCloseTo(Math.SQRT1_2, 9);
    expect(Math.atan2(h.im, h.re)).toBeCloseTo(-Math.PI / 4, 9);
  });
});
