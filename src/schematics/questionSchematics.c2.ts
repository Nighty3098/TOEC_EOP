import type { SchItem, SchematicSpec } from "./types";
import {
  schBerg,
  schBridgeEqualizer,
  schButterCheb,
  schDistortionless,
  schDualTanks,
  schFeedback,
  schFilterResponse,
  schFoster,
  schLadder,
  schOpAmpInverting,
  schPoleMap,
  schSpectrum,
  schStepResponse,
  schTwoPort,
  schVi,
  schWien,
  spec,
  S,
} from "./templates";

/** Реактивный двухполюсник: монотонный рост X(ω) между полюсами, нули и полюсы. */
function reactancePlot(p: { marks?: boolean; label?: string } = {}): SchematicSpec {
  const y0 = 110;
  const items: SchItem[] = [
    S.AXIS(70, y0, 500, y0, "ω"),
    S.AXIS(70, 195, 70, 30, "X"),
    S.TXT(80, 18, p.label ?? "X(ω) растёт между резонансами", { size: 10 }),
  ];
  const poles = [150, 260, 380];
  const branches: Array<[number, number]> = [
    [80, poles[0]],
    ...poles.slice(0, -1).map((x, i): [number, number] => [x, poles[i + 1]]),
    [poles[poles.length - 1], 480],
  ];
  branches.forEach(([a, b], i) => {
    items.push(S.POLY([[a, i === 0 ? y0 : 195], [b, 30]], "var(--copper)"));
  });
  poles.forEach((x) => items.push(S.LINE(x, 30, x, 195, true, true)));
  if (p.marks) {
    poles.forEach((x) => items.push(S.TXT(x + 4, 50, "Z → ∞", { size: 9, color: "var(--red)" })));
    [80, 205, 320, 430].forEach((x) => items.push(S.DOT(x, y0, "Z = 0", 5, 15)));
  }
  return spec(items, { height: 210, label: "Реактивный двухполюсник" });
}

/** Две импульсные характеристики / задержка импульса. */
function pulseDelay(): SchematicSpec {
  return spec(
    [
      S.AXIS(60, 120, 500, 120, "t"),
      S.POLY([[100, 120], [100, 55], [200, 55], [200, 120]], "var(--copper)"),
      S.POLY([[150, 120], [150, 55], [250, 55], [250, 120]], "var(--teal)", true),
      S.TXT(100, 40, "f(t)", { size: 10, color: "var(--copper)" }),
      S.TXT(255, 40, "f(t − t₀)", { size: 10, color: "var(--teal)" }),
      S.TXT(280, 160, "|F(jω)| не меняется, фаза: φ − ωt₀", { anchor: "middle", size: 11 }),
    ],
    { height: 180 },
  );
}

