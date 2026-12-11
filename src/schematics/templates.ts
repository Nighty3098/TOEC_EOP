/** Параметрические шаблоны схем и графиков.
 *  Функции возвращают сериализуемый SchematicSpec, который рисует <Schematic/>. */
import type { SchItem, SchematicSpec } from "./types";
import { fmt } from "./types";

const ohm = (v: number) => `${fmt(v)} Ω`;

type TextOpts = Omit<Extract<SchItem, { t: "text" }>, "t" | "x" | "y" | "text">;

const W = (d: string): SchItem => ({ t: "wire", d });
const R = (x1: number, y1: number, x2: number, y2: number, label?: string, value?: string, selected?: boolean): SchItem => ({
  t: "res",
  x1,
  y1,
  x2,
  y2,
  label,
  value,
  selected,
});
const L = (x1: number, y1: number, x2: number, y2: number, label?: string, value?: string): SchItem => ({
  t: "ind",
  x1,
  y1,
  x2,
  y2,
  label,
  value,
});
const C = (x1: number, y1: number, x2: number, y2: number, label?: string, value?: string): SchItem => ({
  t: "cap",
  x1,
  y1,
  x2,
  y2,
  label,
  value,
});
const SRC = (x: number, y: number, label?: string, value?: string, ac = false): SchItem => ({
  t: "src",
  x,
  y,
  label,
  value,
  ac,
  vertical: true,
});
const GND = (x: number, y: number): SchItem => ({ t: "gnd", x, y });
const DOT = (x: number, y: number, label?: string, dx = 5, dy = -7): SchItem => ({ t: "dot", x, y, label, dx, dy });
const ARR = (x1: number, y1: number, x2: number, y2: number, label?: string, color?: string): SchItem => ({
  t: "arrow",
  x1,
  y1,
  x2,
  y2,
  label,
  color,
});
const TXT = (x: number, y: number, text: string, opts: TextOpts = {}): SchItem => ({ t: "text", x, y, text, ...opts });
const LINE = (x1: number, y1: number, x2: number, y2: number, dash = false, dim = false, color?: string): SchItem => ({
  t: "line",
  x1,
  y1,
  x2,
  y2,
  dash,
  dim,
  color,
});
const POLY = (points: Array<[number, number]>, color?: string, dash = false, fill?: string, closed = false): SchItem => ({
  t: "poly",
  points,
  color,
  dash,
  fill,
  closed,
});
const RECT = (x: number, y: number, w: number, h: number, fill?: string, opacity?: number): SchItem => ({
  t: "rect",
  x,
  y,
  w,
  h,
  fill,
  opacity,
});
const AXIS = (x1: number, y1: number, x2: number, y2: number, label?: string): SchItem => ({
  t: "axis",
  x1,
  y1,
  x2,
  y2,
  label,
});

/** Точка на отрезке между двумя точками (t = 0..1). */
const along = (x1: number, y1: number, x2: number, y2: number, t: number): [number, number] => [
  x1 + (x2 - x1) * t,
  y1 + (y2 - y1) * t,
];

/* ============================= ТРЕНАЖЁР ============================= */

export function schOhm(p: { U: number; R: number }): SchematicSpec {
  return {
    label: "Резистор подключён к источнику напряжения",
    height: 200,
    items: [
      SRC(110, 107, "U", `${fmt(p.U)} В`),
      W("M110,94 L110,55 L210,55"),
      R(210, 55, 330, 55, "R", ohm(p.R)),
      W("M330,55 L430,55 L430,160 L110,160 L110,120"),
      ARR(380, 160, 320, 160, "I"),
    ],
  };
}

export function schSeriesParallel(p: { R1: number; R2: number; R3: number }): SchematicSpec {
  return {
    label: "Последовательно-параллельное соединение",
    height: 210,
    items: [
      DOT(60, 105, "A", -14, 4),
      W("M60,105 L80,105"),
      R(80, 105, 200, 105, "R₁", ohm(p.R1)),
      DOT(200, 105),
      W("M200,105 L200,55 L240,55"),
      R(240, 55, 380, 55, "R₂", ohm(p.R2)),
      W("M380,55 L420,55 L420,105"),
      W("M200,105 L200,155 L240,155"),
      R(240, 155, 380, 155, "R₃", ohm(p.R3)),
      W("M380,155 L420,155 L420,105"),
      DOT(420, 105),
      W("M420,105 L500,105"),
      DOT(500, 105, "B", -4, 4),
    ],
  };
}

export function schDivider(p: { E: number; R1: number; R2: number }): SchematicSpec {
  return {
    label: "Делитель напряжения",
    height: 210,
    items: [
      SRC(110, 110, "E", `${fmt(p.E)} В`),
      W("M110,97 L110,50 L420,50"),
      R(420, 50, 420, 100, "R₁", ohm(p.R1)),
      DOT(420, 100),
      R(420, 100, 420, 160, "R₂", ohm(p.R2)),
      W("M420,160 L420,175 L110,175 L110,123"),
      ARR(500, 100, 500, 160, "U₂"),
      TXT(432, 96, "+"),
      TXT(432, 166, "−"),
    ],
  };
}

export function schDeltaStar(p: { R12: number; R23: number; R31: number; highlight?: "R1" | "R2" | "R3" }): SchematicSpec {
  // треугольник
  const A: [number, number] = [150, 40];
  const B: [number, number] = [85, 165];
  const Cc: [number, number] = [215, 165];
  // звезда
  const ctr: [number, number] = [405, 105];
  const T1: [number, number] = [405, 40];
  const T2: [number, number] = [345, 165];
  const T3: [number, number] = [465, 165];
  const S = p.R12 + p.R23 + p.R31;
  const v1 = (p.R12 * p.R31) / S;
  const v2 = (p.R12 * p.R23) / S;
  const v3 = (p.R23 * p.R31) / S;
  const hl = p.highlight ?? "R1";
  const arm = (
    P: [number, number],
    Q: [number, number],
    label: string,
    lx: number,
    ly: number,
    anchor: "start" | "middle" | "end",
    selected = false,
  ): SchItem[] => {
    const [ax, ay] = along(P[0], P[1], Q[0], Q[1], 0.22);
    const [bx, by] = along(P[0], P[1], Q[0], Q[1], 0.78);
    return [
      W(`M${P[0]},${P[1]} L${ax},${ay}`),
      R(ax, ay, bx, by, undefined, undefined, selected),
      W(`M${bx},${by} L${Q[0]},${Q[1]}`),
      TXT(lx, ly, label, { anchor, size: 11 }),
    ];
  };
  return {
    label: "Преобразование треугольника в звезду",
    height: 215,
    items: [
      TXT(150, 22, "Δ", { anchor: "middle", size: 13 }),
      TXT(405, 22, "Y", { anchor: "middle", size: 13 }),
      ...arm(A, B, `R₁₂ = ${ohm(p.R12)}`, 92, 108, "end"),
      ...arm(B, Cc, `R₂₃ = ${ohm(p.R23)}`, 150, 186, "middle"),
      ...arm(Cc, A, `R₃₁ = ${ohm(p.R31)}`, 208, 108, "start"),
      DOT(A[0], A[1], "1", 7, -4),
      DOT(B[0], B[1], "2", -13, 9),
      DOT(Cc[0], Cc[1], "3", 5, 12),
      ARR(255, 28, 315, 28, "Δ → Y"),
      DOT(ctr[0], ctr[1]),
      ...arm(ctr, T1, "R₁", 418, 78, "start", hl === "R1"),
      ...arm(ctr, T2, "R₂", 352, 142, "end", hl === "R2"),
      ...arm(ctr, T3, "R₃", 458, 142, "start", hl === "R3"),
      TXT(405, 207, `R₁ = ${ohm(v1)} · R₂ = ${ohm(v2)} · R₃ = ${ohm(v3)}`, { anchor: "middle", size: 10 }),
      DOT(T1[0], T1[1], "1", 6, -4),
      DOT(T2[0], T2[1], "2", -13, 9),
      DOT(T3[0], T3[1], "3", 6, 9),
    ],
  };
}

