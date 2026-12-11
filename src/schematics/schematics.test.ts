import { describe, expect, it } from "vitest";
import { coursesByLang } from "../content";
import { eiosTests } from "../content/eios";
import type { Block } from "../content/types";
import { TOPICS, generateTask } from "../trainer/tasks";
import { questionSchematics } from "./questionSchematics";
import type { SchItem, SchematicSpec } from "./types";
import { localizeSchText } from "./labels";

type Pt = [number, number];

/** Отрезки, заданные путём вида M x,y L x,y ... */
function pathSegments(d: string): Array<[Pt, Pt]> {
  const segs: Array<[Pt, Pt]> = [];
  const re = /([ML])\s*(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
  let m: RegExpExecArray | null;
  let prev: Pt | null = null;
  while ((m = re.exec(d))) {
    const pt: Pt = [Number(m[2]), Number(m[3])];
    if (m[1] === "L" && prev) segs.push([prev, pt]);
    prev = pt;
  }
  return segs;
}

function distToSegment(p: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  if (!l2) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

/** Сплошные проводники схемы. */
function conductors(spec: SchematicSpec): Array<[Pt, Pt]> {
  const segs: Array<[Pt, Pt]> = [];
  for (const it of spec.items) {
    if (it.t === "wire") segs.push(...pathSegments(it.d));
    else if (it.t === "line" && !it.dash) segs.push([[it.x1, it.y1], [it.x2, it.y2]]);
  }
  return segs;
}

const TWO_TERMINAL = new Set(["res", "ind", "cap", "diode", "switch"]);

/** Точки, где элементы обязаны электрически касаться проводников. */
function elementTerminals(spec: SchematicSpec): Array<{ p: Pt; what: string }> {
  const out: Array<{ p: Pt; what: string }> = [];
  for (const it of spec.items) {
    if (TWO_TERMINAL.has(it.t)) {
      const el = it as Extract<SchItem, { x1: number; y1: number; x2: number; y2: number }>;
      out.push({ p: [el.x1, el.y1], what: `${it.t}(${"label" in it ? it.label ?? "" : ""}) start` });
      out.push({ p: [el.x2, el.y2], what: `${it.t}(${"label" in it ? it.label ?? "" : ""}) end` });
    }
    if (it.t === "gnd") out.push({ p: [it.x, it.y], what: "gnd" });
  }
  return out;
}

/** Проверка электрической связности: каждый вывод элемента стоит на проводе
 *  или совпадает с выводом другого элемента; источники касаются проводов. */
function connectivityErrors(spec: SchematicSpec): string[] {
  const errors: string[] = [];
  const segs = conductors(spec);
  const wireEnds = segs.flatMap(([a, b]) => [a, b]);
  const onWire = (p: Pt) => segs.some(([a, b]) => distToSegment(p, a, b) <= 0.75);
  const terms = elementTerminals(spec);
  const nearTerm = (p: Pt, exclude: number) =>
    terms.some((o, j) => j !== exclude && Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) <= 0.75);
  terms.forEach(({ p, what }, i) => {
    if (!onWire(p) && !nearTerm(p, i)) errors.push(`«${what}» оторван от провода в (${p[0]}, ${p[1]})`);
  });
  // Точки-узлы проверяем только в настоящих схемах; в графиках точки бывают аннотациями.
  const isCircuit = terms.length > 0;
  for (const it of spec.items) {
    if (it.t === "src" || it.t === "isrc") {
      const ok = wireEnds.some((e) => Math.abs(Math.hypot(e[0] - it.x, e[1] - it.y) - 13) <= 1.5);
      if (!ok) errors.push(`источник в (${it.x}, ${it.y}) не подключён к проводу`);
    }
    if (it.t === "dot" && isCircuit) {
      if (!onWire([it.x, it.y]) && !terms.some((o) => Math.hypot(o.p[0] - it.x, o.p[1] - it.y) <= 0.75)) {
        errors.push(`узел в (${it.x}, ${it.y}) не на проводе`);
      }
    }
    if (it.t === "opamp") {
      const left = wireEnds.some((e) => Math.abs(e[0] - it.x) <= 0.75 && Math.abs(e[1] - it.y) <= 24);
      const right = wireEnds.some((e) => Math.abs(e[0] - (it.x + 42)) <= 0.75 && Math.abs(e[1] - it.y) <= 0.75);
      if (!left) errors.push(`ОУ в (${it.x}, ${it.y}): нет провода на входе`);
      if (!right) errors.push(`ОУ в (${it.x}, ${it.y}): нет провода на выходе`);
    }
  }
  return errors;
}

function collectContentIds(): Set<string> {
  const ids = new Set<string>();
  for (const course of coursesByLang.ru) {
    for (const lecture of course.lectures) {
      lecture.quiz.forEach((q) => ids.add(q.id));
      lecture.sections.forEach((s) =>
        s.blocks.forEach((b: Block) => {
          if (b.type === "check") ids.add(b.question.id);
        }),
      );
    }
  }
  for (const test of eiosTests) for (const q of test.questions) ids.add(q.id);
  return ids;
}

/** Все числа в спеке должны быть конечными. */
function assertFiniteNumbers(spec: SchematicSpec, id: string) {
  const walk = (value: unknown, path: string) => {
    if (typeof value === "number") {
      expect(Number.isFinite(value), `${id}:${path} = ${value}`).toBe(true);
    } else if (typeof value === "string") {
      expect(/NaN|undefined/.test(value), `${id}:${path} = ${value}`).toBe(false);
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => walk(v, `${path}[${i}]`));
    } else if (value && typeof value === "object") {
      for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
    }
  };
  walk(spec, "spec");
  expect(spec.items.length, id).toBeGreaterThan(0);
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Габариты нарисованного элемента (с запасом на символ). */
function itemBox(it: SchItem): Box | null {
  const pad = 8;
  const fromSegment = (x1: number, y1: number, x2: number, y2: number): Box => ({
    x: Math.min(x1, x2) - pad,
    y: Math.min(y1, y2) - pad,
    w: Math.abs(x2 - x1) + 2 * pad,
    h: Math.abs(y2 - y1) + 2 * pad,
  });
  switch (it.t) {
    case "res":
    case "ind":
    case "cap":
    case "diode":
    case "switch":
      return fromSegment(it.x1, it.y1, it.x2, it.y2);
    case "src":
    case "isrc":
      return { x: it.x - 14, y: it.y - 14, w: 28, h: 28 };
    case "opamp":
      return { x: it.x - 2, y: it.y - 26, w: 46, h: 52 };
    default:
      return null;
  }
}

function boxOverlap(a: Box, b: Box): number {
  const ix = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const iy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  return (ix * iy) / Math.min(a.w * a.h, b.w * b.h);
}

/** Пересечения крупных символов и вырожденные элементы. */
function layoutErrors(spec: SchematicSpec): string[] {
  const errors: string[] = [];
  const boxes: Array<{ b: Box; kind: string }> = [];
  for (const it of spec.items) {
    if ((it.t === "res" || it.t === "ind" || it.t === "cap") && Math.hypot(it.x2 - it.x1, it.y2 - it.y1) < 4) {
      errors.push(`вырожденный ${it.t} (${it.x1}, ${it.y1})`);
    }
    const b = itemBox(it);
    if (b) boxes.push({ b, kind: it.t });
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (boxOverlap(boxes[i].b, boxes[j].b) > 0.35) errors.push(`${boxes[i].kind} накладывается на ${boxes[j].kind}`);
    }
  }
  return errors;
}