/** Спектр тока при квадратичной ВАХ. */
function quadraticSpectrum(): SchematicSpec {
  return spec(
    [
      S.AXIS(80, 140, 480, 140, "ω"),
      S.LINE(160, 140, 160, 55, false, false, "var(--copper)"),
      S.LINE(320, 140, 320, 75, false, false, "var(--copper)"),
      S.DOT(160, 55, "0", -4, -6),
      S.DOT(320, 75, "2ω", -6, -6),
      S.TXT(280, 170, "i = a·u² при u = U_m cos ωt: постоянная + 2-я гармоника", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  );
}

/** Фазовая характеристика корректора 1-го порядка. */
function phaseEqualizer(): SchematicSpec {
  const x0 = 80;
  const x1 = 480;
  const y0 = 110;
  const yOf = (x: number) => y0 + (2 * Math.atan(((x - x0) / (x1 - x0)) * 4) / Math.PI) * 55;
  return spec(
    [
      S.AXIS(x0 - 10, y0, x1, y0, "ω"),
      S.AXIS(x0, 60, x0, 175, "φ"),
      S.POLY(Array.from({ length: 140 }, (_, i): [number, number] => {
        const x = x0 + ((x1 - x0) * i) / 139;
        return [x, yOf(x)];
      }), "var(--copper)"),
      S.LINE(x0, y0 + 55, x1, y0 + 55, true, true),
      S.TXT(x1 - 4, y0 + 51, "−π", { anchor: "end", size: 9 }),
      S.TXT(x0 + 4, y0 + 26, "−π/2", { size: 9 }),
      S.TXT(280, 40, "φ(ω) = −2·arctg(ωτ)", { anchor: "middle", size: 12 }),
    ],
    { height: 200 },
  );
}

/** Линейные и нелинейные искажения: спектры. */
function distortionSpectra(): SchematicSpec {
  return spec(
    [
      S.TXT(150, 30, "линейные", { anchor: "middle", size: 10 }),
      S.AXIS(60, 120, 250, 120, "ω"),
      S.LINE(100, 120, 100, 55),
      S.LINE(150, 120, 150, 75),
      S.LINE(200, 120, 200, 95),
      S.TXT(150, 150, "амплитуды/фазы меняются", { anchor: "middle", size: 9 }),
      S.TXT(420, 30, "нелинейные", { anchor: "middle", size: 10 }),
      S.AXIS(330, 120, 520, 120, "ω"),
      S.LINE(370, 120, 370, 55, false, false, "var(--copper)"),
      S.LINE(405, 120, 405, 75, false, false, "var(--copper)"),
      S.LINE(440, 120, 440, 90, false, false, "var(--copper)"),
      S.LINE(470, 120, 470, 105, false, false, "var(--red)"),
      S.LINE(495, 120, 495, 112, false, false, "var(--red)"),
      S.TXT(420, 150, "появляются новые гармоники", { anchor: "middle", size: 9 }),
    ],
    { height: 180 },
  );
}

/** Амплитудная характеристика автогенератора: мягкий и жёсткий режимы. */
function ampCharacteristic(): SchematicSpec {
  return spec(
    [
      S.AXIS(80, 150, 480, 150, "U_m"),
      S.AXIS(80, 150, 80, 40, "K·β"),
      S.LINE(80, 70, 480, 70, true, false, "var(--ink-3)"),
      S.TXT(60, 74, "1/β", { anchor: "end", size: 10 }),
      S.POLY([[90, 50], [180, 88], [280, 112], [400, 130], [470, 138]], "var(--copper)"),
      S.TXT(460, 45, "мягкий", { anchor: "end", size: 10, color: "var(--copper)" }),
      S.POLY([[90, 140], [160, 125], [210, 108], [250, 88], [290, 66], [330, 58], [400, 78], [470, 110]], "var(--teal)", true),
      S.TXT(460, 30, "жёсткий", { anchor: "end", size: 10, color: "var(--teal)" }),
      S.DOT(95, 70, "устойчивая амплитуда", 6, -8),
    ],
    { height: 190 },
  );
}

/** Схемы к вопросам 2-го курса. */
export const questionSchematicsCourse2: Record<string, SchematicSpec> = {
  /* ===== Лекция 1: временной метод ===== */
  "c2l01-q1": schStepResponse({ kind: "input" }),
  "c2l01-q2": schStepResponse({ kind: "both" }),
  "c2l01-q4": spec(
    [
      S.DOT(70, 70, "u₁", -6, -8),
      S.W("M70,70 L120,70"),
      S.R(120, 70, 250, 70, "R", ""),
      S.W("M250,70 L330,70"),
      S.C(330, 70, 330, 140, "C", ""),
      S.W("M330,140 L180,140"),
      S.GND(180, 140),
      S.DOT(250, 70),
      S.ARR(360, 95, 360, 135, "u₂", "var(--teal)"),
      S.TXT(280, 170, "интегрирующая: RC ≫ t_и, выход с C", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  ),
  "c2l01-q5": spec(
    [
      S.DOT(70, 70, "u₁", -6, -8),
      S.W("M70,70 L120,70"),
      S.R(120, 70, 250, 70, "R", ""),
      S.W("M250,70 L330,70"),
      S.C(330, 70, 330, 140, "C", ""),
      S.W("M330,140 L330,150"),
      S.GND(330, 150),
      S.ARR(150, 40, 230, 40, "u₂", "var(--teal)"),
      S.TXT(280, 175, "дифференцирующая: RC ≪ t_и, выход с R", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  ),
  "c2l01-q6": schStepResponse({ kind: "g" }),
  "c2l01-check1": schStepResponse({ kind: "both" }),
  "c2l01-check2": spec(
    [
      S.DOT(70, 70, "u₁", -6, -8),
      S.W("M70,70 L120,70"),
      S.R(120, 70, 250, 70, "R", ""),
      S.W("M250,70 L330,70"),
      S.C(330, 70, 330, 140, "C", ""),
      S.GND(330, 140),
      S.ARR(150, 40, 230, 40, "u₂", "var(--teal)"),
      S.TXT(280, 175, "дифференцирование: τ = RC ≪ t_и", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  ),

  /* ===== Лекция 2: спектральный метод ===== */
  "c2l02-q2": schSpectrum({ duty: 0.5, n: 8, label: "ω₁ = 2π/T" }),
  "c2l02-q3": pulseDelay(),
  "c2l02-q4": schSpectrum({ duty: 0.25, n: 10, label: "F(0) = площади под сигналом" }),
  "c2l02-q5": schDistortionless(),
  "c2l02-q7": schSpectrum({ duty: 0.5, secondDuty: 0.25, n: 10, label: "τ уменьшили вдвое → спектр шире" }),
  "c2l02-check1": schSpectrum({ duty: 0.25, n: 12, label: "q = 4: нули на 4, 8, 12…" }),

  /* ===== Лекция 3: двухполюсники ===== */
  "c2l03-q1": reactancePlot({ label: "X(ω) монотонно растёт между резонансами" }),
  "c2l03-q2": reactancePlot({ marks: true, label: "нули Z — резонанс напряжений, полюсы — резонанс токов" }),
  "c2l03-q3": reactancePlot({}),
  "c2l03-q4": schFoster(),
  "c2l03-q5": schLadder(),
  "c2l03-q6": schDualTanks(),
  "c2l03-check1": reactancePlot({}),

  /* ===== Лекция 4: четырёхполюсники ===== */
  "c2l04-q3": schTwoPort({ cascade: true }),
  "c2l04-q4": schTwoPort({ openOutput: true }),
  "c2l04-q6": schTwoPort({ openOutput: true }),
  "c2l04-check1": schTwoPort({ openOutput: true }),

  /* ===== Лекция 5: нелинейные цепи ===== */
  "c2l05-q1": schVi({ E: 6, Rg: 1000, kind: "diode", staticPoint: true }),
  "c2l05-q3": quadraticSpectrum(),
  "c2l05-q4": schBerg({ theta: 180 }),
  "c2l05-q5": schBerg({ theta: 120 }),
  "c2l05-check1": schVi({ E: 6, Rg: 1000, kind: "square" }),
  "c2l05-check2": schBerg({ theta: 90 }),

  /* ===== Лекция 6: активные цепи и ОС ===== */
  "c2l06-q1": schOpAmpInverting({ R1: 10, R2: 30 }),
  "c2l06-q3": schFeedback({}),
  "c2l06-q4": schPoleMap({ poles: [[-2, 3], [-2, -3]] }),
  "c2l06-q6": schPoleMap({ poles: [[0, 1], [0, -1]] }),
  "c2l06-check1": schOpAmpInverting({ R1: 10, R2: 50 }),
  "c2l06-check2": schPoleMap({ poles: [[-1, 0], [-3, 0]] }),

  /* ===== Лекция 7: автогенераторы ===== */
  "c2l07-q1": schFeedback({ oscillator: true }),
  "c2l07-q6": schFeedback({ oscillator: true }),
  "c2l07-check1": schWien({ R1: 10, R2: 10, C1: 100, C2: 100 }),

  /* ===== Лекция 8: фильтры ===== */
  "c2l08-q1": schFilterResponse({ Amax: 3, Amin: 40, Os: 2, n: 3 }),
  "c2l08-q3": schButterCheb(),
  "c2l08-q5": schFilterResponse({ Amax: 3, Amin: 20, Os: 2, n: 1 }),
  "c2l08-check1": schFilterResponse({ Amax: 3, Amin: 40, Os: 2, n: 7 }),

  /* ===== Лекция 9: корректирующие цепи ===== */
  "c2l09-q1": schDistortionless(),
  "c2l09-q2": spec(
    [
      S.AXIS(80, 150, 480, 150, "ω"),
      S.AXIS(80, 150, 80, 40, "φ"),
      S.LINE(80, 55, 480, 135, false, false, "var(--copper)"),
      S.LINE(220, 80, 380, 110, true, false, "var(--teal)"),
      S.TXT(400, 55, "τгр = −dφ/dω", { anchor: "end", size: 11, color: "var(--teal)" }),
    ],
    { height: 180 },
  ),
  "c2l09-q4": schBridgeEqualizer(),
  "c2l09-q5": phaseEqualizer(),
  "c2l09-q6": distortionSpectra(),

  /* ===== Дополнительные схемы к вопросам курса 2 ===== */
  "c2l01-q3": spec(
    [
      S.RECT(60, 80, 100, 45, "var(--card)"),
      S.TXT(110, 108, "x(t)", { anchor: "middle", size: 12 }),
      S.ARR(170, 103, 220, 103),
      S.RECT(220, 70, 130, 65, "var(--card)"),
      S.TXT(285, 101, "h(t)", { anchor: "middle", size: 13 }),
      S.TXT(285, 118, "линейная цепь", { anchor: "middle", size: 9 }),
      S.ARR(360, 103, 420, 103),
      S.TXT(450, 108, "y(t)", { anchor: "middle", size: 12 }),
      S.TXT(280, 165, "y(t) = ∫₀ᵗ h(t − τ)·x(τ) dτ", { anchor: "middle", size: 12 }),
    ],
    { height: 190 },
  ),
  "c2l02-q1": spec(
    [
      S.AXIS(80, 140, 480, 140, "ω"),
      S.AXIS(80, 140, 80, 40, ""),
      S.POLY(Array.from({ length: 100 }, (_, i): [number, number] => {
        const x = 80 + i * 4;
        return [x, 140 - 80 / (1 + Math.pow((x - 180) / 90, 2))];
      }), "var(--copper)"),
      S.TXT(300, 70, "|H(jω)| — АЧХ", { size: 12, color: "var(--copper)" }),
      S.TXT(300, 88, "arg H(jω) — ФЧХ", { size: 11, color: "var(--ink-3)" }),
    ],
    { height: 180 },
  ),
  "c2l04-q1": schTwoPort({ label: "A", note: "det A = A₁₁A₂₂ − A₁₂A₂₁ = 1" }),
  "c2l04-q2": schTwoPort({ label: "A", note: "обратимый: det A = 1; симметричный: A₁₁ = A₂₂ ⇒ 2 независимых" }),
  "c2l06-q2": spec(
    [
      { t: "opamp", x: 280, y: 100 },
      S.DOT(80, 122, "u вх", -8, -8),
      S.W("M80,122 L100,122"),
      S.R(100, 122, 240, 122, "R₁", ""),
      S.DOT(240, 122),
      S.W("M240,122 L280,122"),
      S.W("M280,78 L220,78"),
      S.GND(220, 78),
      S.W("M240,122 L240,40"),
      S.R(240, 40, 400, 40, "R₂", ""),
      S.W("M400,40 L400,100"),
      S.DOT(400, 100),
      S.W("M322,100 L480,100"),
      S.TXT(240, 100, "u₊ = 0", { size: 10, color: "var(--teal)" }),
      S.TXT(255, 145, "u₋ ≈ 0", { size: 10, color: "var(--copper)" }),
      S.TXT(400, 130, "виртуальная земля", { anchor: "middle", size: 9, color: "var(--ink-3)" }),
    ],
    { height: 200 },
  ),
  "c2l06-q5": spec(
    [
      S.AXIS(90, 140, 480, 140, "Re"),
      S.AXIS(90, 140, 90, 40, "Im"),
      S.POLY([[90, 140], [120, 70], [190, 45], [280, 55], [360, 90], [420, 125], [450, 140]], "var(--copper)"),
      S.DOT(240, 140, "(1; j0)", 4, 16),
      S.TXT(480, 120, "годограф Hр(jω)", { anchor: "end", size: 10, color: "var(--copper)" }),
    ],
    { height: 190 },
  ),
  "c2l07-q3": spec(
    [
      S.DOT(60, 100),
      S.W("M60,100 L80,100"),
      S.R(80, 100, 140, 100, "R", ""),
      S.W("M140,100 L160,100"),
      S.R(160, 100, 220, 100, "R", ""),
      S.W("M220,100 L240,100"),
      S.R(240, 100, 300, 100, "R", ""),
      S.W("M300,100 L330,100 L330,110 L340,110"),
      S.C(150, 100, 150, 145, "C", ""),
      S.C(230, 100, 230, 145, "C", ""),
      S.C(310, 100, 310, 145, "C", ""),
      S.GND(150, 145),
      S.GND(230, 145),
      S.GND(310, 145),
      { t: "opamp", x: 340, y: 100, label: "K ≥ 29" },
      S.W("M340,90 L320,90 L320,60"),
      S.GND(320, 60),
      S.W("M382,100 L470,100"),
      S.W("M470,100 L470,20 L60,20 L60,100"),
      S.TXT(280, 185, "три RC-звена дают φ = 180° и ослабление 1/29", { anchor: "middle", size: 10 }),
    ],
    { height: 200 },
  ),
  "c2l07-q4": spec(
    [
      S.DOT(60, 100),
      S.W("M60,100 L80,100"),
      S.R(80, 100, 140, 100, "R", ""),
      S.W("M140,100 L160,100"),
      S.R(160, 100, 220, 100, "R", ""),
      S.W("M220,100 L240,100"),
      S.R(240, 100, 300, 100, "R", ""),
      S.W("M300,100 L330,100 L330,110 L340,110"),
      S.C(150, 100, 150, 145, "C", ""),
      S.C(230, 100, 230, 145, "C", ""),
      S.C(310, 100, 310, 145, "C", ""),
      S.GND(150, 145),
      S.GND(230, 145),
      S.GND(310, 145),
      { t: "opamp", x: 340, y: 100, label: "K ≥ 29" },
      S.W("M340,90 L320,90 L320,60"),
      S.GND(320, 60),
      S.W("M382,100 L470,100"),
      S.W("M470,100 L470,20 L60,20 L60,100"),
      S.TXT(280, 185, "одно звено ≤ 90° ⇒ для 180° нужно три", { anchor: "middle", size: 10 }),
    ],
    { height: 200 },
  ),
  "c2l07-q2": ampCharacteristic(),
  "c2l07-q5": ampCharacteristic(),
  "c2l08-q4": spec(
    [
      S.RECT(80, 85, 140, 50, "var(--card)"),
      S.TXT(150, 115, "ФНЧ, порядок n", { anchor: "middle", size: 11 }),
      S.ARR(230, 110, 300, 110),
      S.RECT(310, 85, 150, 50, "var(--card)"),
      S.TXT(385, 115, "ПФ, порядок 2n", { anchor: "middle", size: 11 }),
      S.TXT(280, 160, "каждый элемент прототипа → контур из 2 элементов", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  ),
  "c2l08-q6": spec(
    [
      S.RECT(170, 45, 200, 45, "var(--card)"),
      S.TXT(270, 72, "ФНЧ-прототип Ω = ω/ωс", { anchor: "middle", size: 10 }),
      S.ARR(270, 100, 270, 130),
      S.TXT(280, 120, "преобразование частоты", { size: 9 }),
      S.TXT(110, 155, "ФВЧ", { anchor: "middle", size: 11 }),
      S.TXT(270, 155, "ПФ", { anchor: "middle", size: 11 }),
      S.TXT(430, 155, "РФ", { anchor: "middle", size: 11 }),
      S.LINE(170, 145, 230, 145, true, true),
      S.LINE(250, 145, 290, 145, true, true),
      S.LINE(370, 145, 410, 145, true, true),
    ],
    { height: 180 },
  ),
  "c2l09-q3": spec(
    [
      S.RECT(60, 80, 120, 50, "var(--card)"),
      S.TXT(120, 108, "линия связи", { anchor: "middle", size: 10 }),
      S.ARR(190, 105, 240, 105),
      S.RECT(250, 75, 110, 60, "var(--card)"),
      S.TXT(305, 103, "АК", { anchor: "middle", size: 13 }),
      S.TXT(305, 120, "корректор", { anchor: "middle", size: 9 }),
      S.ARR(370, 105, 420, 105),
      S.RECT(430, 85, 80, 40, "var(--card)"),
      S.TXT(470, 110, "нагрузка", { anchor: "middle", size: 10 }),
      S.TXT(280, 165, "включается каскадно, в согласованном режиме", { anchor: "middle", size: 10 }),
    ],
    { height: 190 },
  ),
  "c2l02-q6": spec(
    [
      S.LINE(100, 100, 460, 100),
      S.LINE(280, 85, 280, 115),
      S.ARR(100, 100, 280, 100),
      S.TXT(280, 78, "1 Np", { anchor: "middle", size: 12 }),
      S.TXT(280, 132, "= 8.686 dB", { anchor: "middle", size: 12 }),
      S.TXT(380, 78, "A[dB] = 8.686 · A[Np]", { size: 11 }),
      S.TXT(190, 132, "ln", { anchor: "middle", size: 10 }),
      S.TXT(380, 132, "lg", { anchor: "middle", size: 10 }),
    ],
    { height: 170 },
  ),
  "c2l04-q5": schTwoPort({ label: "A", note: "A = 10·lg(P₁/P₂), dB" }),
  "c2l05-q2": spec(
    [
      S.AXIS(100, 150, 460, 150, "u"),
      S.AXIS(100, 150, 100, 40, "i"),
      S.POLY([[100, 150], [180, 120], [260, 95], [340, 70], [420, 50]], "var(--copper)"),
      S.TXT(300, 45, "i = f(u) — нелинейная ВАХ", { size: 10 }),
      S.TXT(280, 180, "суперпозиция: f(u₁ + u₂) ≠ f(u₁) + f(u₂)", { anchor: "middle", size: 11 }),
    ],
    { height: 195 },
  ),
  "c2l05-q6": spec(
    [
      S.AXIS(60, 140, 500, 140, "ω"),
      ...Array.from({ length: 5 }, (_, i): SchItem => {
        const k = i + 1;
        const x = 100 + k * 60;
        return S.LINE(x, 140, x, 140 - 60 / k, false, false, "var(--copper)");
      }),
      S.TXT(470, 120, "n-я", { anchor: "end", size: 9 }),
      S.TXT(280, 175, "полином степени n ⇒ гармоники до n-й", { anchor: "middle", size: 11 }),
    ],
    { height: 190 },
  ),
};