export function schPower(p: { I: number; R: number }): SchematicSpec {
  return {
    label: "Мощность в резисторе",
    height: 150,
    items: [
      W("M100,80 L200,80"),
      R(200, 80, 360, 80, "R", ohm(p.R)),
      W("M360,80 L460,80"),
      DOT(100, 80),
      DOT(460, 80),
      ARR(200, 52, 360, 52, `I = ${fmt(p.I)} А`),
      TXT(280, 120, "P = I²R", { anchor: "middle", size: 13 }),
    ],
  };
}

export function schRl(p: { R: number; L: number; f: number }): SchematicSpec {
  return {
    label: "Последовательная RL-цепь",
    height: 210,
    items: [
      SRC(100, 110, "u", "", true),
      W("M100,97 L100,50 L180,50"),
      R(180, 50, 320, 50, "R", ohm(p.R)),
      W("M320,50 L450,50 L450,70"),
      L(450, 70, 450, 130, "L", `${fmt(p.L)} мГн`),
      W("M450,130 L450,170 L100,170 L100,123"),
      TXT(275, 196, `f = ${fmt(p.f)} Гц`, { anchor: "middle", size: 11 }),
    ],
  };
}

export function schRc(p: { R: number; C: number; f: number }): SchematicSpec {
  return {
    label: "Последовательная RC-цепь",
    height: 210,
    items: [
      SRC(100, 110, "u", "", true),
      W("M100,97 L100,50 L180,50"),
      R(180, 50, 320, 50, "R", ohm(p.R)),
      W("M320,50 L450,50 L450,70"),
      C(450, 70, 450, 130, "C", `${fmt(p.C)} мкФ`),
      W("M450,130 L450,170 L100,170 L100,123"),
      TXT(275, 196, `f = ${fmt(p.f)} Гц`, { anchor: "middle", size: 11 }),
    ],
  };
}

export function schRlc(p: { R: number; L: number; C: number; source?: boolean }): SchematicSpec {
  const items: SchItem[] = [
    W("M100,50 L180,50"),
    R(180, 50, 320, 50, "R", ohm(p.R)),
    W("M320,50 L450,50 L450,70"),
    L(450, 70, 450, 130, "L", `${fmt(p.L)} мГн`),
    W("M450,130 L450,170 L380,170"),
    C(380, 170, 260, 170, "C", `${fmt(p.C)} мкФ`),
    W("M260,170 L100,170"),
  ];
  if (p.source !== false) {
    items.push(SRC(100, 110, "u", "", true), W("M100,97 L100,50"), W("M100,123 L100,170"));
  } else {
    items.push(W("M100,170 L100,50"));
  }
  return { label: "Последовательный RLC-контур", height: 210, items };
}

export function schLc(p: { L: number; C: number }): SchematicSpec {
  return {
    label: "LC-контур",
    height: 190,
    items: [
      L(180, 55, 380, 55, "L", `${fmt(p.L)} мГн`),
      W("M380,55 L380,145"),
      C(380, 145, 180, 145, "C", `${fmt(p.C)} мкФ`),
      W("M180,145 L180,55"),
      TXT(280, 180, "f₀ = 1 / (2π√(LC))", { anchor: "middle", size: 11 }),
    ],
  };
}

export function schRcTransient(p: { R: number; C?: number; tau?: number }): SchematicSpec {
  return {
    label: "Переходный процесс в RC-цепи",
    height: 210,
    items: [
      SRC(90, 110, "E", ""),
      W("M90,97 L90,50 L210,50"),
      { t: "switch", x1: 210, y1: 50, x2: 270, y2: 50, open: true, label: "t = 0" },
      W("M270,50 L290,50"),
      R(290, 50, 410, 50, "R", `${fmt(p.R)} кОм`),
      W("M410,50 L470,50 L470,90"),
      C(470, 90, 470, 150, "C", p.C !== undefined ? `${fmt(p.C)} мкФ` : ""),
      W("M470,150 L470,175 L90,175 L90,123"),
      ...(p.tau !== undefined ? [TXT(280, 198, `τ = RC = ${fmt(p.tau)} мс`, { anchor: "middle", size: 11 })] : []),
    ],
  };
}

export function schRlTransient(p: { R: number; L: number }): SchematicSpec {
  return {
    label: "Переходный процесс в RL-цепи",
    height: 210,
    items: [
      SRC(90, 110, "E", ""),
      W("M90,97 L90,50 L210,50"),
      { t: "switch", x1: 210, y1: 50, x2: 270, y2: 50, open: true, label: "t = 0" },
      W("M270,50 L290,50"),
      R(290, 50, 410, 50, "R", ohm(p.R)),
      W("M410,50 L470,50 L470,80"),
      L(470, 80, 470, 140, "L", `${fmt(p.L)} Гн`),
      W("M470,140 L470,175 L90,175 L90,123"),
    ],
  };
}

export function schSquareWave(p: { U: number; k?: number }): SchematicSpec {
  const pts: Array<[number, number]> = [];
  const hi = 65;
  const lo = 145;
  for (let x = 80; x <= 480; x += 50) {
    const top = ((x - 80) / 50) % 2 === 0;
    pts.push([x, top ? hi : lo], [x + 50, top ? hi : lo]);
  }
  const items: SchItem[] = [
    AXIS(70, 105, 500, 105, "t"),
    POLY(pts, "var(--ink-2)"),
    TXT(60, hi + 4, "U", { anchor: "end" }),
    TXT(60, lo + 4, "−U", { anchor: "end" }),
    TXT(280, 30, `меандр, U = ${fmt(p.U)} В`, { anchor: "middle" }),
  ];
  if (p.k) {
    const sine: Array<[number, number]> = [];
    for (let x = 80; x <= 480; x += 2) {
      const phase = ((x - 80) / 100) * 2 * Math.PI * p.k;
      sine.push([x, 105 - 40 * Math.sin(phase)]);
    }
    items.push(POLY(sine, "var(--copper)", true), TXT(492, 30, `k = ${p.k}`, { anchor: "end", color: "var(--copper)" }));
  }
  return { label: "Прямоугольный сигнал", height: 170, items };
}

