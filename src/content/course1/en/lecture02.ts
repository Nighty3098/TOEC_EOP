import type { Lecture } from "../../types";

export const lecture02: Lecture = {
  id: "c1-l02",
  course: 1,
  number: 2,
  title: "Electric circuit analysis methods",
  subtitle: "Reduction method, calculation using Kirchhoff's laws, power balance, superposition method, maximum power transfer and efficiency",
  source: "лекция 2.pdf · 39 слайдов",
  minutes: 40,
  goals: [
    "Calculate simple circuits by the reduction method (equivalent transformations)",
    "Understand how many equations are needed for Kirchhoff's current and voltage laws",
    "Verify a calculation with a power balance",
    "Apply the superposition method and correctly “turn off” sources",
    "Understand why different things are optimized in communications and in power engineering",
  ],
  sections: [
    {
      id: "s1",
      title: "Reduction method (equivalent transformations)",
      blocks: [
        {
          type: "text",
          md: "Used for simple circuits with a **single** energy source. The idea: replace all passive elements with one equivalent resistance $R_{eq}$ relative to the source terminals, find the total current, and then “unfold” the circuit back and find the branch currents.",
        },
        {
          type: "text",
          md: "Algorithm:\n- Label the nodes and currents.\n- Find the series and parallel connections and calculate $R_{eq}$.\n- Compute the source current by Ohm's law: $I = E/R_{eq}$.\n- Moving back, find all currents and voltages using Ohm's law and the current divider formula.",
        },
        {
          type: "formula",
          tex: "I_1 = I\\frac{R_2}{R_1+R_2}, \\qquad I_2 = I\\frac{R_1}{R_1+R_2}",
          caption: "Current divider formula: the current of a branch is inversely proportional to its resistance.",
        },
        {
          type: "example",
          title: "Reduction",
          md: "A source $E = 12$ V is loaded by $R_1 = 4$ Ω in series with a parallel pair $R_2 = 6$ Ω, $R_3 = 3$ Ω. Find all currents.",
          solution:
            "$R_{23} = \\frac{6\\cdot3}{9} = 2$ Ω; $R_{eq} = 4 + 2 = 6$ Ω; $I_1 = 12/6 = 2$ A; $U_{23} = I_1 R_{23} = 4$ V; $I_2 = 4/6 \\approx 0{,}667$ A; $I_3 = 4/3 \\approx 1{,}333$ A. Check: $I_2 + I_3 = 2$ A.",
        },
      ],
    },
    {
      id: "s2",
      title: "Circuit calculation using Kirchhoff's laws",
      blocks: [
        {
          type: "text",
          md: "The method is universal and suitable for complex circuits. A system of equations is set up in which the unknowns are the branch currents.",
        },
        {
          type: "text",
          md: "Algorithm:\n- Assign branch currents arbitrarily.\n- Number the nodes.\n- Choose independent loops and traversal directions.\n- Set up the equations and solve the system.",
        },
        {
          type: "formula",
          tex: "N_{KCL} = N_n - 1, \\qquad N_{KVL} = N_b - (N_n - 1) - N_J",
          caption: "N_n is the number of nodes, N_b the number of branches, N_J the number of branches with an ideal current source. The loop traversal directions and current arrows are chosen arbitrarily.",
        },
        {
          type: "example",
          title: "How many equations?",
          md: "Circuit: 4 nodes, 6 branches, 1 ideal current source.",
          solution: "$N_{KCL} = 4 - 1 = 3$; $N_{KVL} = 6 - 3 - 1 = 2$. Total: 5 equations for 5 unknown currents.",
        },
        {
          type: "check",
          question: {
            id: "c1l02-check1",
            prompt: "A circuit has 5 nodes, 8 branches and one ideal current source (its branch is counted too). How many equations must be set up using Kirchhoff's voltage law?",
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "3" },
              { id: "c", text: "8" },
              { id: "d", text: "2" },
            ],
            correct: "b",
            explanation: "By KCL: 5−1 = 4 equations. By KVL: 8 − 4 − 1 = 3 equations. Total: 7 equations for 7 unknown currents (the current in the branch with the current source is known).",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Power balance",
      blocks: [
        {
          type: "text",
          md: "After calculating the currents, the solution is always checked. The sum of the powers delivered by the sources equals the sum of the powers consumed by the resistors:",
        },
        {
          type: "formula",
          tex: "\\sum P_{src} = \\sum P_{cons}, \\qquad P_{cons} = \\sum I_k^2 R_k",
        },
        {
          type: "text",
          md: "The power of an EMF source $P_E = E I$ is positive if the directions of the EMF and the current coincide (the source delivers energy), and negative otherwise. For a current source $P_J = U_J J$, where $U_J$ is found from Kirchhoff's voltage law around a loop passing through the current source.",
        },
        {
          type: "keyIdea",
          title: "Why a power balance",
          md: "The power balance is the energy conservation law written for a circuit. If it does not hold, there is an error in the calculation (a sign, arithmetic, or an incorrectly set-up equation). It is the fastest way to check yourself in a test.",
        },
      ],
    },
    {
      id: "s4",
      title: "Superposition method",
      blocks: [
        {
          type: "text",
          md: "For circuits with several sources. It is based on the superposition principle: the current in a branch equals the algebraic sum of the currents produced by each source separately.",
        },
        {
          type: "formula",
          tex: "I_k = I_k^{(1)} + I_k^{(2)} + \\dots + I_k^{(m)}",
        },
        {
          type: "text",
          md: "When constructing a partial circuit, one source is left in place and the others are replaced by their internal resistances: an ideal EMF source → a short circuit ($R = 0$), an ideal current source → an open circuit ($R \\to \\infty$, the branch is broken).",
        },
        {
          type: "warning",
          title: "Only for linear circuits",
          md: "The superposition method cannot be applied to nonlinear circuits or to the calculation of powers (power is quadratic in current: $P = (I_1 + I_2)^2 R \\ne I_1^2R + I_2^2R$).",
        },
        {
          type: "example",
          title: "Superposition",
          md: "Two sources $E_1 = 10$ V and $E_2 = 5$ V, $R_1 = R_2 = R_3 = 10$ Ω. Calculate the currents part by part and add them.",
          solution:
            "First we leave $E_1$ (shorting E₂): $R_{23} = 5$ Ω, $R_{eq} = 15$ Ω, $I^{(1)} = 10/15 = 0{,}667$ A. Then $E_2$: $I^{(2)} = 5/15 = 0{,}333$ A. The resulting current in the common branch = the sum of the partial currents taking their directions into account.",
        },
      ],
    },
    {
      id: "s5",
      title: "Maximum power transfer. Efficiency",
      blocks: [
        {
          type: "text",
          md: "A source $E$ with internal resistance $R_g$ operates into a load $R_{load}$:",
        },
        {
          type: "formula",
          tex: "I = \\frac{E}{R_g + R_{load}}, \\qquad P_{load} = I^2 R_{load} = \\frac{E^2 R_{load}}{(R_g+R_{load})^2}",
        },
        {
          type: "text",
          md: "Let us examine $P_{load}(R_{load})$ for a maximum:",
        },
        {
          type: "formula",
          tex: "\\frac{dP_{load}}{dR_{load}} = 0 \\;\\Rightarrow\\; R_{load} = R_g, \\qquad P_{max} = \\frac{E^2}{4R_g}",
          caption: "Maximum power is delivered to the load when the load resistance equals the internal resistance of the source.",
        },
        {
          type: "formula",
          tex: "\\eta = \\frac{P_{load}}{P_{src}} = \\frac{I^2 R_{load}}{I^2 (R_g+R_{load})} = \\frac{R_{load}}{R_g+R_{load}}",
          caption: "When R_load = R_g, efficiency = 50%. When R_load → ∞, efficiency → 100%, but power → 0.",
        },
        {
          type: "keyIdea",
          title: "Two different “optima”",
          md: "In **communications engineering** it is important to transfer maximum power to the load → matching $R_{load} = R_g$ (50% efficiency is acceptable). In **power engineering** efficiency is what matters → $R_{load} \\gg R_g$, with efficiency close to 100%, although the power is less than the maximum possible.",
        },
        {
          type: "check",
          question: {
            id: "c1l02-check2",
            prompt: "At what load resistance will a source $E = 12$ V, $R_g = 6$ Ω deliver maximum power, and what is that power?",
            options: [
              { id: "a", text: "R_load = 0, P = 24 W" },
              { id: "b", text: "R_load = 6 Ω, P = 6 W" },
              { id: "c", text: "R_load = 12 Ω, P = 12 W" },
              { id: "d", text: "R_load → ∞, P is maximum" },
            ],
            correct: "b",
            explanation: "Maximum at R_load = R_g = 6 Ω: P = E²/(4R_g) = 144/24 = 6 W. As R_load → ∞ the power tends to zero, although the efficiency grows.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "N_{KCL} = N_n - 1, \\quad N_{KVL} = N_b - (N_n-1) - N_J", name: "Number of Kirchhoff equations" },
    { tex: "\\sum P_{src} = \\sum I_k^2 R_k", name: "Power balance" },
    { tex: "I_1 = I\\frac{R_2}{R_1+R_2}", name: "Current division" },
    { tex: "P_{load} = \\frac{E^2 R_{load}}{(R_g+R_{load})^2}", name: "Power in the load" },
    { tex: "R_{load} = R_g \\Rightarrow P_{max} = \\frac{E^2}{4R_g}", name: "Maximum power transfer" },
    { tex: "\\eta = \\frac{R_{load}}{R_g+R_{load}}", name: "Source efficiency" },
  ],
  quiz: [
    {
      id: "c1l02-q1",
      prompt: "When setting up equations by the Kirchhoff's laws method for a circuit with $N_n$ nodes, the number of equations for the current law equals…",
      options: [
        { id: "a", text: "$N_n$" },
        { id: "b", text: "$N_n - 1$" },
        { id: "c", text: "$N_n + 1$" },
        { id: "d", text: "the number of loops" },
      ],
      correct: "b",
      explanation: "One equation for a node is always linearly dependent on the others (the sum of all currents in the circuit is zero), so there are exactly N_n − 1 independent equations.",
    },
    {
      id: "c1l02-q2",
      prompt: "When constructing a partial circuit in the superposition method, an ideal EMF source is replaced by…",
      options: [
        { id: "a", text: "an open circuit" },
        { id: "b", text: "a short circuit" },
        { id: "c", text: "a resistance R = E" },
        { id: "d", text: "a current source J = E" },
      ],
      correct: "b",
      explanation: "An ideal EMF source has zero internal resistance → it is shorted. An ideal current source has infinite resistance → it is opened.",
    },
    {
      id: "c1l02-q3",
      prompt: "For a circuit: $E = 20$ V, $R_g = 5$ Ω, $R_{load} = 5$ Ω. What power is dissipated in the load?",
      options: [
        { id: "a", text: "10 W" },
        { id: "b", text: "20 W" },
        { id: "c", text: "40 W" },
        { id: "d", text: "5 W" },
      ],
      correct: "b",
      explanation: "I = 20/(5+5) = 2 A; P_load = I²R_load = 4·5 = 20 W. This is also the maximum: E²/(4R_g) = 400/20 = 20 W.",
    },
    {
      id: "c1l02-q4",
      prompt: "The efficiency of a source when transferring maximum power to the load equals…",
      options: [
        { id: "a", text: "100%" },
        { id: "b", text: "50%" },
        { id: "c", text: "25%" },
        { id: "d", text: "it depends on the EMF" },
      ],
      correct: "b",
      explanation: "When R_load = R_g, half of the power is lost inside the source: η = R_load/(R_g+R_load) = 50%.",
    },
    {
      id: "c1l02-q5",
      prompt: "Can the power in a resistor be calculated by the superposition method?",
      options: [
        { id: "a", text: "Yes, power also adds up" },
        { id: "b", text: "No: power is quadratic in current, the superposition principle does not apply to it" },
        { id: "c", text: "Yes, if the sources are identical" },
        { id: "d", text: "Only for resistors" },
      ],
      correct: "b",
      explanation: "First the currents from each source are added, and only then is the power calculated from the resulting current. Partial powers cannot be added: (I₁+I₂)² ≠ I₁² + I₂².",
    },
    {
      id: "c1l02-q6",
      prompt: "Why is a power balance a good check of a calculation?",
      options: [
        { id: "a", text: "It checks Ohm's and Kirchhoff's laws indirectly, through the energy conservation law" },
        { id: "b", text: "It checks only the arithmetic" },
        { id: "c", text: "It does not depend on the current directions" },
        { id: "d", text: "It works only for a single branch" },
      ],
      correct: "a",
      explanation: "The balance relies on all currents and voltages of the circuit: if the equations or signs are wrong, the power sums will not match. But the balance can also come out right with mutually compensating errors, so it is useful to check individual currents as well.",
    },
  ],
  summary: [
    "Reduction: replace the passive part with a single R_eq, calculate the total current, then “unfold” back.",
    "By Kirchhoff: N_n−1 equations for currents and N_b−(N_n−1)−N_J for voltages.",
    "Power balance Σ P_src = Σ I²R is a mandatory check.",
    "Superposition: each source in turn, the others switched off (E → short circuit, J → open circuit). Only for linear quantities.",
    "Maximum power at R_load = R_g (50% efficiency); in power engineering, on the contrary, they strive for efficiency.",
  ],
};
