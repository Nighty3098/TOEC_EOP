import type { Lecture } from "../../types";

export const lecture08: Lecture = {
  id: "c1-l08",
  course: 1,
  number: 8,
  title: "Parallel resonant circuit. Current resonance",
  subtitle: "Equivalent admittance, ideal and high-Q circuit, phasor diagram, effect of source and load",
  source: "Лекция 8.pdf · 25 слайдов",
  minutes: 35,
  goals: [
    "Calculate the equivalent admittance of the parallel circuit",
    "Understand the condition and signs of current resonance",
    "Know the formulas for the ideal and high-Q circuit",
    "Understand why the parallel circuit prefers current sources and large loads",
  ],
  sections: [
    {
      id: "s1",
      title: "Basic concepts",
      blocks: [
        {
          type: "text",
          md: "Parallel circuit: an inductor (with loss resistance $R_L$) is connected in parallel with a capacitor (with resistance $R_C$, which is usually neglected).",
        },
        {
          type: "formula",
          tex: "Y = \\frac{1}{R_L + j\\omega L} + j\\omega C = G - jB",
          caption: "Equivalent admittance of the circuit.",
        },
        {
          type: "formula",
          tex: "G = \\frac{R_L}{R_L^2 + \\omega^2 L^2}, \\qquad B = \\frac{\\omega L}{R_L^2 + \\omega^2 L^2} - \\omega C",
        },
        {
          type: "text",
          md: "Current resonance occurs at $B = 0$:",
        },
        {
          type: "formula",
          tex: "\\omega_0 = \\sqrt{\\frac{1}{LC} - \\frac{R_L^2}{L^2}} = \\frac{1}{\\sqrt{LC}}\\sqrt{1 - \\frac{1}{Q^2}}",
          caption: "In a real circuit the resonant frequency is slightly lower than 1/√(LC); at a high quality factor the difference is negligible.",
        },
      ],
    },
    {
      id: "s2",
      title: "Ideal and high-Q circuit",
      blocks: [
        {
          type: "text",
          md: "**Ideal circuit** (without losses, $R_L = R_C = 0$): $\\omega_0 = 1/\\sqrt{LC}$, and at resonance the currents in the branches are equal in magnitude and opposite in phase, and the input impedance is infinite:",
        },
        {
          type: "formula",
          tex: "Y = j\\left(\\omega C - \\frac{1}{\\omega L}\\right) \\;\\Rightarrow\\; Y(\\omega_0) = 0, \\quad Z_0 \\to \\infty",
        },
        {
          type: "text",
          md: "**High-Q circuit** ($R_L \\ll \\rho$):",
        },
        {
          type: "formula",
          tex: "\\omega_0 \\approx \\frac{1}{\\sqrt{LC}}, \\qquad Z_0 = R_0 = \\frac{\\rho^2}{R} = Q\\rho, \\qquad Q = \\frac{R_0}{\\rho} = \\frac{\\rho}{R}",
          caption: "The resistance of the circuit at resonance is large and purely resistive.",
        },
        {
          type: "keyIdea",
          title: "Current resonance",
          md: "At resonance the currents in the inductive and capacitive branches are $Q$ times the total current of the circuit: $I_L = I_C = Q I$. A large current circulates inside the circuit, while a small one is drawn from the source. That is why resonance in a parallel circuit is called **current resonance**.",
        },
        {
          type: "text",
          md: "Signs of current resonance: the voltage and the total current are in phase; the input impedance is maximal and resistive ($Z_0 = R_0$); the total current is minimal $I_0 = U/R_0$.",
        },
        {
          type: "check",
          question: {
            id: "c1l08-check1",
            prompt: "A parallel circuit has $\\rho = 200$ Ω and $R_L = 5$ Ω. What are $Q$ and the resistance at resonance $R_0$?",
            options: [
              { id: "a", text: "Q = 40, R₀ = 8 kΩ" },
              { id: "b", text: "Q = 0.025, R₀ = 5 Ω" },
              { id: "c", text: "Q = 40, R₀ = 205 Ω" },
              { id: "d", text: "Q = 200, R₀ = 40 kΩ" },
            ],
            correct: "a",
            explanation: "Q = ρ/R = 200/5 = 40; R₀ = ρ²/R = 40 000/5 = 8000 Ω = Qρ = 8 kΩ.",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Effect of source and load",
      blocks: [
        {
          type: "text",
          md: "A source with internal resistance $R_g$ and a load $R_{load}$ are connected in parallel to the circuit, so the equivalent resistance of the circuit becomes $R_0 \\parallel R_g \\parallel R_{load}$, and the quality factor drops:",
        },
        {
          type: "formula",
          tex: "Q_{eq} = \\frac{R_0 \\parallel R_g \\parallel R_{load}}{\\rho} < Q",
        },
        {
          type: "keyIdea",
          title: "Conclusion from the lecture",
          md: "For high selectivity the parallel circuit should operate with a generator having the **highest possible** internal resistance, that is, with a **current** source. The voltage across the circuit $U = J\\,R_0$ is the larger, the larger $R_0$. The load, on the contrary, shunts the circuit and degrades the quality factor.",
        },
        {
          type: "text",
          md: "Let us compare: the series circuit (lecture 7) requires a voltage source with a small $R_g$; the parallel one requires a current source with a large $R_g$. This is a manifestation of circuit duality.",
        },
      ],
    },
    {
      id: "s4",
      title: "Comparison of series and parallel circuits",
      blocks: [
        {
          type: "table",
          head: ["Property", "Series", "Parallel"],
          rows: [
            ["Resonance", "voltage", "current"],
            ["Condition", "$X_L = X_C$", "$B_L = B_C$"],
            ["Z at resonance", "minimal, $=R$", "maximal, $=R_0=\\rho^2/R$"],
            ["Current at resonance", "maximal", "minimal (total)"],
            ["Currents/voltages on the elements", "$U_L=U_C=QU$", "$I_L=I_C=QI$"],
            ["Best source", "voltage (Rg→0)", "current (Rg→∞)"],
            ["Q", "$\\rho/R$", "$R_0/\\rho = \\rho/R$"],
          ],
        },
        {
          type: "check",
          question: {
            id: "c1l08-check2",
            prompt: "How will the quality factor of the parallel circuit change if a 10 kΩ load is connected to it, while the $R_0$ of the circuit was 100 kΩ?",
            options: [
              { id: "a", text: "it will not change" },
              { id: "b", text: "it will decrease: the load shunts the circuit" },
              { id: "c", text: "it will increase" },
              { id: "d", text: "it will become infinite" },
            ],
            correct: "b",
            explanation: "R₀ ∥ R_load = 100·10/110 ≈ 9.1 kΩ < 100 kΩ: shunting by the load lowers the equivalent resistance and Q, widening the bandwidth.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "Y = \\frac{1}{R_L+j\\omega L} + j\\omega C = G - jB", name: "Admittance of the circuit" },
    { tex: "\\omega_0 = \\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}} \\approx \\frac{1}{\\sqrt{LC}}", name: "Current resonance" },
    { tex: "R_0 = \\frac{\\rho^2}{R} = Q\\rho, \\quad Q = \\frac{R_0}{\\rho}", name: "Resistance at resonance" },
    { tex: "I_L = I_C = QI", name: "Sign of current resonance" },
    { tex: "Q_{eq} = \\frac{R_0 \\parallel R_g \\parallel R_{load}}{\\rho}", name: "Effect of source and load" },
  ],
  quiz: [
    {
      id: "c1l08-q1",
      prompt: "Resonance in a parallel circuit is called current resonance because…",
      options: [
        { id: "a", text: "the total current is maximal" },
        { id: "b", text: "the currents in the L and C branches are Q times the total current" },
        { id: "c", text: "the current in the circuit is zero" },
        { id: "d", text: "the currents in the branches are zero" },
      ],
      correct: "b",
      explanation: "Large currents IL = IC = Q·I circulate inside the circuit, while a small total current is drawn from the source.",
    },
    {
      id: "c1l08-q2",
      prompt: "What is the input impedance of an ideal parallel circuit at resonance?",
      options: [
        { id: "a", text: "R" },
        { id: "b", text: "0" },
        { id: "c", text: "infinity" },
        { id: "d", text: "ρ" },
      ],
      correct: "c",
      explanation: "An ideal circuit has no losses: Y(ω₀) = 0, so Z → ∞. Therefore the voltage across the circuit from a current source would be infinite (in reality it is limited by losses and the load).",
    },
    {
      id: "c1l08-q3",
      prompt: "With which source does a parallel circuit provide better selectivity?",
      options: [
        { id: "a", text: "with a voltage source (Rg is small)" },
        { id: "b", text: "with a current source (Rg is large)" },
        { id: "c", text: "no difference" },
        { id: "d", text: "with an EMF source and Rg = ρ" },
      ],
      correct: "b",
      explanation: "A large Rg does not shunt the circuit → Q is preserved. An ideal current source has Rg → ∞.",
    },
    {
      id: "c1l08-q4",
      prompt: "For a high-Q parallel circuit $\\rho = 50$ Ω, $R = 1$ Ω. $Q$ and $R_0$ are…",
      options: [
        { id: "a", text: "Q = 50, R₀ = 2.5 kΩ" },
        { id: "b", text: "Q = 0.02, R₀ = 50 Ω" },
        { id: "c", text: "Q = 50, R₀ = 51 Ω" },
        { id: "d", text: "Q = 25, R₀ = 1.25 kΩ" },
      ],
      correct: "a",
      explanation: "Q = ρ/R = 50; R₀ = ρ²/R = 2500 Ω = Qρ.",
    },
    {
      id: "c1l08-q5",
      prompt: "The resonant frequency of a real parallel circuit compared with $1/\\sqrt{LC}$ is…",
      options: [
        { id: "a", text: "slightly higher" },
        { id: "b", text: "slightly lower" },
        { id: "c", text: "exactly the same" },
        { id: "d", text: "equal to zero" },
      ],
      correct: "b",
      explanation: "ω₀ = (1/√(LC))·√(1−1/Q²) < 1/√(LC) because of losses in the inductor; at Q ≫ 1 the difference is imperceptible.",
    },
    {
      id: "c1l08-q6",
      prompt: "What will happen to the quality factor of a parallel circuit when a resistive load is connected?",
      options: [
        { id: "a", text: "it will grow" },
        { id: "b", text: "it will decrease" },
        { id: "c", text: "it will not change" },
        { id: "d", text: "it will become negative" },
      ],
      correct: "b",
      explanation: "The load is connected in parallel and shunts the circuit: the equivalent resistance drops, and Q = R_eq/ρ drops too.",
    },
  ],
  summary: [
    "Parallel circuit: Y = G − jB; current resonance at B = 0.",
    "For a real circuit ω₀ ≈ 1/√(LC); at resonance Z₀ = ρ²/R = Qρ.",
    "At resonance the currents in the L and C branches are Q times the total current: IL = IC = QI.",
    "Ideal circuit: Z → ∞ at resonance.",
    "A current source (large Rg) and a large load preserve the high quality factor of the parallel circuit.",
  ],
};