export function schPulseTrain(p: { U: number; duty: number }): SchematicSpec {
  const hi = 65;
  const lo = 145;
  const period = 100;
  const on = (period * p.duty) / 100;
  const pts: Array<[number, number]> = [[80, lo]];
  for (let x = 80; x < 480; x += period) {
    pts.push([x, hi], [x + on, hi], [x + on, lo], [x + period, lo]);
  }
  return {
    label: "Последовательность прямоугольных импульсов",
    height: 180,
    items: [
      AXIS(70, 105, 500, 105, "t"),
      POLY(pts, "var(--ink-2)"),
      TXT(60, hi + 4, "U", { anchor: "end" }),
      TXT(60, lo + 4, "0", { anchor: "end" }),
      TXT(280, 28, `q = ${fmt(100 / p.duty)}`, { anchor: "middle" }),
      TXT(80 + on / 2, 172, "τ", { anchor: "middle" }),
      TXT(80 + period / 2, 172, "T", { anchor: "middle" }),
    ],
  };
}

export function schTSection(p: { R1: number; R2: number; R3: number }): SchematicSpec {
  return {
    label: "Т-образный четырёхполюсник",
    height: 200,
    items: [
      DOT(60, 80, "A", -12, -4),
      DOT(60, 160, "", 0, 0),
      W("M60,80 L80,80"),
      R(80, 80, 200, 80, "R₁", ohm(p.R1)),
      DOT(200, 80),
      ...(p.R2 > 0
        ? [R(200, 80, 320, 80, "R₂", ohm(p.R2))]
        : [W("M200,80 L320,80"), TXT(260, 68, "R₂ = 0", { anchor: "middle", size: 9, color: "var(--ink-3)" })]),
      W("M320,80 L340,80"),
      DOT(340, 80, "B", 5, -4),
      DOT(340, 160),
      W("M60,160 L340,160"),
      R(200, 80, 200, 160, "R₃", ohm(p.R3)),
      DOT(200, 160),
    ],
  };
}

export function schDiodeBias(p: { U0: number; Um: number; Ucut: number }): SchematicSpec {
  const x0 = 80;
  const x1 = 500;
  const y0 = 115;
  const maxU = Math.max(p.U0 + p.Um, p.Ucut, 0.1);
  const scale = 50 / maxU;
  const yOf = (u: number) => y0 - u * scale;
  const periods = 2;
  const aboveRuns: Array<Array<[number, number]>> = [];
  const belowRuns: Array<Array<[number, number]>> = [];
  let curAbove: Array<[number, number]> = [];
  let curBelow: Array<[number, number]> = [];
  for (let i = 0; i <= 400; i++) {
    const th = (i / 400) * periods * 2 * Math.PI;
    const u = p.U0 + p.Um * Math.cos(th);
    const pt: [number, number] = [x0 + (i / 400) * (x1 - x0), yOf(u)];
    if (u >= p.Ucut) {
      curAbove.push(pt);
      if (curBelow.length > 1) belowRuns.push(curBelow);
      curBelow = [];
    } else {
      curBelow.push(pt);
      if (curAbove.length > 1) aboveRuns.push(curAbove);
      curAbove = [];
    }
  }
  if (curAbove.length > 1) aboveRuns.push(curAbove);
  if (curBelow.length > 1) belowRuns.push(curBelow);
  return {
    label: "Угол отсечки нелинейного элемента",
    height: 200,
    items: [
      AXIS(x0 - 10, y0, x1, y0, "θ"),
      LINE(x0, yOf(p.U0), x1, yOf(p.U0), true, false, "var(--ink-3)"),
      LINE(x0, yOf(p.Ucut), x1, yOf(p.Ucut), true, false, "var(--red)"),
      TXT(x0 + 4, yOf(p.U0) - 4, "U₀", { anchor: "start", size: 10 }),
      TXT(x1 - 4, yOf(p.Ucut) - 4, "Uотс", { anchor: "end", size: 10, color: "var(--red)" }),
      ...belowRuns.map((run) => POLY(run, "var(--line-2)")),
      ...aboveRuns.map((run) => POLY(run, "var(--copper)")),
      TXT(x0 + 6, 30, `θ = arccos((U₀ − Uотс)/U_m)`, { size: 11 }),
    ],
  };
}

export function schFilterResponse(p: { Amax: number; Amin: number; Os: number; n: number }): SchematicSpec {
  const x0 = 80;
  const x1 = 500;
  const y0 = 165;
  const yTop = 45;
  const maxA = Math.max(p.Amin * 1.25, 20);
  const xmax = p.Os * 1.35;
  const xOf = (Om: number) => x0 + (Om / xmax) * (x1 - x0);
  const yOf = (A: number) => y0 - (Math.min(A, maxA) / maxA) * (y0 - yTop);
  const curve: Array<[number, number]> = [];
  for (let i = 0; i <= 200; i++) {
    const Om = (i / 200) * xmax;
    const A = 10 * Math.log10(1 + Math.pow(Om, 2 * p.n));
    curve.push([xOf(Om), yOf(A)]);
  }
  return {
    label: "АЧХ фильтра Баттерворта",
    height: 200,
    items: [
      AXIS(x0 - 10, y0, x1, y0, "Ω"),
      AXIS(x0, y0 + 10, x0, yTop - 10, "A, дБ"),
      RECT(x0, yTop, xOf(1) - x0, y0 - yTop, "var(--green-soft)", 0.6),
      LINE(x0, yOf(p.Amax), x1, yOf(p.Amax), true, false, "var(--green)"),
      LINE(x0, yOf(p.Amin), x1, yOf(p.Amin), true, false, "var(--red)"),
      LINE(xOf(p.Os), y0, xOf(p.Os), yTop, true, true),
      TXT(x1 - 4, yOf(p.Amax) - 4, `A_max = ${fmt(p.Amax)} дБ`, { anchor: "end", size: 10, color: "var(--green)" }),
      TXT(x1 - 4, yOf(p.Amin) - 4, `A_min = ${fmt(p.Amin)} дБ`, { anchor: "end", size: 10, color: "var(--red)" }),
      TXT(xOf(p.Os) + 4, y0 + 16, `Ωs = ${fmt(p.Os)}`, { size: 10 }),
      POLY(curve, "var(--copper)"),
      TXT(x0 + 8, yTop + 12, `n = ${p.n}`, { size: 12 }),
    ],
  };
}

export function schCoupledCoils(p: { L1: number; L2: number; k: number; unit?: string }): SchematicSpec {
  const M = p.k * Math.sqrt(p.L1 * p.L2);
  const unit = p.unit ?? "мГн";
  return {
    label: "Две индуктивно связанные катушки",
    height: 200,
    items: [
      W("M200,60 L200,40 L140,40"),
      L(200, 60, 200, 140, "L₁", `${fmt(p.L1)} ${unit}`),
      W("M200,140 L200,160 L140,160"),
      W("M360,60 L360,40 L420,40"),
      L(360, 60, 360, 140, "L₂", `${fmt(p.L2)} ${unit}`),
      W("M360,140 L360,160 L420,160"),
      { t: "core", x1: 278, y1: 55, x2: 278, y2: 145 },
      { t: "dotmark", x: 190, y: 52 },
      { t: "dotmark", x: 350, y: 52 },
      ARR(240, 178, 320, 178, `M = ${fmt(M)} ${unit}`),
      TXT(280, 32, `k = ${fmt(p.k)}`, { anchor: "middle" }),
    ],
  };
}

