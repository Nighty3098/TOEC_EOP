import type { Lecture } from "../../types";

export const lecture03: Lecture = {
  id: "c2-l03",
  course: 2,
  number: 3,
  title: "One-port networks",
  subtitle: "Classification, input functions, resonances and classes of reactive one-ports, duality, canonical Foster and Cauer networks, synthesis",
  source: "2 курс/лекция3 2курс .pdf · 42 слайда",
  minutes: 45,
  goals: [
    "Classify one-port networks and understand their input functions",
    "Determine the number and alternation of resonances of a reactive one-port",
    "Understand duality (inverse one-ports) and classes I–IV",
    "Know the idea behind the canonical Foster and Cauer networks and how synthesis works",
  ],
  sections: [
    {
      id: "s1",
      title: "Definitions and classification",
      blocks: [
        {
          type: "text",
          md: "**One-port network** is an electric circuit of any complexity with two terminals for connection to an energy source or to another circuit.",
        },
        {
          type: "text",
          md: "Classification:\n- active and passive;\n- linear and nonlinear;\n- resistive, reactive, general type.",
        },
        {
          type: "text",
          md: "Main frequency characteristics: input impedance $Z(j\\omega)$ and input admittance $Y(j\\omega) = 1/Z(j\\omega)$. Most often reactive one-ports are used as elements of filters and equalizers.",
        },
      ],
    },
    {
      id: "s2",
      title: "Properties of reactive one-ports",
      blocks: [
        {
          type: "text",
          md: "For a purely reactive (lossless) one-port:",
        },
        {
          type: "text",
          md: "- The input impedance increases with frequency: $\\frac{\\partial Z(j\\omega)}{\\partial\\omega} > 0$ (Foster's reactance theorem).\n- The number of resonances is one less than the number of reactive elements.\n- Voltage and current resonances alternate.\n- Voltage resonance corresponds to the zeros of $Z$ (roots of the numerator), current resonance to the poles (roots of the denominator).",
        },
        {
          type: "formula",
          tex: "Z(j\\omega) = H\\frac{[(j\\omega)^2 + \\omega_{z1}^2]\\dots}{(j\\omega)[(j\\omega)^2 + \\omega_{p1}^2]\\dots}",
          caption: "Zeros (voltage resonances) in the numerator, poles (current resonances) in the denominator.",
        },
        {
          type: "text",
          md: "If the one-port has a DC path (for example, a series inductor or a resistor), then at $\\omega = 0$: $Z(0) = 0$ and the first resonance is a current resonance. If there is no path (a series capacitor), $Z(0) \\to \\infty$ and the first resonance is a voltage resonance.",
        },
        {
          type: "check",
          question: {
            id: "c2l03-check1",
            prompt: "A reactive one-port has 6 reactive elements. How many resonances does it have?",
            options: [
              { id: "a", text: "6" },
              { id: "b", text: "5" },
              { id: "c", text: "12" },
              { id: "d", text: "3" },
            ],
            correct: "b",
            explanation: "The number of resonances = the number of elements − 1 = 5, and voltage and current resonances alternate.",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Equivalent and inverse (dual) one-ports",
      blocks: [
        {
          type: "text",
          md: "One-ports are **equivalent** if they have the same input functions $Z(j\\omega)$.",
        },
        {
          type: "text",
          md: "**Inverse** (dual) one-ports have the same number of resonances, but a voltage resonance of one corresponds to a current resonance of the other and vice versa. They are constructed by the duality principle: series connection ↔ parallel connection, $L \\leftrightarrow C$, $R \\leftrightarrow G$.",
        },
        {
          type: "formula",
          tex: "Z_1(j\\omega)\\,Z_2(j\\omega) = R_0^2 = const",
          caption: "For inverse one-ports the product of the input impedances at any frequency equals R₀² (R₀ is the duality coefficient).",
        },
        {
          type: "text",
          md: "Example: a series LC circuit (voltage resonance at $\\omega_0 = 1/\\sqrt{LC}$) is dual to a parallel LC circuit (current resonance at the same frequency).",
        },
      ],
    },
    {
      id: "s4",
      title: "Four classes of reactive one-ports",
      blocks: [
        {
          type: "table",
          head: ["Class", "$Z(0)$", "$Z(\\infty)$", "First ↑/last resonance", "Number of elements"],
          rows: [
            ["I", "0", "∞", "current / voltage", "odd"],
            ["II", "0", "0", "current / current", "even"],
            ["III", "∞", "0", "voltage / current", "odd"],
            ["IV", "∞", "∞", "voltage / voltage", "even"],
          ],
        },
        {
          type: "text",
          md: "The class is determined by the values of the input function at $\\omega = 0$ and $\\omega = \\infty$. For example, class I: there is no DC path (or is there?) ... more precisely: $Z(0) = 0$ means that at direct current the one-port is a “jumper” (there is a path through the inductors), and $Z(\\infty) = \\infty$ means that at infinite frequency the path is closed.",
        },
        {
          type: "warning",
          title: "DC path",
          md: "Checking is simple: look at the circuit. If at direct current the inductors form a path from terminal to terminal, $Z(0) = 0$. If a capacitor stands in the path, $Z(0) \\to \\infty$. Similarly at infinite frequency: a capacitor acts as a short circuit, an inductor as an open circuit.",
        },
      ],
    },
    {
      id: "s5",
      title: "Canonical Foster and Cauer networks",
      blocks: [
        {
          type: "text",
          md: "A **canonical network** realizes a given function with the minimum number of reactive elements. The most common forms are constructed according to Foster's and Cauer's rules.",
        },
        {
          type: "text",
          md: "**Foster forms** are obtained by expanding $Z(p)$ or $Y(p)$ into partial fractions. Each term of the form $\\frac{2A_k p}{p^2+\\omega_k^2}$ is realized by a parallel resonant circuit (for $Z$), and the terms $Hp$ and $A_0/p$ by a series inductance and capacitance:",
        },
        {
          type: "formula",
          tex: "Z(p) = Hp + \\frac{A_0}{p} + \\sum_k \\frac{2A_k p}{p^2+\\omega_k^2}",
          caption: "First Foster form: a series connection of parallel circuits. The second form is analogous but for Y(p) — a parallel connection of series circuits.",
        },
        {
          type: "text",
          md: "**Cauer forms** are ladder (chain) networks obtained by expansion into a continued fraction. First Cauer form: divide the polynomials in descending order of powers; the second form in ascending order.",
        },
        {
          type: "formula",
          tex: "Z(p) = Z_1 + \\frac{1}{Y_1 + \\frac{1}{Z_2 + \\frac{1}{Y_2 + \\dots}}}",
          caption: "Continued fraction: each element is an inductance, a capacitance or a parallel pair of them.",
        },
        {
          type: "example",
          title: "Realization by the first Cauer form",
          md: "$Z(p) = \\frac{0{,}25p^3 + 2p}{0{,}25p^2 + 1}$.",
          solution:
            "Divide the numerator by the denominator: $Z= p + \\frac{p}{0{,}25p^2+1}$; now divide $0{,}25p^2+1$ by $p$: $0{,}25p + \\frac{1}{p}$; $p/1 = p$. Total $Z = p + \\frac{1}{0{,}25p + \\frac{1}{p}}$ ⇒ $L_1 = 1$ H, $C_1 = 0{,}25$ F, $L_2 = 1$ H. Voltage resonance (zero of $Z$): $\\omega_z = \\sqrt{8} \\approx 2{,}83$ rad/s; current resonance: $\\omega_p = 2$ rad/s.",
        },
      ],
    },
    {
      id: "s6",
      title: "Synthesis of reactive one-ports",
      blocks: [
        {
          type: "text",
          md: "**Synthesis** is the inverse problem: construct a network from a given input function. A reactance function is the ratio of the even part of a Hurwitz polynomial to the odd part, or vice versa:",
        },
        {
          type: "formula",
          tex: "Z(p) = \\frac{a_0 + a_2p^2 + a_4p^4 + \\dots}{a_1p + a_3p^3 + \\dots} \\quad \\text{or vice versa}",
        },
        {
          type: "text",
          md: "The input impedance and admittance of a reactive one-port are reactance functions: rational fractions with alternating poles and zeros on the imaginary axis, all coefficients positive. The polynomial $V(p) = a_0 + a_1p + \\dots + a_np^n$ with positive coefficients is called a Hurwitz polynomial.",
        },
        {
          type: "text",
          md: "When expanding into a continued fraction: the number of elements = the highest degree of the polynomial. If we realize $Z(p)$: the first element as $p \\to \\infty$ is an inductance ($pL$), and as $p \\to 0$ it may be a capacitance ($1/(pC)$). When realizing $Y(p)$, the opposite.",
        },
        {
          type: "keyIdea",
          title: "Summary on synthesis",
          md: "1) Check that the function is a reactance function (poles/zeros on the imaginary axis, alternating, coefficients > 0). 2) Choose the form (Foster or Cauer). 3) Expand into fractions or into a continued fraction. 4) Construct the network from the terms.",
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "Y(j\\omega) = \\frac{1}{Z(j\\omega)}", name: "Input functions" },
    { tex: "N_{res} = N_{elements} - 1", name: "Number of resonances" },
    { tex: "Z_1(j\\omega)Z_2(j\\omega) = R_0^2", name: "Dual one-ports" },
    { tex: "Z(p) = Hp + \\frac{A_0}{p} + \\sum \\frac{2A_kp}{p^2+\\omega_k^2}", name: "First Foster form" },
    { tex: "Z(p) = Z_1 + \\frac{1}{Y_1 + \\frac{1}{Z_2 + \\dots}}", name: "Cauer ladder" },
    { tex: "Z(p) = \\frac{a_0+a_2p^2+\\dots}{a_1p+a_3p^3+\\dots}", name: "Reactance function" },
  ],
  quiz: [
    {
      id: "c2l03-q1",
      prompt: "The input impedance of a purely reactive one-port, as the frequency increases…",
      options: [
        { id: "a", text: "decreases" },
        { id: "b", text: "increases" },
        { id: "c", text: "does not change" },
        { id: "d", text: "changes in jumps" },
      ],
      correct: "b",
      explanation: "By Foster's theorem for a reactive one-port ∂X/∂ω > 0: the reactance increases monotonically (between resonances).",
    },
    {
      id: "c2l03-q2",
      prompt: "Voltage resonance in a reactive one-port corresponds to…",
      options: [
        { id: "a", text: "a zero of the input impedance (a root of the numerator)" },
        { id: "b", text: "a pole of the input impedance (a root of the denominator)" },
        { id: "c", text: "R = 0" },
        { id: "d", text: "infinite frequency" },
      ],
      correct: "a",
      explanation: "Voltage resonance is the minimum of |Z|, that is, a zero of Z. Current resonance is the maximum of |Z| (a pole). They alternate.",
    },
    {
      id: "c2l03-q3",
      prompt: "How many resonances does a reactive one-port with 4 elements have?",
      options: [
        { id: "a", text: "4" },
        { id: "b", text: "3" },
        { id: "c", text: "8" },
        { id: "d", text: "2" },
      ],
      correct: "b",
      explanation: "The number of resonances = the number of elements − 1 = 3.",
    },
    {
      id: "c2l03-q4",
      prompt: "Which network realizes $Z(p)$ in the first Foster form?",
      options: [
        { id: "a", text: "a series connection of parallel circuits" },
        { id: "b", text: "a parallel connection of series circuits" },
        { id: "c", text: "a ladder of inductances only" },
        { id: "d", text: "a bridge" },
      ],
      correct: "a",
      explanation: "The expansion of Z(p) into partial fractions gives a sum of terms; each term of the form 2Akp/(p²+ωk²) is realized by a parallel circuit, and the whole Z adds up in series.",
    },
    {
      id: "c2l03-q5",
      prompt: "For the realization of $Z(p)$, the first element as $p \\to \\infty$ (first Cauer form) will be…",
      options: [
        { id: "a", text: "a capacitance" },
        { id: "b", text: "an inductance" },
        { id: "c", text: "a resistor" },
        { id: "d", text: "a source" },
      ],
      correct: "b",
      explanation: "As p → ∞ the inductance has the largest impedance pL, so the series element pL is extracted first → an inductance.",
    },
    {
      id: "c2l03-q6",
      prompt: "Two one-ports are called dual (inverse) if…",
      options: [
        { id: "a", text: "they have the same Z(jω)" },
        { id: "b", text: "a voltage resonance of one corresponds to a current resonance of the other, and the product Z₁·Z₂ = R₀²" },
        { id: "c", text: "they have the same number of elements and the same Z" },
        { id: "d", text: "they are both resistive" },
      ],
      correct: "b",
      explanation: "Duality: series ↔ parallel, L ↔ C; Z₁·Z₂ = R₀² = const, the resonances are “mirror” images.",
    },
  ],
  summary: [
    "A one-port is described by the input functions Z(jω), Y(jω).",
    "Reactive one-port: Z increases with frequency, there is one fewer resonance than elements, they alternate and alternate in type.",
    "Zeros of Z = voltage resonances, poles = current resonances.",
    "Dual one-ports: series↔parallel, L↔C, Z₁Z₂ = R₀².",
    "Four classes I–IV according to the behavior of Z at 0 and ∞.",
    "Canonical networks: Foster (partial-fraction expansion) and Cauer (continued fraction).",
    "Synthesis: reactance function → Foster/Cauer form → network.",
  ],
};
