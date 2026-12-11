import type { Lang } from "../lib/progress";
import {
  butterworthOrder,
  characteristicZ,
  cutoffAngle,
  seriesImpedance,
  seriesQ,
  cAbs,
  seriesRlcRoots,
} from "../lib/physics";
import type { SchematicSpec } from "../schematics/types";
import {
  schCoupledCoils,
  schDeltaStar,
  schDiodeBias,
  schDivider,
  schFilterResponse,
  schLc,
  schOhm,
  schOpAmpNonInverting,
  schPower,
  schPulseTrain,
  schRc,
  schRcTransient,
  schRl,
  schRlc,
  schSeriesParallel,
  schSquareWave,
  schTSection,
} from "../schematics/templates";

export type TopicId =
  | "ohm"
  | "series-parallel"
  | "kirchhoff"
  | "delta-star"
  | "power"
  | "ac-impedance"
  | "ac-capacitor"
  | "resonance"
  | "q-factor"
  | "transient"
  | "rlc-regime"
  | "fourier"
  | "pulse-spectrum"
  | "fourpole"
  | "nonlinear"
  | "filter-order"
  | "mutual"
  | "opamp";

export interface Topic {
  id: TopicId;
  ru: string;
  en: string;
  course: 1 | 2;
}

export const TOPICS: Topic[] = [
  { id: "ohm", ru: "Закон Ома", en: "Ohm's law", course: 1 },
  { id: "series-parallel", ru: "Соединения R", en: "Resistor networks", course: 1 },
  { id: "kirchhoff", ru: "Кирхгоф и делители", en: "Kirchhoff & dividers", course: 1 },
  { id: "delta-star", ru: "Δ ↔ Y", en: "Δ ↔ Y", course: 1 },
  { id: "power", ru: "Мощность", en: "Power", course: 1 },
  { id: "ac-impedance", ru: "Импеданс RL", en: "RL impedance", course: 1 },
  { id: "ac-capacitor", ru: "Импеданс RC", en: "RC impedance", course: 1 },
  { id: "resonance", ru: "Резонанс f₀", en: "Resonance f₀", course: 1 },
  { id: "q-factor", ru: "Добротность Q", en: "Quality factor Q", course: 1 },
  { id: "transient", ru: "Переходные τ", en: "Transient τ", course: 1 },
  { id: "rlc-regime", ru: "RLC-корни", en: "RLC roots", course: 1 },
  { id: "fourier", ru: "Гармоники Фурье", en: "Fourier harmonics", course: 2 },
  { id: "pulse-spectrum", ru: "Спектр импульсов", en: "Pulse spectrum", course: 2 },
  { id: "fourpole", ru: "Четырёхполюсник", en: "Two-port", course: 2 },
  { id: "nonlinear", ru: "Угол отсечки", en: "Conduction angle", course: 2 },
  { id: "filter-order", ru: "Порядок фильтра", en: "Filter order", course: 2 },
  { id: "mutual", ru: "Взаимоиндукция", en: "Mutual inductance", course: 2 },
  { id: "opamp", ru: "ОУ: усиление", en: "Op-amp gain", course: 2 },
];

export function topicLabel(id: TopicId, lang: Lang): string {
  const t = TOPICS.find((x) => x.id === id);
  return t ? t[lang] : id;
}

export interface Task {
  id: string;
  topic: TopicId;
  title: string;
  statement: string;
  answer: number;
  unit: string;
  tolerance: number;
  solution: string;
  /** Схема или график, построенные по параметрам задачи. */
  schematic?: SchematicSpec;
}

const rnd = (min: number, max: number, step = 1) => {
  const n = Math.floor((max - min) / step);
  return min + Math.floor(Math.random() * (n + 1)) * step;
};
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
/** Число в локали: запятая в русском, точка в английском. */
export const num = (v: number, digits = 2, lang: Lang = "ru"): string => {
  const s = Number(v.toFixed(digits)).toString();
  return lang === "ru" ? s.replace(".", ",") : s;
};

/** Выбор строки по языку. */
const tr = (lang: Lang, r: string, e: string) => (lang === "ru" ? r : e);