export function schOpAmpNonInverting(p: { R1: number; R2: number }): SchematicSpec {
  return {
    label: "Неинвертирующий усилитель на ОУ",
    height: 220,
    items: [
      { t: "opamp", x: 250, y: 110 },
      DOT(160, 98, "u вх", -8, -10),
      W("M160,98 L250,98"),
      W("M250,122 L220,122"),
      DOT(220, 122),
      R(220, 122, 220, 180, "R₁", `${fmt(p.R1)} кОм`),
      GND(220, 180),
      W("M220,122 L220,55"),
      R(220, 55, 380, 55, "R₂", `${fmt(p.R2)} кОм`),
      W("M380,55 L380,110"),
      DOT(380, 110),
      W("M292,110 L480,110"),
      TXT(480, 104, "u вых", { anchor: "end" }),
    ],
  };
}

export function schOpAmpInverting(p: { R1: number; R2: number }): SchematicSpec {
  return {
    label: "Инвертирующий усилитель на ОУ",
    height: 220,
    items: [
      { t: "opamp", x: 250, y: 110 },
      DOT(80, 122, "u вх", -8, -8),
      W("M80,122 L100,122"),
      R(100, 122, 220, 122, "R₁", `${fmt(p.R1)} кОм`),
      DOT(220, 122),
      W("M220,122 L250,122"),
      W("M220,122 L220,55"),
      R(220, 55, 380, 55, "R₂", `${fmt(p.R2)} кОм`),
      W("M380,55 L380,110"),
      DOT(380, 110),
      W("M250,98 L240,98 L240,100"),
      GND(240, 100),
      W("M292,110 L480,110"),
      TXT(480, 104, "u вых", { anchor: "end" }),
    ],
  };
}

export function schTransformer(p: { w1: number; w2: number; Rn?: number }): SchematicSpec {
  return {
    label: "Идеальный трансформатор",
    height: 220,
    items: [
      SRC(100, 120, "u₁", "", true),
      W("M100,107 L100,60 L200,60"),
      L(200, 60, 200, 140, "w₁", String(p.w1)),
      W("M200,140 L200,180 L100,180 L100,133"),
      { t: "core", x1: 275, y1: 55, x2: 275, y2: 145 },
      L(350, 60, 350, 140, "w₂", String(p.w2)),
      W("M350,60 L430,60"),
      ...(p.Rn !== undefined
        ? [R(430, 60, 430, 120, "Rн", ohm(p.Rn)), W("M430,120 L430,180"), W("M350,140 L350,180 L430,180")]
        : [W("M350,140 L350,180 L430,180"), W("M430,60 L430,180")]),
    ],
  };
}

export function schParallelResistors(p: { R1: number; R2: number }): SchematicSpec {
  return {
    label: "Параллельное соединение",
    height: 180,
    items: [
      DOT(80, 90, "A", -12, 4),
      W("M80,90 L130,90 L130,50 L180,50"),
      R(180, 50, 340, 50, "R₁", ohm(p.R1)),
      W("M340,50 L390,50 L390,90"),
      W("M130,90 L130,130 L180,130"),
      R(180, 130, 340, 130, "R₂", ohm(p.R2)),
      W("M340,130 L390,130 L390,90"),
      DOT(390, 90),
      W("M390,90 L470,90"),
      DOT(470, 90, "B", -4, 4),
    ],
  };
}

export function schSeriesResistors(p: { R: number; n: number; E?: number }): SchematicSpec {
  const items: SchItem[] = [];
  const startX = 120;
  const endX = 460;
  const seg = (endX - startX) / p.n;
  items.push(W(`M${startX - 20},90 L${startX},90`));
  for (let i = 0; i < p.n; i++) {
    const a = startX + i * seg;
    items.push(R(a, 90, a + seg - 10, 90, `R${i + 1}`, ohm(p.R)));
    if (i < p.n - 1) items.push(W(`M${a + seg - 10},90 L${a + seg},90`));
  }
  items.push(W(`M${endX - 10},90 L${endX + 20},90`));
  items.push(DOT(startX - 20, 90, "A", -12, 4), DOT(endX + 20, 90, "B", 5, 4));
  if (p.E !== undefined) items.push(TXT(280, 140, `E = ${fmt(p.E)} В`, { anchor: "middle" }));
  return { label: "Последовательное соединение", height: 180, items };
}

export function schCurrentSource(p: { E: number; Rg: number }): SchematicSpec {
  const I = p.E / p.Rg;
  return {
    label: "Эквивалентный источник тока",
    height: 180,
    items: [
      { t: "isrc", x: 220, y: 90, label: "I", value: `${fmt(I)} А` },
      W("M220,77 L220,40 L360,40"),
      R(360, 40, 360, 140, "R", ohm(p.Rg)),
      W("M360,140 L220,140 L220,103"),
      DOT(220, 40),
      DOT(220, 140),
      TXT(280, 170, `I = E/R = ${fmt(p.E)}/${fmt(p.Rg)}`, { anchor: "middle", size: 11 }),
    ],
  };
}

export function schThevenin(p: { Eg: number; Rg: number; Rn: number }): SchematicSpec {
  return {
    label: "Эквивалентный генератор и нагрузка",
    height: 190,
    items: [
      SRC(120, 95, "Eг", `${fmt(p.Eg)} В`),
      W("M120,82 L120,50 L260,50"),
      R(260, 50, 260, 100, "Rг", ohm(p.Rg)),
      W("M260,100 L260,140 L400,140"),
      R(400, 140, 400, 90, "Rн", ohm(p.Rn)),
      W("M400,90 L400,50 L120,50"),
      W("M120,108 L120,140"),
      TXT(260, 170, "Uн = Eг · Rн / (Rг + Rн)", { anchor: "middle", size: 11 }),
    ],
  };
}

/* ===================== ГРАФИКИ И СХЕМЫ ДЛЯ ТЕСТОВ ===================== */

/** Точки графика y = f(x) на отрезке. */
function sample(f: (x: number) => number, x0: number, x1: number, n = 140): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    pts.push([x, f(x)]);
  }
  return pts;
}

const deg2rad = (d: number) => (d * Math.PI) / 180;

/** Синусоида с отметками амплитуды и действующего значения. */
export function schSine(p: { Um: number; rms?: boolean }): SchematicSpec {
  const y0 = 105;
  const A = 46;
  const x0 = 80;
  const x1 = 490;
  const period = 110;
  const items: SchItem[] = [
    AXIS(x0 - 5, y0, x1, y0, "t"),
    POLY(sample((x) => y0 - A * Math.sin(((x - x0) / period) * 2 * Math.PI), x0, x1), "var(--copper)"),
    LINE(x0, y0 - A, x1, y0 - A, true, true),
    LINE(x0, y0 + A, x1, y0 + A, true, true),
    TXT(x0 - 8, y0 - A + 4, `U_m = ${fmt(p.Um)} В`, { anchor: "end", size: 10 }),
  ];
  if (p.rms !== false) {
    const rms = p.Um / Math.SQRT2;
    items.push(
      LINE(x0, y0 - A / Math.SQRT2, x1, y0 - A / Math.SQRT2, true, false, "var(--teal)"),
      TXT(x1 - 4, y0 - A / Math.SQRT2 - 5, `U = U_m/√2 ≈ ${fmt(rms)} В`, { anchor: "end", size: 10, color: "var(--teal)" }),
    );
  }
  return { label: "Синусоидальное напряжение", height: 180, items };
}

