/**
 * Физические расчёты для тренажёра ТЭЦ.
 * Все функции чистые и покрыты тестами (physics.test.ts).
 */

export const TAU = Math.PI * 2;

export interface Complex {
  re: number;
  im: number;
}

export const cx = (re: number, im = 0): Complex => ({ re, im });
export const cAdd = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
export const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
export const cDiv = (a: Complex, b: Complex): Complex => {
  const d = b.re * b.re + b.im * b.im;
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
export const cAbs = (a: Complex): number => Math.hypot(a.re, a.im);
export const cArg = (a: Complex): number => Math.atan2(a.im, a.re);

/** Комплексное сопротивление последовательного RLC. */
export function seriesImpedance(R: number, L: number, C: number, omega: number): Complex {
  return cx(R, omega * L - 1 / (omega * C));
}

/** Комплексная проводимость параллельного RLC. */
export function parallelAdmittance(R: number, L: number, C: number, omega: number): Complex {
  // Y = 1/R + 1/(jωL) + jωC
  return cx(1 / R, omega * C - 1 / (omega * L));
}

/** Резонансная частота последовательного/параллельного контура. */
export function resonanceOmega(L: number, C: number): number {
  return 1 / Math.sqrt(L * C);
}
export function resonanceFreq(L: number, C: number): number {
  return resonanceOmega(L, C) / TAU;
}

/** Характеристическое (волновое) сопротивление контура ρ = √(L/C). */
export function characteristicZ(L: number, C: number): number {
  return Math.sqrt(L / C);
}

/** Добротность последовательного контура Q = ρ/R. */
export function seriesQ(R: number, L: number, C: number): number {
  return characteristicZ(L, C) / R;
}

/** Добротность параллельного контура Q = R/ρ (R — эквивалентное шунтирующее). */
export function parallelQ(R: number, L: number, C: number): number {
  return R / characteristicZ(L, C);
}

/** Абсолютная полоса пропускания по уровню 1/√2: Δω = ω0/Q. */
export function bandwidth(f0: number, Q: number): number {
  return f0 / Q;
}

/** Затухание контура d = 1/Q. */
export function dampingFactor(Q: number): number {
  return 1 / Q;
}

/** Корни характеристического уравнения последовательного RLC. */
export interface RlcRoots {
  p1: Complex;
  p2: Complex;
  alpha: number;
  omega0: number;
  omegaD: number;
  regime: "aperiodic" | "critical" | "oscillatory";
}

export function seriesRlcRoots(R: number, L: number, C: number): RlcRoots {
  const alpha = R / (2 * L);
  const omega0 = 1 / Math.sqrt(L * C);
  const disc = alpha * alpha - omega0 * omega0;
  const eps = 1e-9 * omega0 * omega0;
  let regime: RlcRoots["regime"];
  if (Math.abs(disc) <= eps) regime = "critical";
  else if (disc > 0) regime = "aperiodic";
  else regime = "oscillatory";
  if (regime === "aperiodic") {
    const s = Math.sqrt(disc);
    return { p1: cx(-alpha + s), p2: cx(-alpha - s), alpha, omega0, omegaD: 0, regime };
  }
  if (regime === "critical") {
    return { p1: cx(-alpha), p2: cx(-alpha), alpha, omega0, omegaD: 0, regime };
  }
  const omegaD = Math.sqrt(-disc);
  return { p1: cx(-alpha, omegaD), p2: cx(-alpha, -omegaD), alpha, omega0, omegaD, regime };
}

/** Постоянная времени RC-цепи. */
export const tauRC = (R: number, C: number) => R * C;
/** Постоянная времени RL-цепи. */
export const tauRL = (L: number, R: number) => L / R;

/** Заряд конденсатора через R от источника E: uC(t) = E(1 − e^(−t/τ)). */
export function rcCharge(t: number, E: number, R: number, C: number): number {
  return E * (1 - Math.exp(-t / tauRC(R, C)));
}

/** Ток при включении RL на постоянное напряжение: i(t) = (E/R)(1 − e^(−t/τ)). */
export function rlCurrent(t: number, E: number, R: number, L: number): number {
  return (E / R) * (1 - Math.exp(-t / tauRL(L, R)));
}

/** Разряд конденсатора: uC(t) = U0 · e^(−t/τ). */
export function rcDischarge(t: number, U0: number, R: number, C: number): number {
  return U0 * Math.exp(-t / tauRC(R, C));
}

/** Колебательный разряд: uC(t) = U0·e^(−αt)·(cos ωд t + α/ωд · sin ωд t). */
export function rlcDischarge(t: number, U0: number, R: number, L: number, C: number): number {
  const { alpha, omegaD, regime } = seriesRlcRoots(R, L, C);
  if (regime === "oscillatory") {
    return U0 * Math.exp(-alpha * t) * (Math.cos(omegaD * t) + (alpha / omegaD) * Math.sin(omegaD * t));
  }
  if (regime === "critical") {
    return U0 * Math.exp(-alpha * t) * (1 + alpha * t);
  }
  const s = Math.sqrt(alpha * alpha - 1 / (L * C));
  const p1 = -alpha + s;
  const p2 = -alpha - s;
  return U0 * (p1 * Math.exp(p2 * t) - p2 * Math.exp(p1 * t)) / (p1 - p2);
}

// ---------- Спектры ----------

/** Спектральная плотность прямоугольного импульса амплитуды U длительности τ. */
export function rectPulseSpectrum(omega: number, U: number, tau: number): number {
  const x = (omega * tau) / 2;
  if (Math.abs(x) < 1e-12) return U * tau;
  return U * tau * Math.abs(Math.sin(x) / x);
}

/** Амплитуда k-й гармоники прямоугольной последовательности (меандр, скважность 2). */
export function squareWaveHarmonic(k: number, U: number): number {
  return k % 2 === 1 ? (4 * U) / (Math.PI * k) : 0;
}

/** Коэффициент ряда Фурье для периодической последовательности импульсов: A_k = 2Uτ/T·|sinc(kπτ/T)|. */
export function pulseTrainHarmonic(k: number, U: number, tau: number, T: number): number {
  if (k === 0) return (U * tau) / T;
  const x = (k * Math.PI * tau) / T;
  return ((2 * U * tau) / T) * Math.abs(Math.sin(x) / x);
}

// ---------- Фильтры ----------

/** Передаточная функция RC ФНЧ: H(jω) = 1/(1 + jωRC). */
export function rcLowPass(omega: number, R: number, C: number): Complex {
  return cDiv(cx(1), cx(1, omega * R * C));
}

/** Передаточная функция RC ФВЧ: H(jω) = jωRC/(1 + jωRC). */
export function rcHighPass(omega: number, R: number, C: number): Complex {
  return cDiv(cx(0, omega * R * C), cx(1, omega * R * C));
}

/** Полином Баттерворта: |H|² = 1/(1 + Ω^(2n)). */
export function butterworthMag2(Omega: number, n: number): number {
  return 1 / (1 + Math.pow(Omega, 2 * n));
}

/** Полином Чебышева T_n(Ω) через рекуррентное соотношение. */
export function chebyshevT(n: number, Omega: number): number {
  if (n === 0) return 1;
  if (n === 1) return Omega;
  if (Math.abs(Omega) <= 1) return Math.cos(n * Math.acos(Omega));
  return Math.cosh(n * Math.acosh(Omega));
}

/** |H|² фильтра Чебышева: 1/(1 + ε²·T_n²(Ω)). */
export function chebyshevMag2(Omega: number, n: number, eps: number): number {
  const t = chebyshevT(n, Omega);
  return 1 / (1 + eps * eps * t * t);
}

/** Ослабление по мощности в дБ: A = −10·lg|H|². */
export function attenuationDb(mag2: number): number {
  return -10 * Math.log10(mag2);
}

/** Порядок фильтра Баттерворта под ослабления Amin на частоте Ωs при Amax на Ω=1. */
export function butterworthOrder(AminDb: number, AmaxDb: number, OmegaS: number): number {
  const eps2 = Math.pow(10, AmaxDb / 10) - 1;
  const k2 = (Math.pow(10, AminDb / 10) - 1) / eps2;
  return Math.max(1, Math.ceil(Math.log10(k2) / (2 * Math.log10(OmegaS))));
}

/** Порядок фильтра Чебышева под заданные требования. */
export function chebyshevOrder(AminDb: number, AmaxDb: number, OmegaS: number): number {
  const eps2 = Math.pow(10, AmaxDb / 10) - 1;
  const k2 = (Math.pow(10, AminDb / 10) - 1) / eps2;
  return Math.max(1, Math.ceil(Math.acosh(Math.sqrt(k2)) / Math.acosh(OmegaS)));
}

// ---------- Четырёхполюсники ----------

/** A-параметры Г-образного звена (последовательно R1, затем параллельно R2). */
export function LsectionA(R1: number, R2: number): number[][] {
  return [
    [1 + R1 / R2, R1],
    [1 / R2, 1],
  ];
}

/** A-параметры Т-звена (R1, R2 продольно и R3 поперечно). */
export function TsectionA(R1: number, R2: number, R3: number): number[][] {
  return mul2(mul2(mul2([[1, R1], [0, 1]], [[1, 0], [1 / R3, 1]]), [[1, R2], [0, 1]]), [[1, 0], [0, 1]]);
}

/** A-параметры П-звена. */
export function PsectionA(R1: number, R2: number, R3: number): number[][] {
  // П-звено: R1,R2 поперечно, R3 продольно
  const a = mul2(mul2([[1, 0], [1 / R1, 1]], [[1, R3], [0, 1]]), [[1, 0], [1 / R2, 1]]);
  return a;
}

export function mul2(a: number[][], b: number[][]): number[][] {
  return [
    [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
    [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
  ];
}

/** Характеристическое сопротивление ЧП: Zc1 = √(A11·A12/(A21·A22)), Zc2 = √(A22·A12/(A21·A11)). */
export function characteristicZ4p(A: number[][], side: 1 | 2 = 1): number {
  const a11 = A[0][0];
  const a12 = A[0][1];
  const a21 = A[1][0];
  const a22 = A[1][1];
  return side === 1 ? Math.sqrt((a11 * a12) / (a21 * a22)) : Math.sqrt((a22 * a12) / (a21 * a11));
}

/** Характеристическая постоянная передачи: e^g = A11 + √(A12·A21) (для обратимого ЧП). */
export function characteristicGamma(A: number[][]): { alpha: number; beta: number } {
  const a11 = A[0][0];
  const a12 = A[0][1];
  const a21 = A[1][0];
  const bc = a12 * a21;
  const rootRe = bc >= 0 ? Math.sqrt(bc) : 0;
  const rootIm = bc >= 0 ? 0 : Math.sqrt(-bc);
  const eg = cx(a11 + rootRe, rootIm);
  return { alpha: Math.log(cAbs(eg)), beta: cArg(eg) };
}

/** Идеальный трансформатор: входное сопротивление через нагрузку, n = N2/N1. */
export function reflectedImpedance(Zload: number, n: number): number {
  return Zload / (n * n);
}

/** Коэффициент связи катушек k = M/√(L1L2). */
export function couplingK(M: number, L1: number, L2: number): number {
  return M / Math.sqrt(L1 * L2);
}

// ---------- Нелинейные цепи ----------

/** Угол отсечки: cos θ = (U0 − Uотс)/Um. */
export function cutoffAngle(U0: number, Ucut: number, Um: number): number {
  const c = (U0 - Ucut) / Um;
  if (c >= 1) return 0;
  if (c <= -1) return Math.PI;
  return Math.acos(c);
}

/** Коэффициент Берга γ0(θ). */
export function berg0(theta: number): number {
  return (Math.sin(theta) - theta * Math.cos(theta)) / Math.PI;
}

/** Коэффициент Берга γ1(θ). */
export function berg1(theta: number): number {
  return (theta - Math.sin(theta) * Math.cos(theta)) / Math.PI;
}

/** Коэффициент Берга γk(θ) для k ≥ 2. */
export function bergK(theta: number, k: number): number {
  if (k === 0) return berg0(theta);
  if (k === 1) return berg1(theta);
  return (
    (2 / Math.PI) *
    (Math.sin((k - 1) * theta) / (k - 1) +
      Math.sin((k + 1) * theta) / (k + 1) -
      (2 * Math.cos(theta) * Math.sin(k * theta)) / k) /
    2
  );
}

/** Численное интегрирование γk как контроль для bergK. */
export function bergKNumeric(theta: number, k: number, steps = 20000): number {
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const th = ((i + 0.5) / steps) * theta;
    const val = Math.cos(th) - Math.cos(theta);
    sum += val * Math.cos(k * th);
  }
  return ((2 / Math.PI) * sum * theta) / steps;
}

/** Оптимальный угол отсечки для k-й гармоники: максимум γk(θ)/(1−cos θ), рад. */
export function optimalCutoff(k: number): number {
  const coeff = (th: number) => {
    const g = k === 0 ? berg0(th) : k === 1 ? berg1(th) : bergK(th, k);
    return g / (1 - Math.cos(th));
  };
  let best = 0;
  let bestVal = -Infinity;
  for (let deg = 1; deg <= 180; deg += 0.25) {
    const th = (deg * Math.PI) / 180;
    const v = coeff(th);
    if (v > bestVal) {
      bestVal = v;
      best = th;
    }
  }
  return best;
}
