import { describe, expect, it } from "vitest";
import { solveCircuit, solveLinearSystem, type Circuit } from "./mna";

const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;

describe("solveLinearSystem", () => {
  it("решает систему 2x2", () => {
    const x = solveLinearSystem(
      [
        [2, 1],
        [1, 3],
      ],
      [5, 10],
    )!;
    expect(near(x[0], 1)).toBe(true);
    expect(near(x[1], 3)).toBe(true);
  });

  it("возвращает null для вырожденной системы", () => {
    expect(
      solveLinearSystem(
        [
          [1, 2],
          [2, 4],
        ],
        [3, 6],
      ),
    ).toBeNull();
  });
});

describe("solveCircuit: делитель напряжения", () => {
  // E = 10 В, R1 = 1 кОм, R2 = 1 кОм последовательно. U(R2) = 5 В, I = 5 мА.
  const circuit: Circuit = {
    nodes: [{ id: "gnd" }, { id: "a" }, { id: "b" }],
    ground: "gnd",
    elements: [
      { kind: "V", id: "E1", from: "a", to: "gnd", value: 10 },
      { kind: "R", id: "R1", from: "a", to: "b", value: 1000 },
      { kind: "R", id: "R2", from: "b", to: "gnd", value: 1000 },
    ],
  };

  it("считает потенциалы", () => {
    const s = solveCircuit(circuit);
    expect(s.ok).toBe(true);
    expect(near(s.potentials.a, 10)).toBe(true);
    expect(near(s.potentials.b, 5)).toBe(true);
  });

  it("считает токи и напряжения", () => {
    const s = solveCircuit(circuit);
    expect(near(s.currents.R1, 5e-3)).toBe(true);
    expect(near(s.currents.R2, 5e-3)).toBe(true);
    expect(near(s.voltages.R1, 5)).toBe(true);
    expect(near(s.voltages.R2, 5)).toBe(true);
  });
});

describe("solveCircuit: параллельное соединение", () => {
  // E = 12 В на двух параллельных R = 100 Ом => ток источника 240 мА.
  const circuit: Circuit = {
    nodes: [{ id: "gnd" }, { id: "a" }],
    ground: "gnd",
    elements: [
      { kind: "V", id: "E1", from: "a", to: "gnd", value: 12 },
      { kind: "R", id: "R1", from: "a", to: "gnd", value: 100 },
      { kind: "R", id: "R2", from: "a", to: "gnd", value: 100 },
    ],
  };

  it("ток источника равен сумме токов ветвей", () => {
    const s = solveCircuit(circuit);
    expect(near(s.currents.R1, 0.12)).toBe(true);
    expect(near(s.currents.R2, 0.12)).toBe(true);
    // Ток источника в MNA положителен при протекании from -> to, т.е. a -> gnd.
    // Источник отдаёт энергию: ток внутри него течёт от - к +, значит через него gnd -> a.
    expect(near(s.currents.E1, -0.24)).toBe(true);
  });
});

describe("solveCircuit: источник тока", () => {
  // I = 1 мА через R = 1 кОм => U = 1 В.
  const circuit: Circuit = {
    nodes: [{ id: "gnd" }, { id: "a" }],
    ground: "gnd",
    elements: [
      { kind: "I", id: "I1", from: "gnd", to: "a", value: 1e-3 },
      { kind: "R", id: "R1", from: "a", to: "gnd", value: 1000 },
    ],
  };

  it("даёт U = I·R", () => {
    const s = solveCircuit(circuit);
    expect(near(s.potentials.a, 1)).toBe(true);
    expect(near(s.currents.R1, 1e-3)).toBe(true);
  });
});

describe("solveCircuit: мост Уитстона", () => {
  // Сбалансированный мост: R1/R2 = R3/R4 => между b и c нет разности потенциалов.
  const make = (r4: number): Circuit => ({
    nodes: [{ id: "gnd" }, { id: "a" }, { id: "b" }, { id: "c" }],
    ground: "gnd",
    elements: [
      { kind: "V", id: "E1", from: "a", to: "gnd", value: 10 },
      { kind: "R", id: "R1", from: "a", to: "b", value: 100 },
      { kind: "R", id: "R2", from: "b", to: "gnd", value: 200 },
      { kind: "R", id: "R3", from: "a", to: "c", value: 100 },
      { kind: "R", id: "R4", from: "c", to: "gnd", value: r4 },
      { kind: "R", id: "R5", from: "b", to: "c", value: 1000 },
    ],
  });

  it("в балансе потенциалы b и c равны", () => {
    const s = solveCircuit(make(200));
    expect(near(s.potentials.b, s.potentials.c)).toBe(true);
    expect(near(s.currents.R5, 0)).toBe(true);
  });

  it("при разбалансе через R5 течёт ток", () => {
    const s = solveCircuit(make(300));
    expect(Math.abs(s.currents.R5)).toBeGreaterThan(1e-5);
  });
});