/** Векторная диаграмма комплексной величины re + j·im. */
export function schPhasor(p: { re: number; im: number; name?: string }): SchematicSpec {
  const ox = 150;
  const oy = 150;
  const scale = Math.min(45, 105 / Math.max(Math.abs(p.re), Math.abs(p.im), 1));
  const ex = ox + p.re * scale;
  const ey = oy - p.im * scale;
  const mod = Math.hypot(p.re, p.im);
  const phase = (Math.atan2(p.im, p.re) * 180) / Math.PI;
  return {
    label: "Векторная диаграмма",
    height: 190,
    items: [
      AXIS(ox - 30, oy, 500, oy, "Re"),
      AXIS(ox, oy + 25, ox, 35, "Im"),
      LINE(ox, oy, ex, oy, true, true),
      LINE(ex, oy, ex, ey, true, true),
      ARR(ox, oy, ex, ey, `${p.name ?? "Ī"} = ${fmt(mod)}`, "var(--copper)"),
      TXT((ox + ex) / 2, oy + 16, `${fmt(p.re)}`, { anchor: "middle", size: 10 }),
      TXT(ex + 6, (oy + ey) / 2, `j${fmt(p.im)}`, { anchor: "start", size: 10 }),
      TXT(ex - 8, ey - 6, `${fmt(mod)} ∠ ${fmt(phase, 0)}°`, { anchor: "end", size: 11, color: "var(--copper)" }),
    ],
  };
}

/** Зависимость реактивного сопротивления от частоты. */
export function schReactance(p: { kind: "L" | "C" }): SchematicSpec {
  const x0 = 80;
  const y0 = 150;
  const x1 = 480;
  const y1 = 45;
  const curve =
    p.kind === "L"
      ? sample((x) => y0 - ((x - x0) / (x1 - x0)) * (y0 - y1), x0, x1)
      : sample((x) => Math.max(y1, y0 - 9000 / (x - x0 + 40)), x0, x1);
  return {
    label: p.kind === "L" ? "Индуктивное сопротивление растёт с частотой" : "Ёмкостное сопротивление падает с частотой",
    height: 180,
    items: [
      AXIS(x0 - 10, y0, x1, y0, "ω"),
      AXIS(x0, y0 + 10, x0, y1 - 10, p.kind === "L" ? "X_L" : "X_C"),
      POLY(curve, "var(--copper)"),
      TXT(300, 40, p.kind === "L" ? "X_L = ωL" : "X_C = 1/(ωC)", { anchor: "middle", size: 13 }),
    ],
  };
}

/** Резонансная кривая контура. */
export function schResonance(p: { kind: "current" | "uc" | "band"; Q?: number }): SchematicSpec {
  const Q = p.Q ?? 10;
  const x0 = 80;
  const x1 = 490;
  const y0 = 155;
  const yTop = 45;
  const w0x = (x0 + x1) / 2;
  const wMax = 2.2;
  const xOf = (Om: number) => x0 + (Om / wMax) * (x1 - x0);
  const norm = (Om: number) => {
    if (Om <= 0) return 0;
    if (p.kind === "uc") return 1 / Math.hypot(1 - Om * Om, Om / Q);
    return 1 / Math.hypot(1, Q * (Om - 1 / Om));
  };
  const peak =
    p.kind === "uc"
      ? (() => {
          const OmPeak = Math.sqrt(1 - 1 / (2 * Q * Q));
          return 1 / Math.hypot(1 - OmPeak * OmPeak, OmPeak / Q);
        })()
      : 1;
  const yOf = (v: number) => y0 - (v / peak) * (y0 - yTop) * 0.95;
  const items: SchItem[] = [
    AXIS(x0 - 10, y0, x1, y0, "ω"),
    AXIS(x0, y0 + 10, x0, yTop - 10, p.kind === "uc" ? "U_C" : "I"),
    POLY(sample((x) => yOf(norm((x - x0) / (w0x - x0))), x0, x1), "var(--copper)"),
    LINE(w0x, y0, w0x, yTop, true, true),
    TXT(w0x + 5, y0 - 4, "ω₀", { size: 11 }),
  ];
  if (p.kind === "uc") {
    const xPeak = xOf(Math.sqrt(1 - 1 / (2 * Q * Q)));
    LINE(xPeak, y0, xPeak, yTop + 20, true, false, "var(--teal)");
    TXT(xPeak - 6, yTop + 16, "ω_C < ω₀", { anchor: "end", size: 10, color: "var(--teal)" });
  }
  if (p.kind === "band") {
    const half = yOf(1 / Math.SQRT2);
    LINE(x0, half, x1, half, true, false, "var(--teal)");
    TXT(x1 - 4, half - 5, "0.707·I_max", { anchor: "end", size: 10, color: "var(--teal)" });
    ARR(xOf(0.9), half + 18, xOf(1.1), half + 18, "Δω");
  }
  return { label: "Резонансная кривая", height: 185, items };
}

/** Линейчатый спектр периодической последовательности импульсов. */
export function schSpectrum(p: { duty: number; n?: number; secondDuty?: number; label?: string }): SchematicSpec {
  const n = p.n ?? 12;
  const x0 = 70;
  const y0 = 140;
  const dx = 34;
  const H = 80;
  const env = (k: number, duty: number) => (k === 0 ? 1 : Math.abs(Math.sin(Math.PI * k * duty) / (Math.PI * k * duty)));
  const items: SchItem[] = [
    AXIS(x0 - 10, y0, x0 + dx * (n + 1), y0, "ω"),
    TXT(x0 + dx / 2, y0 + 16, "ω₁", { anchor: "middle", size: 10 }),
  ];
  for (let k = 0; k <= n; k++) {
    const a = env(k, p.duty);
    items.push(LINE(x0 + k * dx, y0, x0 + k * dx, y0 - a * H, false, false, "var(--copper)"));
    items.push({ t: "circle", x: x0 + k * dx, y: y0 - a * H, r: 2.2, fill: "var(--copper)" });
  }
  const envPts = sample(
    (x) => y0 - env((x - x0) / dx, p.duty) * H,
    x0,
    x0 + dx * n,
    160,
  );
  items.push(POLY(envPts, "var(--ink-3)", true));
  if (p.secondDuty) {
    items.push(POLY(sample((x) => y0 - env((x - x0) / dx, p.secondDuty!) * H, x0, x0 + dx * n, 160), "var(--teal)", true));
    TXT(x0 + dx * n, 30, `τ: ${fmt(p.duty * 100)}% → ${fmt(p.secondDuty * 100)}%`, { anchor: "end", size: 10, color: "var(--teal)" });
  }
  if (p.label) items.push(TXT(x0, 30, p.label, { size: 11 }));
  return { label: "Спектр импульсной последовательности", height: 170, items };
}

