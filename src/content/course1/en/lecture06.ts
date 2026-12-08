import type { Lecture } from "../../types";

export const lecture06: Lecture = {
  id: "c1-l06",
  course: 1,
  number: 6,
  title: "Circuits with mutual inductance. Transformer",
  subtitle: "Mutual inductance, dotted terminals, series-aiding and series-opposing connection, decoupling of couplings, air-core and ideal transformer",
  source: "лекция 6.pdf · 32 слайда",
  minutes: 40,
  goals: [
    "Understand the phenomenon of mutual inductance and the meaning of M",
    "Determine the dotted terminals and write equations with mutual inductance",
    "Analyze series-aiding/series-opposing connection and perform decoupling of inductive couplings",
    "Understand the reflected impedance and the input impedance of the transformer",
    "Know the conditions for an ideal transformer and its applications",
  ],
  sections: [
    {
      id: "s1",
      title: "The phenomenon of mutual inductance",
      blocks: [
        {
          type: "text",
          md: "The magnetic flux $\\Phi$ from one coil can link the turns of another. The flux linkage $\\Psi = w\\Phi = Li$. The self-induced EMF and the voltage across the coil:",
        },
        {
          type: "formula",
          tex: "e = -\\frac{d\\Psi}{dt}, \\qquad u = -e = \\frac{d\\Psi}{dt} = L\\frac{di}{dt}",
        },
        {
          type: "text",
          md: "For two coils with a common magnetic field, a mutual inductance $M$ [H] appears:",
        },
        {
          type: "formula",
          tex: "u_1 = L_1\\frac{di_1}{dt} + M\\frac{di_2}{dt}, \\qquad u_2 = M\\frac{di_1}{dt} + L_2\\frac{di_2}{dt}",
          caption: "The first term is the self-induced voltage, the second is the mutually induced voltage.",
        },
        {
          type: "formula",
          tex: "k = \\frac{M}{\\sqrt{L_1L_2}}, \\quad 0 \\le k \\le 1",
          caption: "Coupling coefficient. k = 1 with perfect coupling (an ideal core without leakage).",
        },
        {
          type: "text",
          md: "**Dotted (like-polarity) terminals** (marked with dots on circuit diagrams) are terminals of two coils such that, for the same direction of currents relative to them, the self-induction and mutual-induction fluxes coincide in direction.",
        },
        {
          type: "text",
          md: "**Parallel connection** of coupled coils: the self-induced and mutually induced EMFs are determined by different currents, so the currents are found jointly from a system of equations:",
        },
        {
          type: "formula",
          tex: "\\begin{cases} \\dot U = j\\omega L_1\\dot I_1 + j\\omega M\\dot I_2 \\\\ \\dot U = j\\omega M\\dot I_1 + j\\omega L_2\\dot I_2 \\end{cases}",
          caption: "Hence the equivalent inductance:",
        },
        {
          type: "formula",
          tex: "L_{eq} = \\frac{L_1L_2 - M^2}{L_1 + L_2 \\mp 2M}",
          caption: "The upper sign (“−”) is for series-aiding connection, the lower (“+”) for series-opposing.",
        },
      ],
    },
    {
      id: "s2",
      title: "Series-aiding and series-opposing connection. Decoupling of couplings",
      blocks: [
        {
          type: "text",
          md: "When two inductively coupled coils are connected in series, two cases are possible:",
        },
        {
          type: "formula",
          tex: "U_{12} = I\\,j\\omega(L_1 + M) + I\\,j\\omega(L_2 + M) = I\\,j\\omega(L_1+L_2+2M)",
          caption: "Series-aiding connection (the current enters the dotted terminals): Leq = L1 + L2 + 2M.",
        },
        {
          type: "formula",
          tex: "U_{12} = I\\,j\\omega(L_1 - M) + I\\,j\\omega(L_2 - M) = I\\,j\\omega(L_1+L_2-2M)",
          caption: "Series-opposing connection: Leq = L1 + L2 − 2M.",
        },
        {
          type: "keyIdea",
          title: "Decoupling of inductive couplings",
          md: "An inductively coupled circuit can be replaced by a circuit without coupling: the common magnetic flux $M$ is “taken out” into a separate branch, and $L_1 \\mp M$ and $L_2 \\mp M$ are left in each coil (the upper sign for series-opposing, the lower for series-aiding connection). After that the circuit is analyzed by ordinary methods.",
        },
        {
          type: "example",
          title: "Series-aiding connection",
          md: "$L_1 = L_2 = 0{,}1$ H, $M = 0{,}05$ H.",
          solution: "Aiding: $L_{eq} = 0{,}1+0{,}1+2\\cdot0{,}05 = 0{,}3$ H. Opposing: $0{,}2 - 0{,}1 = 0{,}1$ H. (k = 0.05/0.1 = 0.5.)",
        },
      ],
    },
    {
      id: "s3",
      title: "Air-core transformer",
      blocks: [
        {
          type: "text",
          md: "A transformer transfers energy from one circuit to another by electromagnetic induction. It is used to convert voltage, match impedances and isolate circuits. An air-core transformer has no ferromagnetic core.",
        },
        {
          type: "text",
          md: "The primary winding is connected to the source, the secondary to the receiver. Parameters: $w_1, w_2$ turns, $L_1, L_2$, loss resistances $R_1, R_2$, $M$.",
        },
        {
          type: "formula",
          tex: "\\begin{cases} Z_{11}\\dot{I}_1 - Z_{12}\\dot{I}_2 = \\dot{U}_1 \\\\ -Z_{12}\\dot{I}_1 + Z_{22}\\dot{I}_2 = 0 \\end{cases}",
          caption: "Z11 = R1 + jωL1; Z22 = R2 + jωL2 + ZL; Z12 = Z21 = jωM.",
        },
        {
          type: "formula",
          tex: "\\dot{I}_1 = \\frac{\\dot{U}_1}{Z_{11} + Z_{ref2}}, \\quad Z_{ref2} = \\frac{(\\omega M)^2}{Z_{22}}",
          caption: "Reflected impedance: the secondary circuit is “reflected” into the primary. Zin = Z11 + Zref2.",
        },
        {
          type: "formula",
          tex: "n = \\frac{w_2}{w_1}, \\qquad Z_{in} = \\frac{Z_L}{n^2}",
          caption: "For an ideal transformer: U2/U1 = n, I1/I2 = n.",
        },
        {
          type: "sim",
          id: "mutual-inductance",
        },
      ],
    },
    {
      id: "s4",
      title: "Ideal transformer",
      blocks: [
        {
          type: "text",
          md: "An ideal transformer is obtained under the conditions: $R_1 = R_2 = 0$, $L_1, L_2 \\to \\infty$, $k = 1$.",
        },
        {
          type: "formula",
          tex: "\\frac{U_2}{U_1} = n = \\frac{w_2}{w_1}, \\qquad \\frac{I_1}{I_2} = n, \\qquad Z_{in} = \\frac{Z_L}{n^2}",
        },
        {
          type: "text",
          md: "Property: a transformer can both step up and step down voltage, but power is conserved: $U_1 I_1 = U_2 I_2$ (for an ideal one). It also matches impedances: a load $R_L$ is “seen” by the source as $R_L/n^2$.",
        },
        {
          type: "text",
          md: "**Current transformer** is an ideal transformer with a load resistance close to zero; **voltage transformer** has a load tending to infinity (open-circuit mode).",
        },
        {
          type: "check",
          question: {
            id: "c1l06-check1",
            prompt: "An ideal transformer with $w_1 = 100$ and $w_2 = 400$. By what factor will the voltage change, and how will the source “see” a 1600 Ω load?",
            options: [
              { id: "a", text: "U will increase by a factor of 4; Zin = 400 Ω" },
              { id: "b", text: "U will increase by a factor of 4; Zin = 100 Ω" },
              { id: "c", text: "U will decrease by a factor of 4; Zin = 100 Ω" },
              { id: "d", text: "U will increase by a factor of 2; Zin = 800 Ω" },
            ],
            correct: "b",
            explanation: "n = w2/w1 = 4, so U2 = 4U1 (step-up). Zin = ZL/n² = 1600/16 = 100 Ω.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "u_1 = L_1\\frac{di_1}{dt} + M\\frac{di_2}{dt}, \\quad u_2 = M\\frac{di_1}{dt} + L_2\\frac{di_2}{dt}", name: "Mutual inductance equations" },
    { tex: "k = \\frac{M}{\\sqrt{L_1L_2}}", name: "Coupling coefficient" },
    { tex: "L_{eq} = L_1 + L_2 \\pm 2M", name: "Series connection (+ aiding, − opposing)" },
    { tex: "Z_{ref2} = \\frac{(\\omega M)^2}{Z_{22}}", name: "Reflected impedance" },
    { tex: "n = \\frac{w_2}{w_1}, \\quad \\frac{U_2}{U_1} = n, \\quad \\frac{I_1}{I_2} = n", name: "Ideal transformer" },
    { tex: "Z_{in} = \\frac{Z_L}{n^2}", name: "Impedance matching with a transformer" },
  ],
  quiz: [
    {
      id: "c1l06-q1",
      prompt: "Two coils $L_1 = L_2 = 0{,}1$ H are connected in series aiding, $M = 0{,}04$ H. What is the equivalent inductance?",
      options: [
        { id: "a", text: "0.2 H" },
        { id: "b", text: "0.24 H" },
        { id: "c", text: "0.16 H" },
        { id: "d", text: "0.08 H" },
      ],
      correct: "b",
      explanation: "Series-aiding connection: Leq = L1 + L2 + 2M = 0.1 + 0.1 + 0.08 = 0.24 H.",
    },
    {
      id: "c1l06-q2",
      prompt: "What do the dots on the coil symbols mean?",
      options: [
        { id: "a", text: "The points where the source is connected" },
        { id: "b", text: "Dotted terminals: currents entering them create fluxes in the same direction" },
        { id: "c", text: "Loss points" },
        { id: "d", text: "The terminals with the highest voltage" },
      ],
      correct: "b",
      explanation: "The dots mark the like-polarity terminals. If currents enter the dotted terminals (or both leave), the self-induction and mutual-induction fluxes add up: series-aiding connection.",
    },
    {
      id: "c1l06-q3",
      prompt: "An ideal transformer with $w_1 = 200$, $w_2 = 50$. What kind is it?",
      options: [
        { id: "a", text: "step-up, n = 4" },
        { id: "b", text: "step-down, U2/U1 = 0.25" },
        { id: "c", text: "step-down, U2/U1 = 4" },
        { id: "d", text: "current transformer, the voltage does not change" },
      ],
      correct: "b",
      explanation: "n = w2/w1 = 0.25 < 1 → step-down: $U_2 = 0{,}25U_1$, and the current in the secondary circuit is 4 times the primary current.",
    },
    {
      id: "c1l06-q4",
      prompt: "A current transformer has a load resistance…",
      options: [
        { id: "a", text: "close to zero" },
        { id: "b", text: "close to infinity" },
        { id: "c", text: "equal to the internal resistance of the source" },
        { id: "d", text: "equal to the characteristic impedance" },
      ],
      correct: "a",
      explanation: "A current transformer operates in a mode close to a short circuit (RL → 0): it “transmits” current. A voltage transformer, on the contrary, operates at RL → ∞.",
    },
    {
      id: "c1l06-q5",
      prompt: "Why does a common branch with inductance M appear when decoupling inductive couplings?",
      options: [
        { id: "a", text: "It is a mathematical technique: the mutual-inductance flux is the same for both coils, so it is taken out as a separate element" },
        { id: "b", text: "Because the coils are always connected by a wire" },
        { id: "c", text: "Because of losses in the core" },
        { id: "d", text: "This is valid only for series-opposing connection" },
      ],
      correct: "a",
      explanation: "Decoupling is an equivalent transformation: the circuit without magnetic coupling can be analyzed by ordinary methods, and the voltages across the coils remain the same.",
    },
  ],
  summary: [
    "Mutual inductance M accounts for the magnetic coupling of coils; k = M/√(L1L2) ≤ 1.",
    "The dotted (like-polarity) terminals determine the signs of the mutual EMF: series-aiding gives +2M, series-opposing −2M.",
    "Decoupling of inductive couplings turns the circuit into an equivalent one without coupling.",
    "The secondary circuit introduces into the primary a reflected impedance Zref = (ωM)²/Z22.",
    "Ideal transformer: R=0, L→∞, k=1; U2/U1 = n, I1/I2 = n, Zin = ZL/n².",
  ],
};
