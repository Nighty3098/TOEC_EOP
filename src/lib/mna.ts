/**
 * Модифицированный узловой анализ (MNA) для линейных электрических цепей.
 *
 * Поддерживаемые элементы:
 *  - resistor (R)
 *  - voltage source (V, идеальный источник ЭДС)
 *  - current source (I)
 *
 * Проверено тестами на классических схемах (делитель, мост, параллель).
 */

export interface Node {
  id: string;
  label?: string;
}

export type Element =
  | { kind: "R"; id: string; from: string; to: string; value: number }
  | { kind: "V"; id: string; from: string; to: string; value: number }
  | { kind: "I"; id: string; from: string; to: string; value: number };

export interface Circuit {
  nodes: Node[];
  elements: Element[];
  /** Узел, принятый за землю (потенциал 0). */
  ground: string;
}

export interface Solution {
  potentials: Record<string, number>;
  /** Ток через элемент в направлении from -> to (положительный: течёт от from к to). */
  currents: Record<string, number>;
  /** Падение напряжения на элементе: U_from - U_to. */
  voltages: Record<string, number>;
  ok: boolean;
}

/** Решает СЛАУ методом Гаусса с частичным выбором ведущего элемента. */
export function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = A.length;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    if (Math.abs(M[pivot][col]) < 1e-12) return null;
    if (pivot !== col) [M[pivot], M[col]] = [M[col], M[pivot]];

    for (let r = col + 1; r < n; r++) {
      const f = M[r][col] / M[col][col];
      if (f === 0) continue;
      for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c];
    }
  }

  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let sum = M[r][n];
    for (let c = r + 1; c < n; c++) sum -= M[r][c] * x[c];
    x[r] = sum / M[r][r];
  }
  return x;
}

/**
 * Собирает и решает систему MNA.
 * Неизвестные: потенциалы всех узлов, кроме земли (n-1), затем токи источников ЭДС.
 */
export function solveCircuit(circuit: Circuit): Solution {
  const nodeIds = circuit.nodes.map((n) => n.id);
  if (!nodeIds.includes(circuit.ground)) {
    return { potentials: {}, currents: {}, voltages: {}, ok: false };
  }
  const unknownNodes = nodeIds.filter((id) => id !== circuit.ground);
  const idx = new Map<string, number>();
  unknownNodes.forEach((id, i) => idx.set(id, i));

  const vsources = circuit.elements.filter((e): e is Extract<Element, { kind: "V" }> => e.kind === "V");
  const n = unknownNodes.length;
  const size = n + vsources.length;
  if (size === 0) {
    return { potentials: { [circuit.ground]: 0 }, currents: {}, voltages: {}, ok: true };
  }

  const A: number[][] = Array.from({ length: size }, () => new Array(size).fill(0));
  const b: number[] = new Array(size).fill(0);

  const stamp = (row: number, col: number, v: number) => {
    A[row][col] += v;
  };

  for (const el of circuit.elements) {
    const a = el.from === circuit.ground ? null : idx.get(el.from)!;
    const c = el.to === circuit.ground ? null : idx.get(el.to)!;

    if (el.kind === "R") {
      if (el.value <= 0) return { potentials: {}, currents: {}, voltages: {}, ok: false };
      const g = 1 / el.value;
      if (a !== null) stamp(a, a, g);
      if (c !== null) stamp(c, c, g);
      if (a !== null && c !== null) {
        stamp(a, c, -g);
        stamp(c, a, -g);
      }
    } else if (el.kind === "I") {
      // Ток течёт from -> to: втекает в узел to, вытекает из from.
      if (a !== null) b[a] -= el.value;
      if (c !== null) b[c] += el.value;
    } else {
      const k = n + vsources.indexOf(el);
      if (a !== null) {
        stamp(a, k, 1);
        stamp(k, a, 1);
      }
      if (c !== null) {
        stamp(c, k, -1);
        stamp(k, c, -1);
      }
      b[k] = el.value;
    }
  }

  const x = solveLinearSystem(A.map((r) => [...r]), [...b]);
  if (!x) return { potentials: {}, currents: {}, voltages: {}, ok: false };

  const potentials: Record<string, number> = { [circuit.ground]: 0 };
  unknownNodes.forEach((id, i) => (potentials[id] = x[i]));

  const currents: Record<string, number> = {};
  const voltages: Record<string, number> = {};
  for (const el of circuit.elements) {
    const uf = potentials[el.from] ?? 0;
    const ut = potentials[el.to] ?? 0;
    voltages[el.id] = uf - ut;
    if (el.kind === "V") {
      currents[el.id] = x[n + vsources.indexOf(el)];
    } else if (el.kind === "R") {
      currents[el.id] = (uf - ut) / el.value;
    } else {
      currents[el.id] = el.value;
    }
  }

  return { potentials, currents, voltages, ok: true };
}