/** Переходная и импульсная характеристики. */
export function schStepResponse(p: { kind: "g" | "h" | "both" | "input"; tau?: number }): SchematicSpec {
  const x0 = 80;
  const x1 = 490;
  const y0 = 145;
  const yTop = 45;
  const tau = p.tau ?? 60;
  const items: SchItem[] = [AXIS(x0 - 10, y0, x1, y0, "t"), AXIS(x0, y0 + 10, x0, yTop - 10, "")];
  const g = (x: number) => y0 - (1 - Math.exp(-(x - x0) / tau)) * (y0 - yTop);
  const h = (x: number) => y0 - Math.exp(-(x - x0) / tau) * (y0 - yTop);
  if (p.kind === "input") {
    items.push(POLY([[x0, y0], [x0, yTop], [x1, yTop]], "var(--ink-3)", true));
    items.push(POLY(sample(g, x0, x1), "var(--copper)"));
    items.push(TXT(x0 + 5, yTop - 6, "вход 1(t)", { size: 10, color: "var(--ink-3)" }));
  } else {
    if (p.kind === "g" || p.kind === "both") {
      items.push(POLY(sample(g, x0, x1), "var(--copper)"));
      items.push(TXT(x1 - 4, yTop + 6, "g(t)", { anchor: "end", size: 11, color: "var(--copper)" }));
    }
    if (p.kind === "h" || p.kind === "both") {
      items.push(POLY(sample(h, x0, x1), "var(--teal)"));
      items.push(TXT(x0 + 6, yTop + 6, "h(t) = g′(t)", { size: 11, color: "var(--teal)" }));
    }
    items.push(
      LINE(x0 + tau, y0, x0 + tau, yTop, true, true),
      TXT(x0 + tau + 5, y0 - 5, "τ", { size: 10 }),
    );
    if (p.kind !== "h") {
      items.push(
        LINE(x0, y0 - 0.632 * (y0 - yTop), x0 + tau, y0 - 0.632 * (y0 - yTop), true, false, "var(--copper)"),
        TXT(x0 + tau + 5, y0 - 0.632 * (y0 - yTop) - 4, "0.632", { size: 9, color: "var(--copper)" }),
      );
    }
  }
  return { label: "Временные характеристики", height: 175, items };
}

/** Карта полюсов на комплексной плоскости. */
export function schPoleMap(p: { poles: Array<[number, number]>; stableHint?: boolean }): SchematicSpec {
  const ox = 280;
  const oy = 115;
  const maxAbs = Math.max(1, ...p.poles.flatMap(([re, im]) => [Math.abs(re), Math.abs(im)]));
  const sc = Math.min(42, 82 / maxAbs);
  return {
    label: "Карта полюсов",
    height: 230,
    items: [
      RECT(60, 20, ox - 60, 190, "var(--green-soft)", 0.45),
      AXIS(60, oy, 510, oy, "σ"),
      AXIS(ox, oy + 95, ox, oy - 95, "jω"),
      TXT(70, 36, "устойчиво: Re p < 0", { size: 10, color: "var(--green)" }),
      ...p.poles.flatMap(([re, im]): SchItem[] => {
        const x = ox + re * sc;
        const y = oy - im * sc;
        const ym = oy + im * sc;
        const cross = (cx: number, cy: number): SchItem[] => [
          LINE(cx - 5, cy - 5, cx + 5, cy + 5, false, false, "var(--copper)"),
          LINE(cx - 5, cy + 5, cx + 5, cy - 5, false, false, "var(--copper)"),
        ];
        return im !== 0 ? [...cross(x, y), ...cross(x, ym)] : cross(x, y);
      }),
    ],
  };
}

/** Структурная схема цепи с обратной связью. */
export function schFeedback(p: { forward?: string; feedback?: string; oscillator?: boolean }): SchematicSpec {
  const fwd = p.forward ?? "K";
  const fb = p.feedback ?? "β";
  const items: SchItem[] = [
    RECT(210, 80, 110, 55, "var(--card)", undefined),
    TXT(265, 113, fwd, { anchor: "middle", size: 14 }),
    { t: "circle", x: 160, y: 107, r: 14 },
    TXT(160, 112, "Σ", { anchor: "middle", size: 12 }),
    ARR(90, 107, 146, 107, p.oscillator ? "" : "вход"),
    ARR(174, 107, 210, 107),
    ARR(320, 107, 400, 107, "выход"),
    W("M400,107 L400,170 L320,170"),
    RECT(210, 150, 110, 40, "var(--card)"),
    TXT(265, 175, fb, { anchor: "middle", size: 13 }),
    W("M210,170 L160,170 L160,121"),
    TXT(168, 96, "−", { size: 13 }),
  ];
  if (p.oscillator) {
    items.push(W("M400,107 L400,35 L160,35 L160,93"), TXT(280, 26, "цепь замкнута", { anchor: "middle", size: 10 }));
  }
  return { label: "Структурная схема с обратной связью", height: 200, items };
}

/** ВАХ нелинейного элемента и нагрузочная прямая. */
export function schVi(p: { E: number; Rg: number; kind?: "diode" | "square"; staticPoint?: boolean }): SchematicSpec {
  const x0 = 80;
  const y0 = 160;
  const x1 = 460;
  const yTop = 40;
  const uMax = p.E * 1.15;
  const iMax = p.E / p.Rg;
  const xOf = (u: number) => x0 + (u / uMax) * (x1 - x0);
  const yOf = (i: number) => y0 - (i / iMax) * (y0 - yTop) * 0.9;
  // ВАХ: квадратичная или экспоненто-подобная
  const vi = (u: number) =>
    p.kind === "square"
      ? (iMax * u * u) / (uMax * uMax * 0.9)
      : (iMax * (Math.exp(u / (uMax * 0.28)) - 1)) / (Math.exp(1 / 0.28) - 1);
  const load = (u: number) => (p.E - u) / p.Rg;
  // рабочая точка
  let uOp = p.E / 2;
  for (let k = 0; k < 60; k++) {
    const f = (u: number) => vi(u) - load(u);
    const h = 0.01;
    uOp = Math.max(0, Math.min(uMax, uOp - f(uOp) / ((f(uOp + h) - f(uOp)) / h)));
  }
  const items: SchItem[] = [
    AXIS(x0 - 10, y0, x1, y0, "u"),
    AXIS(x0, y0 + 10, x0, yTop - 10, "i"),
    POLY(sample((x) => yOf(vi((x - x0) / (x1 - x0) * uMax)), x0, x1), "var(--copper)"),
    LINE(xOf(0), yOf(iMax), xOf(p.E), yOf(0), false, false, "var(--teal)"),
    DOT(xOf(uOp), yOf(load(uOp)), "P", 6, -6),
    TXT(x1 - 4, yTop + 8, `i = (${fmt(p.E)} − u)/${fmt(p.Rg)}`, { anchor: "end", size: 10, color: "var(--teal)" }),
  ];
  if (p.staticPoint) {
    const slope = vi(uOp) / uOp;
    const diff = (vi(uOp + 0.01) - vi(uOp)) / 0.01;
    items.push(
      LINE(xOf(0), yOf(0), xOf(uOp), yOf(slope * uOp), true, false, "var(--ink-3)"),
      LINE(xOf(Math.max(0, uOp - 0.3 * uMax)), yOf(Math.max(0, vi(uOp) - diff * 0.3 * uMax)), xOf(uOp + 0.3 * uMax), yOf(vi(uOp) + diff * 0.3 * uMax), false, false, "var(--green)"),
      TXT(xOf(uOp) + 8, yOf(vi(uOp)) + 20, "Rст = U/I", { size: 10 }),
      TXT(xOf(uOp) + 8, yOf(vi(uOp)) + 34, "rдиф = du/di", { size: 10, color: "var(--green)" }),
    );
  }
  return { label: "ВАХ и нагрузочная прямая", height: 185, items };
}