export function generateTask(topic: TopicId, lang: Lang = "ru"): Task {
  const base = { id: `${topic}-${Date.now()}-${Math.floor(Math.random() * 1e4)}`, topic, tolerance: 0.01 };
  const n = (v: number, d = 2) => num(v, d, lang);
  switch (topic) {
    case "ohm": {
      const U = rnd(6, 60, 2);
      const R = rnd(10, 300, 10);
      const I = U / R;
      return {
        ...base,
        title: tr(lang, "Закон Ома для участка цепи", "Ohm's law for a circuit section"),
        statement: tr(
          lang,
          `К резистору $R = ${R}$ Ом приложено напряжение $U = ${U}$ В. Найди ток $I$ через резистор.`,
          `A voltage $U = ${U}$ V is applied across a resistor $R = ${R}$ Ω. Find the current $I$ through it.`,
        ),
        answer: I,
        unit: tr(lang, "А", "A"),
        schematic: schOhm({ U, R }),
        solution: `$I = \\frac{U}{R} = \\frac{${U}}{${R}} = ${n(I, 3)}$ ${tr(lang, "А", "A")}.`,
      };
    }
    case "series-parallel": {
      const R1 = rnd(10, 100, 10);
      const R2 = rnd(10, 200, 10);
      const R3 = rnd(10, 200, 10);
      const Rp = (R2 * R3) / (R2 + R3);
      const Req = R1 + Rp;
      return {
        ...base,
        title: tr(lang, "Смешанное соединение", "Mixed connection"),
        statement: tr(
          lang,
          `$R_1 = ${R1}$ Ом включён последовательно с параллельной парой $R_2 = ${R2}$ Ом и $R_3 = ${R3}$ Ом. Найди эквивалентное сопротивление (Ом).`,
          `$R_1 = ${R1}$ Ω is in series with the parallel pair $R_2 = ${R2}$ Ω and $R_3 = ${R3}$ Ω. Find the equivalent resistance (Ω).`,
        ),
        answer: Req,
        unit: tr(lang, "Ом", "Ω"),
        schematic: schSeriesParallel({ R1, R2, R3 }),
        solution: `$R_{23} = \\frac{R_2 R_3}{R_2 + R_3} = \\frac{${R2}\\cdot${R3}}{${R2 + R3}} = ${n(Rp)}$ ${tr(lang, "Ом", "Ω")}; $R_{eq} = R_1 + R_{23} = ${n(Req)}$ ${tr(lang, "Ом", "Ω")}.`,
      };
    }
    case "kirchhoff": {
      const E = rnd(6, 24, 1);
      const R1 = rnd(10, 100, 10);
      const R2 = rnd(10, 100, 10);
      const U2 = (E * R2) / (R1 + R2);
      return {
        ...base,
        title: tr(lang, "Делитель напряжения", "Voltage divider"),
        statement: tr(
          lang,
          `Источник $E = ${E}$ В нагружен на последовательную цепь из $R_1 = ${R1}$ Ом и $R_2 = ${R2}$ Ом. Найди напряжение на $R_2$ (В).`,
          `A source $E = ${E}$ V feeds a series circuit of $R_1 = ${R1}$ Ω and $R_2 = ${R2}$ Ω. Find the voltage across $R_2$ (V).`,
        ),
        answer: U2,
        unit: tr(lang, "В", "V"),
        schematic: schDivider({ E, R1, R2 }),
        solution: `$I = \\frac{E}{R_1+R_2} = ${n(E / (R1 + R2), 4)}$ ${tr(lang, "А", "A")}. $U_2 = I R_2 = E\\frac{R_2}{R_1+R_2} = ${E}\\cdot\\frac{${R2}}{${R1 + R2}} = ${n(U2)}$ ${tr(lang, "В", "V")}.`,
      };
    }
    case "delta-star": {
      const a = rnd(10, 60, 10);
      const b = rnd(10, 60, 10);
      const c = rnd(10, 60, 10);
      const S = a + b + c;
      const Ra = (a * c) / S;
      return {
        ...base,
        title: tr(lang, "Треугольник → звезда", "Delta → star"),
        statement: tr(
          lang,
          `Треугольник образован резисторами $R_{12} = ${a}$ Ом, $R_{23} = ${b}$ Ом, $R_{31} = ${c}$ Ом. Найди луч звезды $R_1$, прилегающий к вершинам 12 и 31 (Ом).`,
          `A delta is formed by $R_{12} = ${a}$ Ω, $R_{23} = ${b}$ Ω, $R_{31} = ${c}$ Ω. Find the star arm $R_1$ adjacent to vertices 12 and 31 (Ω).`,
        ),
        answer: Ra,
        unit: tr(lang, "Ом", "Ω"),
        schematic: schDeltaStar({ R12: a, R23: b, R31: c, highlight: "R1" }),
        solution: `$R_1 = \\frac{R_{12} R_{31}}{R_{12}+R_{23}+R_{31}} = \\frac{${a}\\cdot${c}}{${S}} = ${n(Ra, 3)}$ ${tr(lang, "Ом", "Ω")}.`,
      };
    }
    case "power": {
      const I = rnd(1, 10, 1) / 2;
      const R = rnd(10, 100, 10);
      const P = I * I * R;
      return {
        ...base,
        title: tr(lang, "Мощность в резисторе", "Power in a resistor"),
        statement: tr(
          lang,
          `Через резистор $R = ${R}$ Ом протекает ток $I = ${n(I, 1)}$ А. Найди мощность, выделяющуюся в нём (Вт).`,
          `A current $I = ${n(I, 1)}$ A flows through a resistor $R = ${R}$ Ω. Find the power dissipated in it (W).`,
        ),
        answer: P,
        unit: tr(lang, "Вт", "W"),
        schematic: schPower({ I, R }),
        solution: `$P = I^2 R = ${n(I, 1)}^2\\cdot${R} = ${n(P)}$ ${tr(lang, "Вт", "W")}.`,
      };
    }
    case "ac-impedance": {
      const R = rnd(10, 100, 10);
      const Lm = rnd(10, 200, 10);
      const f = rnd(50, 500, 50);
      const w = 2 * Math.PI * f;
      const XL = w * (Lm / 1000);
      const Z = cAbs(seriesImpedance(R, Lm / 1000, 1e9, w));
      return {
        ...base,
        title: tr(lang, "Комплексное сопротивление RL", "Complex impedance RL"),
        statement: tr(
          lang,
          `Последовательно включены $R = ${R}$ Ом и $L = ${Lm}$ мГн. Частота $f = ${f}$ Гц. Найди модуль сопротивления $|Z|$ (Ом).`,
          `$R = ${R}$ Ω and $L = ${Lm}$ mH are connected in series. The frequency is $f = ${f}$ Hz. Find the impedance magnitude $|Z|$ (Ω).`,
        ),
        answer: Z,
        unit: tr(lang, "Ом", "Ω"),
        schematic: schRl({ R, L: Lm, f }),
        solution: `$X_L = 2\\pi f L = ${n(XL)}$ ${tr(lang, "Ом", "Ω")}; $|Z| = \\sqrt{R^2 + X_L^2} = \\sqrt{${R}^2 + ${n(XL)}^2} = ${n(Z)}$ ${tr(lang, "Ом", "Ω")}.`,
      };
    }
    case "ac-capacitor": {
      const R = rnd(10, 100, 10);
      const Cm = rnd(1, 50, 1);
      const f = rnd(50, 500, 50);
      const w = 2 * Math.PI * f;
      const XC = 1 / (w * (Cm / 1e6));
      const Z = Math.hypot(R, XC);
      return {
        ...base,
        title: tr(lang, "Комплексное сопротивление RC", "Complex impedance RC"),
        statement: tr(
          lang,
          `Последовательно включены $R = ${R}$ Ом и $C = ${Cm}$ мкФ. Частота $f = ${f}$ Гц. Найди модуль сопротивления $|Z|$ (Ом).`,
          `$R = ${R}$ Ω and $C = ${Cm}$ µF are connected in series. The frequency is $f = ${f}$ Hz. Find the impedance magnitude $|Z|$ (Ω).`,
        ),
        answer: Z,
        unit: tr(lang, "Ом", "Ω"),
        schematic: schRc({ R, C: Cm, f }),
        solution: `$X_C = \\frac{1}{2\\pi f C} = ${n(XC)}$ ${tr(lang, "Ом", "Ω")}; $|Z| = \\sqrt{R^2 + X_C^2} = ${n(Z)}$ ${tr(lang, "Ом", "Ω")}.`,
      };
    }
    case "resonance": {
      const Lm = rnd(10, 200, 10);
      const Cm = rnd(1, 100, 1);
      const L = Lm / 1000;
      const C = Cm / 1e6;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return {
        ...base,
        title: tr(lang, "Резонансная частота", "Resonant frequency"),
        statement: tr(
          lang,
          `Контур содержит $L = ${Lm}$ мГн и $C = ${Cm}$ мкФ. Найди резонансную частоту $f_0$ (Гц).`,
          `A circuit contains $L = ${Lm}$ mH and $C = ${Cm}$ µF. Find the resonant frequency $f_0$ (Hz).`,
        ),
        answer: f0,
        unit: tr(lang, "Гц", "Hz"),
        schematic: schLc({ L: Lm, C: Cm }),
        solution: `$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${n(L, 4)}\\cdot${n(C, 8)}}} = ${n(f0)}$ ${tr(lang, "Гц", "Hz")}.`,
      };
    }
    case "q-factor": {
      const Lm = rnd(10, 200, 10);
      const Cm = rnd(1, 100, 1);
      const R = rnd(1, 50, 1);
      const Q = seriesQ(R, Lm / 1000, Cm / 1e6);
      const rho = characteristicZ(Lm / 1000, Cm / 1e6);
      return {
        ...base,
        title: tr(lang, "Добротность контура", "Circuit quality factor"),
        statement: tr(
          lang,
          `Последовательный контур: $R = ${R}$ Ом, $L = ${Lm}$ мГн, $C = ${Cm}$ мкФ. Найди добротность $Q$.`,
          `Series circuit: $R = ${R}$ Ω, $L = ${Lm}$ mH, $C = ${Cm}$ µF. Find the quality factor $Q$.`,
        ),
        answer: Q,
        unit: "",
        schematic: schRlc({ R, L: Lm, C: Cm, source: false }),
        solution: `$\\rho = \\sqrt{L/C} = ${n(rho)}$ ${tr(lang, "Ом", "Ω")}; $Q = \\frac{\\rho}{R} = \\frac{${n(rho)}}{${R}} = ${n(Q)}$.`,
      };
    }
    case "transient": {
      const Rk = rnd(1, 20, 1);
      const Cm = rnd(10, 200, 10);
      const tau = Rk * 1000 * (Cm * 1e-6); // с
      return {
        ...base,
        title: tr(lang, "Постоянная времени RC", "RC time constant"),
        statement: tr(
          lang,
          `Цепь RC: $R = ${Rk}$ кОм, $C = ${Cm}$ мкФ. Найди постоянную времени $\\tau$ (мс).`,
          `RC circuit: $R = ${Rk}$ kΩ, $C = ${Cm}$ µF. Find the time constant $\\tau$ (ms).`,
        ),
        answer: tau * 1000,
        unit: tr(lang, "мс", "ms"),
        schematic: schRcTransient({ R: Rk, C: Cm, tau: tau * 1000 }),
        solution: `$\\tau = RC = ${Rk}\\cdot10^3 \\cdot ${Cm}\\cdot10^{-6} = ${n(tau * 1000)}$ ${tr(lang, "мс", "ms")}. ${tr(lang, "Через τ конденсатор зарядится на 63.2%.", "After τ the capacitor is charged to 63.2%.")}`,
      };
    }
    case "rlc-regime": {
      const Lm = rnd(10, 100, 10);
      const Cm = rnd(10, 100, 10);
      const R = rnd(5, 60, 5);
      const L = Lm / 1000;
      const C = Cm / 1e6;
      const roots = seriesRlcRoots(R, L, C);
      const wd = roots.omegaD;
      return {
        ...base,
        title: tr(lang, "Свободные колебания RLC", "RLC free oscillations"),
        statement: tr(
          lang,
          `В последовательном контуре $R = ${R}$ Ом, $L = ${Lm}$ мГн, $C = ${Cm}$ мкФ. Найди частоту свободных колебаний $\\omega_{св} = \\sqrt{\\omega_0^2 - \\alpha^2}$ (рад/с).`,
          `In a series circuit $R = ${R}$ Ω, $L = ${Lm}$ mH, $C = ${Cm}$ µF. Find the free-oscillation frequency $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}$ (rad/s).`,
        ),
        answer: wd,
        unit: tr(lang, "рад/с", "rad/s"),
        schematic: schRlc({ R, L: Lm, C: Cm, source: false }),
        solution: `$\\alpha = \\frac{R}{2L} = ${n(roots.alpha, 1)}$ ${tr(lang, "с⁻¹", "s⁻¹")}; $\\omega_0 = \\frac{1}{\\sqrt{LC}} = ${n(roots.omega0, 1)}$ ${tr(lang, "рад/с", "rad/s")}; $\\omega_d = \\sqrt{\\omega_0^2-\\alpha^2} = ${n(wd, 1)}$ ${tr(lang, "рад/с", "rad/s")}.`,
      };
    }
    case "fourier": {
      const U = rnd(1, 10, 1);
      const k = pick([1, 3, 5]);
      const A = (4 * U) / (Math.PI * k);
      return {
        ...base,
        title: tr(lang, "Гармоника меандра", "Square-wave harmonic"),
        statement: tr(
          lang,
          `Прямоугольный сигнал (меандр) амплитуды $U = ${U}$ В. Найди амплитуду ${k}-й гармоники ряда Фурье (В).`,
          `A square wave of amplitude $U = ${U}$ V. Find the amplitude of the ${k}-th Fourier harmonic (V).`,
        ),
        answer: A,
        unit: tr(lang, "В", "V"),
        schematic: schSquareWave({ U, k }),
        solution: `$A_k = \\frac{4U}{\\pi k} = \\frac{4\\cdot${U}}{\\pi\\cdot${k}} = ${n(A, 3)}$ ${tr(lang, "В (нечётные гармоники меандра).", "V (odd harmonics of a square wave).")}`,
      };
    }
    case "pulse-spectrum": {
      const U = rnd(1, 10, 1);
      const duty = pick([10, 20, 25, 50]);
      const dc = (U * duty) / 100;
      return {
        ...base,
        title: tr(lang, "Постоянная составляющая импульсов", "DC component of pulses"),
        statement: tr(
          lang,
          `Последовательность прямоугольных импульсов амплитуды $U = ${U}$ В со скважностью $q = ${100 / duty}$. Найди постоянную составляющую (В).`,
          `A train of rectangular pulses of amplitude $U = ${U}$ V with duty factor $q = ${100 / duty}$. Find the DC component (V).`,
        ),
        answer: dc,
        unit: tr(lang, "В", "V"),
        schematic: schPulseTrain({ U, duty }),
        solution: `$I_0 = \\frac{U\\tau}{T} = \\frac{U}{q} = \\frac{${U}}{${100 / duty}} = ${n(dc)}$ ${tr(lang, "В", "V")}.`,
      };
    }
    case "fourpole": {
      const R1 = rnd(10, 100, 10);
      const R3 = rnd(10, 100, 10);
      const a11 = 1 + R1 / R3;
      return {
        ...base,
        title: tr(lang, "A-параметр Т-звена", "A-parameter of a T-section"),
        statement: tr(
          lang,
          `Т-звено: продольное сопротивление $R_1 = ${R1}$ Ом, поперечное $R_3 = ${R3}$ Ом (второе продольное $R_2 = 0$). Найди $A_{11}$.`,
          `T-section: series resistance $R_1 = ${R1}$ Ω, shunt $R_3 = ${R3}$ Ω (second series arm $R_2 = 0$). Find $A_{11}$.`,
        ),
        answer: a11,
        unit: "",
        schematic: schTSection({ R1, R2: 0, R3 }),
        solution: `$A_{11} = 1 + \\frac{R_1}{R_3} = 1 + \\frac{${R1}}{${R3}} = ${n(a11, 3)}$.`,
      };
    }
    case "nonlinear": {
      const U0 = rnd(2, 10, 1) / 10;
      const Um = rnd(5, 15, 1) / 10;
      const Ucut = rnd(1, 5, 1) / 10;
      const th = cutoffAngle(U0, Ucut, Um);
      const deg = (th * 180) / Math.PI;
      return {
        ...base,
        title: tr(lang, "Угол отсечки", "Conduction angle"),
        statement: tr(
          lang,
          `Смещение $U_0 = ${n(U0, 1)}$ В, амплитуда $U_m = ${n(Um, 1)}$ В, напряжение отсечки $U_{отс} = ${n(Ucut, 1)}$ В. Найди угол отсечки $\\theta$ (градусы).`,
          `Bias $U_0 = ${n(U0, 1)}$ V, amplitude $U_m = ${n(Um, 1)}$ V, cutoff voltage $U_{cut} = ${n(Ucut, 1)}$ V. Find the conduction angle $\\theta$ (degrees).`,
        ),
        answer: deg,
        unit: "°",
        schematic: schDiodeBias({ U0, Um, Ucut }),
        solution: `$\\cos\\theta = \\frac{U_0-U_{cut}}{U_m} = \\frac{${n(U0, 1)}-${n(Ucut, 1)}}{${n(Um, 1)}} = ${n((U0 - Ucut) / Um, 3)}$; $\\theta = ${n(deg, 1)}^\\circ$.`,
      };
    }
    case "filter-order": {
      const Amin = pick([20, 30, 40, 60]);
      const Amax = pick([1, 2, 3]);
      const Os = pick([1.5, 2, 3, 4]);
      const order = butterworthOrder(Amin, Amax, Os);
      return {
        ...base,
        title: tr(lang, "Порядок фильтра Баттерворта", "Butterworth filter order"),
        statement: tr(
          lang,
          `Нужно: ослабление не более $A_{max} = ${Amax}$ дБ в полосе пропускания (на $\\Omega = 1$) и не менее $A_{min} = ${Amin}$ дБ на частоте $\\Omega_s = ${n(Os, 1)}$. Какой минимальный порядок $n$?`,
          `Required: attenuation of at most $A_{max} = ${Amax}$ dB in the passband (at $\\Omega = 1$) and at least $A_{min} = ${Amin}$ dB at $\\Omega_s = ${n(Os, 1)}$. What is the minimum order $n$?`,
        ),
        answer: order,
        unit: "",
        schematic: schFilterResponse({ Amax, Amin, Os, n: order }),
        solution: `$\\varepsilon^2 = 10^{A_{max}/10}-1$; $n \\ge \\frac{\\lg\\sqrt{\\frac{10^{A_{min}/10}-1}{\\varepsilon^2}}}{\\lg\\Omega_s} \\Rightarrow n = ${order}$.`,
      };
    }
    case "mutual": {
      const L1 = rnd(10, 200, 10);
      const L2 = rnd(10, 200, 10);
      const k = pick([0.2, 0.4, 0.5, 0.6, 0.8]);
      const M = k * Math.sqrt(L1 * L2);
      return {
        ...base,
        title: tr(lang, "Взаимная индуктивность", "Mutual inductance"),
        statement: tr(
          lang,
          `Две катушки $L_1 = ${L1}$ мГн и $L_2 = ${L2}$ мГн с коэффициентом связи $k = ${n(k, 1)}$. Найди $M$ (мГн).`,
          `Two coils $L_1 = ${L1}$ mH and $L_2 = ${L2}$ mH with coupling coefficient $k = ${n(k, 1)}$. Find $M$ (mH).`,
        ),
        answer: M,
        unit: tr(lang, "мГн", "mH"),
        schematic: schCoupledCoils({ L1, L2, k }),
        solution: `$M = k\\sqrt{L_1L_2} = ${n(k, 1)}\\cdot\\sqrt{${L1}\\cdot${L2}} = ${n(M)}$ ${tr(lang, "мГн", "mH")}.`,
      };
    }
    case "opamp": {
      const R1 = rnd(1, 50, 1);
      const R2 = rnd(10, 100, 5);
      const K = 1 + R2 / R1;
      return {
        ...base,
        title: tr(lang, "Неинвертирующий усилитель", "Non-inverting amplifier"),
        statement: tr(
          lang,
          `ОУ включён неинвертирующе: $R_1 = ${R1}$ кОм (на землю), $R_2 = ${R2}$ кОм (в цепи ОС). Найди коэффициент усиления $K = U_{вых}/U_{вх}$.`,
          `An op-amp is connected as a non-inverting amplifier: $R_1 = ${R1}$ kΩ (to ground), $R_2 = ${R2}$ kΩ (in the feedback path). Find the gain $K = U_{out}/U_{in}$.`,
        ),
        answer: K,
        unit: "",
        schematic: schOpAmpNonInverting({ R1, R2 }),
        solution: `$K = 1 + \\frac{R_2}{R_1} = 1 + \\frac{${R2}}{${R1}} = ${n(K, 3)}$.`,
      };
    }
    default:
      return generateTask("ohm", lang);
  }
}
