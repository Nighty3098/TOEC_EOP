import type { SchItem, SchematicSpec } from "./types";
import {
  schDiodeBias,
  schDistortionless,
  schFeedback,
  schFilterResponse,
  schPoleMap,
  schReactance,
  schSine,
  schSpectrum,
  schStepResponse,
  schTwoPort,
  schVi,
  spec,
  S,
} from "./templates";

/** Последовательность прямоугольных импульсов с подписями τи и T. */
function pulseTrain(p: { duty: number; uLabel?: string }): SchematicSpec {
  const hi = 60;
  const lo = 125;
  const period = 120;
  const on = period * p.duty;
  const pts: Array<[number, number]> = [[60, lo]];
  for (let x = 60; x < 480; x += period) {
    pts.push([x, hi], [x + on, hi], [x + on, lo], [x + period, lo]);
  }
  return spec(
    [
      S.AXIS(55, 105, 495, 105, "t"),
      S.POLY(pts, "var(--ink-2)"),
      S.TXT(48, hi + 4, p.uLabel ?? "U", { anchor: "end", size: 10 }),
      S.TXT(48, lo + 4, "0", { anchor: "end", size: 10 }),
      S.ARR(60, 160, 60 + on, 160, "τи"),
      S.ARR(60, 182, 60 + period, 182, "T"),
    ],
    { height: 200, label: "Импульсная последовательность" },
  );
}

/** Ток в RL-цепи для L и 3L. */
function rlCompare(): SchematicSpec {
  const x0 = 80;
  const x1 = 480;
  const y0 = 140;
  const yTop = 50;
  const curve = (tau: number): Array<[number, number]> =>
    Array.from({ length: 120 }, (_, i): [number, number] => {
      const t = i / 119;
      return [x0 + t * (x1 - x0), y0 - (1 - Math.exp(-t / tau)) * (y0 - yTop)];
    });
  return spec(
    [
      S.AXIS(x0 - 10, y0, x1, y0, "t"),
      S.AXIS(x0, y0 + 10, x0, yTop - 10, "i"),
      S.POLY(curve(0.25), "var(--copper)"),
      S.POLY(curve(0.65), "var(--teal)", true),
      S.TXT(x1 - 5, yTop, "L", { anchor: "end", size: 10, color: "var(--copper)" }),
      S.TXT(x1 - 5, yTop + 14, "3L", { anchor: "end", size: 10, color: "var(--teal)" }),
      S.TXT(280, 175, "τ = L/R: больше L → длиннее переходный процесс", { anchor: "middle", size: 10 }),
    ],
    { height: 190, label: "Влияние индуктивности на переходный процесс" },
  );
}

/** Дельта-функция. */
function deltaFn(): SchematicSpec {
  return spec(
    [
      S.AXIS(100, 110, 470, 110, "t"),
      S.ARR(280, 110, 280, 50, "", "var(--copper)"),
      S.TXT(292, 55, "δ(t)", { size: 12 }),
      S.TXT(280, 145, "δ(t) = 0 при t ≠ 0,  ∫ δ(t) dt = 1", { anchor: "middle", size: 11 }),
    ],
    { height: 170, label: "Дельта-функция" },
  );
}

/** Спектр тока нелинейного элемента с отмеченной 9-й гармоникой. */
function nonlinearHarmonics(): SchematicSpec {
  return spec(
    [
      S.AXIS(60, 140, 500, 140, "ω"),
      ...Array.from({ length: 9 }, (_, i): SchItem => {
        const k = i + 1;
        const x = 80 + k * 42;
        const y = 140 - 62 / k;
        return S.LINE(x, 140, x, y, false, false, k === 9 ? "var(--red)" : undefined);
      }),
      S.TXT(458, 118, "9-я", { anchor: "middle", size: 9, color: "var(--red)" }),
      S.TXT(280, 170, "ω₁ = 3551 рад/с ⇒ f₉ = 9·f₁ ≈ 5,09 кГц", { anchor: "middle", size: 10 }),
    ],
    { height: 190, label: "Гармоники тока нелинейного элемента" },
  );
}