/** Коэффициент Берга γ₁(θ). */
export function schBerg(p: { theta: number }): SchematicSpec {
  const x0 = 80;
  const y0 = 150;
  const x1 = 490;
  const yTop = 50;
  const g1 = (th: number) => (th - Math.sin(th) * Math.cos(th)) / Math.PI;
  const xOf = (th: number) => x0 + (th / Math.PI) * (x1 - x0);
  const yOf = (v: number) => y0 - v * (y0 - yTop);
  const th = deg2rad(p.theta);
  const items: SchItem[] = [
    AXIS(x0 - 10, y0, x1, y0, "θ"),
    AXIS(x0, y0 + 10, x0, yTop - 10, "γ₁"),
    POLY(sample((x) => yOf(g1(((x - x0) / (x1 - x0)) * Math.PI)), x0, x1), "var(--copper)"),
    TXT(x0 + 4, yTop - 4, "0°", { size: 9 }),
    TXT(x1 - 4, yTop - 4, "180°", { anchor: "end", size: 9 }),
    ...(Math.abs(p.theta - 120) > 8
      ? [TXT(xOf(deg2rad(120)), yOf(g1(deg2rad(120))) - 8, "120° → 0.536", { anchor: "middle", size: 9, color: "var(--ink-3)" })]
      : []),
    LINE(xOf(th), y0, xOf(th), yOf(g1(th)), false, false, "var(--teal)"),
    DOT(xOf(th), yOf(g1(th)), `θ = ${fmt(p.theta, 0)}°`, 6, -6),
    TXT(xOf(th) - 6, y0 - 5, `γ₁ = ${fmt(g1(th), 3)}`, { anchor: "end", size: 10, color: "var(--teal)" }),
  ];
  return { label: "Коэффициент Берга", height: 180, items };
}

/** АЧХ и ФЧХ неискажающей цепи. */
export function schDistortionless(): SchematicSpec {
  return {
    label: "Условие безыскаженной передачи",
    height: 170,
    items: [
      AXIS(70, 70, 250, 70, "ω"),
      AXIS(70, 85, 70, 25, "|H|"),
      LINE(70, 50, 250, 50, false, false, "var(--copper)"),
      POLY(sample((x) => 50 + 12 * Math.sin((x - 70) / 30), 70, 250), "var(--ink-3)", true),
      TXT(250, 30, "|H| = const", { anchor: "end", size: 10, color: "var(--copper)" }),
      AXIS(310, 70, 490, 70, "ω"),
      AXIS(310, 85, 310, 25, "φ"),
      LINE(310, 80, 490, 35, false, false, "var(--copper)"),
      POLY(sample((x) => 70 - 10 * Math.sin((x - 310) / 26), 310, 490), "var(--ink-3)", true),
      TXT(490, 30, "φ = −ωt₀", { anchor: "end", size: 10, color: "var(--copper)" }),
    ],
  };
}

/** Два графика АЧХ: Баттерворт и Чебышев. */
export function schButterCheb(): SchematicSpec {
  const x0 = 80;
  const y0 = 150;
  const x1 = 480;
  const yTop = 45;
  const yOf = (A: number) => y0 - Math.min(A, 40) * ((y0 - yTop) / 40);
  const xOf = (Om: number) => x0 + (Om / 2.5) * (x1 - x0);
  const cheb = (Om: number) => {
    const T = Om <= 1 ? Math.cos(3 * Math.acos(Math.min(1, Om))) : Math.cosh(3 * Math.acosh(Om));
    return 10 * Math.log10(1 + 0.5 * T * T);
  };
  return {
    label: "АЧХ Баттерворта и Чебышева",
    height: 180,
    items: [
      AXIS(x0 - 10, y0, x1, y0, "Ω"),
      AXIS(x0, y0 + 10, x0, yTop - 10, "A, дБ"),
      POLY(sample((x) => yOf(10 * Math.log10(1 + Math.pow((x - x0) / (xOf(1) - x0), 6))), x0, x1), "var(--copper)"),
      POLY(sample((x) => yOf(cheb((x - x0) / (xOf(1) - x0))), x0, x1), "var(--teal)", true),
      TXT(x1 - 4, yTop, "Баттерворт", { anchor: "end", size: 10, color: "var(--copper)" }),
      TXT(x1 - 4, yTop + 14, "Чебышев", { anchor: "end", size: 10, color: "var(--teal)" }),
      LINE(xOf(1), y0, xOf(1), yTop, true, true),
    ],
  };
}

/** Мост Вина: RC-цепь обратной связи. */
export function schWien(p: { R1: number; R2: number; C1: number; C2: number }): SchematicSpec {
  return {
    label: "Мост Вина",
    height: 210,
    items: [
      DOT(60, 105, "вых", -6, -8),
      W("M60,105 L90,105"),
      R(90, 105, 200, 105, "R₁", `${fmt(p.R1)} кОм`),
      W("M200,105 L230,105"),
      C(230, 105, 330, 105, "C₁", `${fmt(p.C1)} нФ`),
      W("M330,105 L390,105"),
      DOT(390, 105, "+", 5, -7),
      W("M390,105 L390,125"),
      W("M390,125 L355,125"),
      R(355, 125, 355, 170, "R₂", `${fmt(p.R2)} кОм`),
      W("M390,125 L425,125"),
      C(425, 125, 425, 170, "C₂", `${fmt(p.C2)} нФ`),
      W("M355,170 L425,170"),
      W("M390,170 L390,185"),
      GND(390, 185),
      TXT(280, 30, "f₀ = 1 / (2πRC)", { anchor: "middle", size: 12 }),
      TXT(280, 46, "K ≥ 3", { anchor: "middle", size: 10, color: "var(--ink-3)" }),
    ],
  };
}

/** Реактивный двухполюсник по первой форме Фостера: цепочка параллельных контуров. */
export function schFoster(): SchematicSpec {
  const x = 120;
  const width = 100;
  const items: SchItem[] = [DOT(50, 60, "A", -12, 4), W("M50,60 L120,60")];
  const n = 3;
  for (let i = 0; i < n; i++) {
    const top = 60 + i * 50;
    const bottom = top + 50;
    items.push(
      LINE(x, top, x + width, top),
      L(x + 28, top, x + 28, bottom),
      C(x + 72, top, x + 72, bottom),
      LINE(x, bottom, x + width, bottom),
    );
  }
  items.push(W(`M${x + width},${60 + n * 50} L350,${60 + n * 50}`));
  items.push(DOT(350, 60 + n * 50, "B", 6, 4));
  return { label: "Первая форма Фостера", height: 260, items };
}

/** Лестничная схема (Кауэр). */
export function schLadder(): SchematicSpec {
  return {
    label: "Лестничная схема",
    height: 200,
    items: [
      DOT(60, 90, "A", -12, 4),
      W("M60,90 L90,90"),
      L(90, 90, 170, 90, "L₁", ""),
      DOT(170, 90),
      C(170, 90, 170, 150, "C₁", ""),
      W("M170,90 L190,90"),
      L(190, 90, 270, 90, "L₂", ""),
      DOT(270, 90),
      C(270, 90, 270, 150, "C₂", ""),
      W("M270,90 L290,90"),
      L(290, 90, 370, 90, "L₃", ""),
      W("M370,90 L420,90"),
      DOT(420, 90, "B", 5, 4),
      W("M170,150 L170,165 L270,165 L270,150"),
    ],
  };
}