describe("Схемы к заданиям", () => {
  it("каждый id реестра существует в контенте", () => {
    const ids = collectContentIds();
    const unknown = Object.keys(questionSchematics).filter((id) => !ids.has(id));
    expect(unknown).toEqual([]);
  });

  it("все схемы реестра корректны", () => {
    for (const [id, spec] of Object.entries(questionSchematics)) {
      assertFiniteNumbers(spec, id);
      if (spec.width !== undefined) expect(spec.width, id).toBeGreaterThan(0);
      if (spec.height !== undefined) expect(spec.height, id).toBeGreaterThan(0);
    }
  });

  it("у каждой задачи тренажёра есть схема с конечными координатами", () => {
    for (const topic of TOPICS) {
      for (let i = 0; i < 20; i++) {
        const task = generateTask(topic.id, "ru");
        expect(task.schematic, topic.id).toBeTruthy();
        assertFiniteNumbers(task.schematic!, `${topic.id}#${i}`);
      }
    }
  });

  it("все подписи схем переводятся на английский", () => {
    const leftovers = new Set<string>();
    const walk = (value: unknown) => {
      if (typeof value === "string") {
        if (/[А-Яа-яЁё]/.test(value) && /[А-Яа-яЁё]/.test(localizeSchText(value, "en"))) leftovers.add(value);
      } else if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === "object") Object.values(value).forEach(walk);
    };
    Object.values(questionSchematics).forEach(walk);
    for (const topic of TOPICS) for (let i = 0; i < 5; i++) walk(generateTask(topic.id, "ru").schematic);
    expect([...leftovers].sort()).toEqual([]);
  });

  it("все элементы схем электрически соединены", () => {
    const bad: string[] = [];
    for (const [id, s] of Object.entries(questionSchematics)) {
      for (const e of connectivityErrors(s)) bad.push(`${id}: ${e}`);
    }
    for (const topic of TOPICS) {
      for (let i = 0; i < 10; i++) {
        const task = generateTask(topic.id, "ru");
        for (const e of connectivityErrors(task.schematic!)) bad.push(`trainer/${topic.id}: ${e}`);
      }
    }
    expect(bad.sort()).toEqual([]);
  });

  it("символы не накладываются, элементы не вырождены", () => {
    const bad: string[] = [];
    for (const [id, s] of Object.entries(questionSchematics)) {
      for (const e of layoutErrors(s)) bad.push(`${id}: ${e}`);
    }
    for (const topic of TOPICS) {
      for (let i = 0; i < 10; i++) {
        const task = generateTask(topic.id, "ru");
        for (const e of layoutErrors(task.schematic!)) bad.push(`trainer/${topic.id}: ${e}`);
      }
    }
    expect(bad.sort()).toEqual([]);
  });
});