/** Идеальный ФНЧ. */
function idealLpf(): SchematicSpec {
  return spec(
    [
      S.AXIS(70, 145, 490, 145, "ω"),
      S.AXIS(70, 145, 70, 45, "|H|"),
      S.POLY([[70, 55], [300, 55], [300, 145], [480, 145]], "var(--copper)"),
      S.LINE(70, 55, 300, 55, true, true, "var(--green)"),
      S.TXT(180, 40, "1", { anchor: "middle", size: 10 }),
      S.TXT(305, 165, "ωс", { size: 10 }),
      S.TXT(280, 185, "идеальный ФНЧ: |H| = 1 в ПП, 0 в ПН, линейная ФЧХ", { anchor: "middle", size: 10 }),
    ],
    { height: 210, label: "Идеальный фильтр нижних частот" },
  );
}

/** Идеальный ФВЧ. */
function idealHpf(): SchematicSpec {
  return spec(
    [
      S.AXIS(70, 145, 490, 145, "ω"),
      S.AXIS(70, 145, 70, 45, "|H|"),
      S.POLY([[70, 145], [250, 145], [250, 55], [480, 55]], "var(--copper)"),
      S.LINE(250, 55, 480, 55, true, true, "var(--green)"),
      S.TXT(255, 165, "ωс", { size: 10 }),
      S.TXT(280, 185, "идеальный ФВЧ: |H| = 0 до ωс, 1 выше", { anchor: "middle", size: 10 }),
    ],
    { height: 210, label: "Идеальный фильтр верхних частот" },
  );
}

/** Свёртка / интеграл Дюамеля как блок. */
function convBlock(label: string): SchematicSpec {
  return spec(
    [
      S.RECT(60, 80, 90, 45, "var(--card)"),
      S.TXT(105, 108, "x(t)", { anchor: "middle", size: 11 }),
      S.ARR(160, 103, 210, 103),
      S.RECT(210, 70, 140, 65, "var(--card)"),
      S.TXT(280, 98, "h(t)", { anchor: "middle", size: 13 }),
      S.TXT(280, 116, label, { anchor: "middle", size: 9 }),
      S.ARR(350, 103, 410, 103),
      S.TXT(445, 108, "y(t)", { anchor: "middle", size: 11 }),
    ],
    { height: 190, label: "Линейная цепь" },
  );
}

/** Схемы к вопросам EIOS, у которых нет исходной картинки из Moodle. */
export const questionSchematicsEios: Record<string, SchematicSpec> = {
  "eios-1-q17": rlCompare(),
  "eios-2-q2": schStepResponse({ kind: "h" }),
  "eios-2-q5": deltaFn(),
  "eios-2-q10": convBlock("y = x ∗ h"),
  "eios-2-q17": convBlock("y = ∫ x′·g dτ"),
  "eios-2-q18": deltaFn(),
  "eios-2-q19": schStepResponse({ kind: "g" }),
  "eios-3-q1": schSine({ Um: 10 }),
  "eios-3-q5": pulseTrain({ duty: 0.1 }),
  "eios-3-q12": schReactance({ kind: "C" }),
  "eios-3-q13": schSpectrum({ duty: 0.4, n: 10, label: "τи/T = 2/5 ⇒ нули огибающей на 5, 10…" }),
  "eios-3-q16": pulseTrain({ duty: 7.5 / 12.6, uLabel: "U_m" }),
  "eios-3-q7": schDistortionless(),
  "eios-3-q18": schDistortionless(),
  "eios-5-q1": schTwoPort({ cascade: true }),
  "eios-6-q6": nonlinearHarmonics(),
  "eios-6-q11": schVi({ E: 6, Rg: 1000, kind: "diode", staticPoint: true }),
  "eios-6-q15": schDiodeBias({ U0: 0.4, Um: 3.1, Ucut: 0.6 }),
  "eios-7-q14": schPoleMap({ poles: [[-4.4, 7.1]] }),
  "eios-8-q10": schFeedback({ oscillator: true }),
  "eios-8-q16": schPoleMap({ poles: [[0, 5]] }),
  "eios-8-q24": schFeedback({ oscillator: true }),
  "eios-9-q5": idealLpf(),
  "eios-9-q6": idealLpf(),
  "eios-9-q7": schFilterResponse({ Amax: 3, Amin: 20, Os: 1.5, n: 3 }),
  "eios-9-q16": schFilterResponse({ Amax: 2.5, Amin: 27, Os: 2.4, n: 3 }),
  "eios-9-q20": idealLpf(),
  "eios-9-q22": idealHpf(),
};