/** Четырёхполюсник с матрицей. */
export function schTwoPort(p: { label?: string; cascade?: boolean; openOutput?: boolean; note?: string }): SchematicSpec {
  const box = (x: number, text: string): SchItem[] => [
    { t: "rect", x, y: 70, w: 130, h: 80, fill: "var(--card)", stroke: "var(--ink-2)" } as SchItem,
    TXT(x + 65, 115, text, { anchor: "middle", size: 14 }),
    W(`M${x - 40},90 L${x},90`),
    W(`M${x - 40},130 L${x},130`),
    W(`M${x + 130},90 L${x + 170},90`),
    W(`M${x + 130},130 L${x + 170},130`),
    ARR(x - 30, 90, x - 30, 80, "I₁"),
    ARR(x + 160, 130, x + 160, 140, "I₂"),
  ];
  return {
    label: "Четырёхполюсник",
    height: 190,
    items: [
      ...box(150, p.label ?? "A"),
      TXT(110, 85, "U₁", { anchor: "end", size: 11 }),
      TXT(110, 140, "U₁′", { anchor: "end", size: 11 }),
      ...(p.cascade
        ? [
            W("M320,90 L350,90"),
            W("M320,130 L350,130"),
            ...box(390, "A₂"),
            TXT(280, 178, "A = A₁·A₂", { anchor: "middle", size: 11 }),
          ]
        : [TXT(360, 85, "U₂", { size: 11 }), TXT(360, 140, "U₂′", { size: 11 })]),
      ...(p.openOutput
        ? [TXT(370, 70, "ХХ: I₂ = 0", { size: 10, color: "var(--teal)" }), LINE(365, 90, 365, 130, false, false, "var(--teal)")]
        : []),
      ...(p.note ? [TXT(280, 178, p.note, { anchor: "middle", size: 10 })] : []),
    ],
  };
}

/** Мостовой корректор. */
export function schBridgeEqualizer(): SchematicSpec {
  return {
    label: "Мостовой корректор",
    height: 245,
    items: [
      DOT(280, 30, "вход", 0, -8),
      W("M280,30 L280,50"),
      DOT(280, 50),
      W("M180,50 L380,50"),
      W("M180,50 L180,75"),
      R(180, 75, 180, 125, "Z₁", ""),
      DOT(180, 125),
      R(180, 125, 180, 175, "Z₃", ""),
      W("M180,175 L180,205"),
      W("M380,50 L380,75"),
      C(380, 75, 380, 125, "Z₂", ""),
      DOT(380, 125),
      C(380, 125, 380, 175, "Z₄", ""),
      W("M380,175 L380,205"),
      DOT(280, 205),
      W("M180,205 L380,205"),
      W("M280,205 L280,220"),
      DOT(280, 220, "выход", 0, 14),
      LINE(180, 125, 380, 125, true, false, "var(--teal)"),
      TXT(280, 118, "U вых", { anchor: "middle", size: 10, color: "var(--teal)" }),
      TXT(540, 25, "Z₁·Z₂ = R₀²", { anchor: "end", size: 10 }),
    ],
  };
}

/** Две дуальные схемы: последовательный и параллельный контуры. */
export function schDualTanks(): SchematicSpec {
  return {
    label: "Дуальные двухполюсники",
    height: 190,
    items: [
      TXT(150, 30, "последовательный", { anchor: "middle", size: 10 }),
      W("M60,90 L90,90"),
      L(90, 90, 170, 90, "L", ""),
      C(170, 90, 250, 90, "C", ""),
      W("M250,90 L280,90"),
      DOT(60, 90, "A", -12, 4),
      DOT(280, 90, "B", 5, 4),
      TXT(420, 30, "параллельный", { anchor: "middle", size: 10 }),
      DOT(330, 60, "A", -12, 4),
      W("M330,60 L370,60"),
      L(370, 60, 370, 120, "L", ""),
      W("M370,60 L450,60"),
      C(450, 60, 450, 120, "C", ""),
      W("M370,120 L450,120"),
      W("M450,120 L490,120"),
      DOT(490, 120, "B", 5, 4),
    ],
  };
}


/* ===================== ПАРАЛЛЕЛЬНЫЙ КОНТУР И ПЕРЕХОДНЫЙ ПРОЦЕСС ===================== */

/** Параллельный колебательный контур (источник тока, L с потерями, C, нагрузка). */
export function schParallelTank(p: { L?: string; C?: string; RL?: string; load?: string }): SchematicSpec {
  const items: SchItem[] = [
    { t: "isrc", x: 120, y: 110, label: "J", value: "" },
    W("M120,97 L120,55 L260,55"),
    W("M120,123 L120,165 L260,165"),
    DOT(260, 55),
    DOT(260, 165),
    L(260, 55, 260, 100, "L", p.L),
    R(260, 100, 260, 165, "R_L", p.RL),
    C(330, 55, 330, 165, "C", p.C),
    W("M330,55 L400,55"),
    W("M330,165 L400,165"),
  ];
  if (p.load !== undefined) {
    items.push(R(400, 55, 400, 165, "Rн", p.load));
  } else {
    items.push(W("M400,55 L400,165"));
  }
  items.push(W("M260,55 L400,55"), W("M260,165 L400,165"));
  items.push(ARR(300, 40, 380, 40, "I_C", "var(--teal)"), ARR(380, 180, 300, 180, "I_L", "var(--copper)"));
  return { label: "Параллельный контур", height: 200, items };
}

/** Свободные колебания RLC: колебательный, критический и апериодический режимы. */
export function schDamped(p: { mode: "osc" | "crit" | "aperiodic"; alpha?: number; omega?: number }): SchematicSpec {
  const x0 = 80;
  const x1 = 490;
  const y0 = 110;
  const A = 55;
  const alpha = p.alpha ?? 2.2;
  const omega = p.omega ?? 8;
  const f = (t: number) => {
    if (p.mode === "osc") return y0 - A * Math.exp(-alpha * t) * Math.cos(omega * t);
    if (p.mode === "crit") return y0 - A * (1 + alpha * 10 * t) * Math.exp(-alpha * 2.2 * t);
    return y0 - A * (Math.exp(-alpha * 3 * t) - Math.exp(-alpha * 6 * t)) * 1.6;
  };
  const labels: Record<string, string> = {
    osc: "колебательный: R < 2√(L/C)",
    crit: "критический: R = 2√(L/C)",
    aperiodic: "апериодический: R > 2√(L/C)",
  };
  return {
    label: "Свободные колебания RLC",
    height: 180,
    items: [
      AXIS(x0 - 10, y0, x1, y0, "t"),
      POLY(sample(f, 0, 1, 220), "var(--copper)"),
      TXT(x0 + 4, 35, labels[p.mode], { size: 11 }),
      ...(p.mode === "osc" ? [LINE(x0, y0 - A, x0 + 30, y0 - A, true, true), TXT(x0 + 34, y0 - A + 4, "e^(−αt)", { size: 9 })] : []),
    ],
  };
}

/* ============================ СБОРКА ВРУЧНУЮ ============================ */

/** Короткий конструктор для разовых схем в реестре вопросов. */
export function spec(items: SchItem[], opts: { width?: number; height?: number; label?: string } = {}): SchematicSpec {
  return { width: opts.width, height: opts.height ?? 200, label: opts.label, items };
}

export const S = { W, R, L, C, SRC, GND, DOT, ARR, TXT, LINE, POLY, RECT, AXIS };
