import type { Lecture } from "../../types";

export const lecture01: Lecture = {
  id: "c1-l01",
  course: 1,
  number: 1,
  title: "Basic definitions and elements of electric circuits",
  subtitle: "Current, voltage, power, R, L, C, sources, Ohm's and Kirchhoff's laws, connections of elements",
  source: "лекция 1.pdf · 42 слайда",
  minutes: 45,
  goals: [
    "Understand what current, voltage, energy and power are and in what units they are measured",
    "Distinguish ideal circuit elements: R, L, C and EMF and current sources",
    "Apply Ohm's law and both Kirchhoff's laws fluently",
    "Calculate equivalent resistances for series and parallel connections",
    "Be able to convert a “delta” into a “star” and back",
  ],
  sections: [
    {
      id: "s1",
      title: "Current, voltage, energy and power",
      blocks: [
        {
          type: "text",
          md: "Electric current is the ordered motion of electric charges. It is “pushed” by the electric field. If the field is constant, the current is also constant and is denoted $I$; if the field changes, the current is alternating $i(t)$.",
        },
        {
          type: "formula",
          tex: "i = \\lim_{\\Delta t \\to 0} \\frac{\\Delta q}{\\Delta t} = \\frac{dq}{dt}, \\quad [i] = \\frac{1\\ \\text{C}}{1\\ \\text{s}} = 1\\ \\text{A}",
          caption: "Current is the rate of charge transfer. Ampere = coulomb per second.",
        },
        {
          type: "text",
          md: "The direction of current on a diagram is chosen arbitrarily and shown with an arrow. If the calculated value turns out positive, the actual direction coincides with the chosen one; if negative, it is opposite. This is a very important rule: **the sign of a current always indicates only the direction relative to the chosen arrow**.",
        },
        {
          type: "text",
          md: "Voltage (potential difference) is the energy that the electric field spends on transferring a unit positive charge from one point to another:",
        },
        {
          type: "formula",
          tex: "U = \\lim_{\\Delta q \\to 0} \\frac{\\Delta W}{\\Delta q} = \\frac{dW}{dq}, \\quad [U] = \\frac{1\\ \\text{J}}{1\\ \\text{C}} = 1\\ \\text{V}",
          caption: "Volt = joule per coulomb. A voltmeter is connected in parallel with the section.",
        },
        {
          type: "text",
          md: "The voltage across a circuit section equals the potential difference: $u_{12} = \\varphi_1 - \\varphi_2$, where $\\varphi_1, \\varphi_2$ are the potentials of points 1 and 2.",
        },
        {
          type: "text",
          md: "The work done in transferring charge, and power:",
        },
        {
          type: "formula",
          tex: "W = \\int_{-\\infty}^{t} u(t)\\,i(t)\\,dt = \\int_{-\\infty}^{t} p(t)\\,dt, \\qquad p = \\frac{dW}{dt} = u\\,i",
          caption: "Power p = u·i, in watts: 1 W = 1 V · 1 A.",
        },
        {
          type: "keyIdea",
          title: "Sign rule for power",
          md: "Power $p = ui$ is an algebraic quantity. If the current enters the “+” terminal of the voltage, then $p>0$: the element **consumes** energy. If the current leaves the “+”, then $p<0$: the element **delivers** energy to the external circuit.",
        },
        {
          type: "example",
          title: "A current of 2 A flows through an element, the voltage across it is 10 V (the arrows are consistent: the current enters the “+”).",
          md: "Find the power and determine whether the element consumes or delivers energy.",
          solution:
            "$p = ui = 10 \\cdot 2 = 20$ W > 0 → the element consumes 20 W. If the current were directed out of the “+” terminal (that is, $i$ with a minus sign in the consistent system), then $p = 10\\cdot(-2) = -20$ W → the element delivers 20 W.",
        },
      ],
    },
    {
      id: "s2",
      title: "Passive elements: R, L, C",
      blocks: [
        {
          type: "text",
          md: "An electric circuit is a set of devices intended for the passage of electric current. Its elements are divided into **passive** ones (which consume or store energy: resistors, inductances, capacitances) and **active** ones (which generate energy: EMF and current sources).",
        },
        {
          type: "table",
          head: ["Element", "Defining relation", "Unit", "What it stores"],
          rows: [
            ["Resistor R", "$u_R = R\\,i$", "Ohm (Ω = V/A)", "Nothing, only heat"],
            ["Inductance L", "$\\Psi = L\\,i$; $u_L = L\\frac{di}{dt}$", "Henry (H = Wb/A)", "Magnetic field energy"],
            ["Capacitance C", "$q = C\\,u_C$; $i = C\\frac{du_C}{dt}$", "Farad (F = C/V)", "Electric field energy"],
          ],
        },
        {
          type: "text",
          md: "A resistor represents energy losses: $u_R = R i$, and conductance $G = 1/R$ is measured in siemens (S). The dependence of current on voltage is called the **voltage–current characteristic (V-I curve)**. For a linear resistor the V-I curve is a straight line according to Ohm's law.",
        },
        {
          type: "formula",
          tex: "u_L = \\frac{d\\Psi}{dt} = L\\frac{di}{dt}, \\qquad i(t) = i(0) + \\frac{1}{L}\\int_0^t u_L(\\tau)\\,d\\tau",
          caption: "In a DC circuit an inductor behaves like a short circuit: u_L = 0.",
        },
        {
          type: "formula",
          tex: "i = \\frac{dq}{dt} = C\\frac{du_C}{dt}, \\qquad u_C(t) = u_C(0) + \\frac{1}{C}\\int_0^t i(\\tau)\\,d\\tau",
          caption: "In a DC circuit a capacitor behaves like an open circuit: i = 0.",
        },
        {
          type: "formula",
          tex: "p_R = R i^2 = \\frac{u_R^2}{R} \\ge 0, \\qquad p_L = u_L i = \\frac{d}{dt}\\left(\\frac{L i^2}{2}\\right), \\qquad p_C = u_C i = \\frac{d}{dt}\\left(\\frac{C u_C^2}{2}\\right)",
          caption: "A resistor always consumes (p_R ≥ 0); L and C store and return energy.",
        },
        {
          type: "check",
          question: {
            id: "c1l01-check1",
            prompt: "In a DC circuit an inductor behaves as…",
            options: [
              { id: "a", text: "an open circuit" },
              { id: "b", text: "a short circuit" },
              { id: "c", text: "a resistor with resistance ωL" },
              { id: "d", text: "a voltage source" },
            ],
            correct: "b",
            explanation:
              "At constant current di/dt = 0, therefore u_L = L·di/dt = 0: the inductor produces no voltage drop, that is, it behaves like a wire (short circuit). A capacitor, on the contrary, does not pass current at constant voltage (open circuit).",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Active elements: EMF and current sources",
      blocks: [
        {
          type: "text",
          md: "An **ideal EMF (voltage) source** is a one-port network whose terminal voltage does not depend on the current flowing through it. Its V-I curve is a horizontal line $U = E$.",
        },
        {
          type: "text",
          md: "A **real EMF source** is represented as an ideal source $E$ with a series internal resistance $R_g$: $U = E - I R_g$. The smaller $R_g$, the closer it is to ideal.",
        },
        {
          type: "text",
          md: "An **ideal current source** $J$ maintains a given current through its terminals regardless of voltage. In a real current source the internal resistance $R_g$ is connected in parallel and is large.",
        },
        {
          type: "keyIdea",
          title: "Source conversion",
          md: "A real EMF source $(E, R_g)$ and a real current source $(J, R_g)$ with the same $R_g$ are equivalent if $J = E/R_g$, that is, $E = J R_g$. At the external terminals they produce the same voltage and current.",
        },
        {
          type: "text",
          md: "Directions of EMF and current: if they coincide in direction, the source delivers energy to the circuit; if they are opposite, it consumes energy (for example, it charges).",
        },
        {
          type: "example",
          title: "Source conversion",
          md: "A real source $E = 12$ V with internal resistance $R_g = 4$ Ω. Find the equivalent current source.",
          solution: "$J = E/R_g = 12/4 = 3$ A, $R_g = 4$ Ω (connected in parallel). Check: with a load of 8 Ω both give $I = 12/(4+8) = 1$ A and $U = 8$ V; in the second case $U = J\\,(R_g \\parallel R_{load}) = 3\\cdot\\frac{4\\cdot8}{12} = 8$ V.",
        },
      ],
    },
    {
      id: "s4",
      title: "Circuit diagram: nodes, branches, loops",
      blocks: [
        {
          type: "text",
          md: "An electric circuit diagram is a graphical representation of a circuit showing how the elements are connected.",
        },
        {
          type: "text",
          md: "- **Node** — a point where three or more branches meet (a principal node).\n- **Branch** — a section between two nodes carrying a single current.\n- **Loop** — a closed path through several branches.\n- **Independent loop** — a loop containing at least one new branch that is not part of the other loops.",
        },
        {
          type: "warning",
          title: "Counting equations",
          md: "Let the number of branches be $N_b$ and the number of nodes $N_n$. Kirchhoff's current law gives $N_n - 1$ independent equations, and the voltage law gives $N_b - (N_n - 1) - N_J$, where $N_J$ is the number of branches with current sources. Together they always cover all unknown currents.",
        },
      ],
    },
    {
      id: "s5",
      title: "Ohm's law",
      blocks: [
        {
          type: "text",
          md: "**For a section of a passive circuit:** the current is directed from a higher potential to a lower one.",
        },
        {
          type: "formula",
          tex: "I = \\frac{U_{12}}{R_1 + \\dots + R_N} = \\frac{\\varphi_1 - \\varphi_2}{R_{eq}}",
        },
        {
          type: "text",
          md: "**For a section with EMF sources:** the EMF is taken with a “+” sign if its direction coincides with the direction of the current, and with a “−” sign otherwise:",
        },
        {
          type: "formula",
          tex: "I = \\frac{\\varphi_1 - \\varphi_2 + E_1 - E_2}{R_1 + R_2 + R_3} = \\frac{U_{12} + E_{eq}}{R_{eq}}",
          caption: "For a closed loop U₁₂ = 0, therefore I = ΣE / ΣR.",
        },
        {
          type: "example",
          title: "Closed loop",
          md: "A loop with $E_1 = 12$ V, $E_2 = 6$ V (opposing), $E_3 = 2$ V (opposing), $R_1 = 2$ Ω, $R_2 = 4$ Ω, $R_3 = 2$ Ω. Find the current.",
          solution: "$I = \\frac{E_1 + E_2 - E_3}{R_1 + R_2 + R_3} = \\frac{12 + 6 - 2}{8} = 2$ A (counting E₂ as aiding and E₃ as opposing the traversal).",
        },
      ],
    },
    {
      id: "s6",
      title: "Kirchhoff's laws",
      blocks: [
        {
          type: "text",
          md: "**First law (KCL)** — for a node: the algebraic sum of the currents of the branches meeting at a node is zero. Currents entering the node are taken with one sign, those leaving with the other.",
        },
        {
          type: "formula",
          tex: "\\sum_{k=1}^{m} \\pm i_k = 0",
          caption: "Corollary: as much charge flows into a node as flows out (charge conservation law).",
        },
        {
          type: "text",
          md: "**Second law (KVL)** — for a loop: the algebraic sum of the voltage drops across the passive elements equals the algebraic sum of the EMFs in the loop for the chosen traversal direction.",
        },
        {
          type: "formula",
          tex: "\\sum_{k=1}^{m} U_k = \\sum_{k=1}^{m} E_k",
        },
        {
          type: "example",
          title: "Kirchhoff's voltage law",
          md: "Traversal along the direction of the currents: $E_1 + E_2 - E_3 = I_1R_1 + I_2R_2 - I_3R_3 - I_4(R_4 + R_5)$.",
        },
        {
          type: "check",
          question: {
            id: "c1l01-check2",
            prompt: "Currents of 2 A and 3 A flow into a node, and a current $I_x$ flows out of it. What is $I_x$?",
            options: [
              { id: "a", text: "1 A" },
              { id: "b", text: "5 A" },
              { id: "c", text: "6 A" },
              { id: "d", text: "the voltages must be known" },
            ],
            correct: "b",
            explanation: "By KCL: 2 + 3 − I_x = 0 ⇒ I_x = 5 A. Voltages are not needed — Kirchhoff's current law is only about currents.",
          },
        },
      ],
    },
    {
      id: "s7",
      title: "Series and parallel connection",
      blocks: [
        {
          type: "text",
          md: "Elements are connected **in series** if the same current flows through them (they are in the same branch). In this case resistances and inductances add up, while capacitances add reciprocally:",
        },
        {
          type: "formula",
          tex: "R_{eq} = R_1 + R_2 + \\dots + R_n, \\quad L_{eq} = L_1 + \\dots + L_n, \\quad \\frac{1}{C_{eq}} = \\frac{1}{C_1} + \\dots + \\frac{1}{C_n}",
        },
        {
          type: "text",
          md: "Elements are connected **in parallel** if they are connected to the same pair of nodes (the voltage across them is the same). Conductances add up:",
        },
        {
          type: "formula",
          tex: "G_{eq} = \\frac{1}{R_{eq}} = G_1 + G_2 + \\dots = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots, \\qquad C_{eq} = C_1 + C_2 + \\dots",
        },
        {
          type: "formula",
          tex: "R_{eq} = \\frac{R_1 R_2}{R_1 + R_2}",
          caption: "A special case of two parallel resistors.",
        },
        {
          type: "sim",
          id: "dc-lab",
        },
        {
          type: "text",
          md: "**Current divider formula**: the current through one of two parallel branches equals the total current multiplied by the resistance of the *other* branch and divided by the sum of the resistances:",
        },
        {
          type: "formula",
          tex: "I_1 = I \\frac{R_2}{R_1 + R_2}, \\qquad I_2 = I \\frac{R_1}{R_1 + R_2}",
        },
        {
          type: "example",
          title: "Parallel connection",
          md: "Two resistors of 6 Ω and 3 Ω are connected in parallel to a 12 V source. Find the equivalent resistance and the currents.",
          solution: "$R_{eq} = \\frac{6\\cdot3}{9} = 2$ Ω; total current $I = 12/2 = 6$ A; $I_1 = 6\\cdot\\frac{3}{9} = 2$ A; $I_2 = 6\\cdot\\frac{6}{9} = 4$ A. Check: $I_1R_1 = I_2R_2 = 12$ V.",
        },
      ],
    },
    {
      id: "s8",
      title: "Delta ↔ star conversion",
      blocks: [
        {
          type: "text",
          md: "Sometimes a circuit cannot be reduced using only series and parallel combinations — then equivalent conversions come in handy. In a “delta” three elements are connected in a closed ring; in a “star” three rays meet at a common neutral point.",
        },
        {
          type: "formula",
          tex: "R_1 = \\frac{R_{12}R_{31}}{R_{12}+R_{23}+R_{31}}, \\quad R_2 = \\frac{R_{12}R_{23}}{R_{12}+R_{23}+R_{31}}, \\quad R_3 = \\frac{R_{13}R_{23}}{R_{12}+R_{23}+R_{31}}",
          caption: "Delta → star: the resistance of a ray = the product of the adjacent sides / the sum of all three.",
        },
        {
          type: "formula",
          tex: "R_{12} = R_1 + R_2 + \\frac{R_1R_2}{R_3}, \\quad R_{13} = R_1 + R_3 + \\frac{R_1R_3}{R_2}, \\quad R_{23} = R_2 + R_3 + \\frac{R_2R_3}{R_1}",
          caption: "Star → delta: a side = the sum of the two rays + their product / the third ray.",
        },
        {
          type: "example",
          title: "Symmetric delta",
          md: "A delta of three 30 Ω resistors. Find the equivalent star.",
          solution: "$R_{star} = \\frac{30\\cdot30}{90} = 10$ Ω for each ray. With symmetry always ZΔ = 3Z★.",
        },
        {
          type: "check",
          question: {
            id: "c1l01-check3",
            prompt: "A delta of resistors 10, 20 and 30 Ω. What is the star ray “looking” toward the vertex between 10 and 20 Ω?",
            options: [
              { id: "a", text: "10·20/60 ≈ 3.33 Ω" },
              { id: "b", text: "(10+20+30)/3 = 20 Ω" },
              { id: "c", text: "10·30/60 = 5 Ω" },
              { id: "d", text: "10 Ω" },
            ],
            correct: "a",
            explanation: "The star ray at a vertex = the product of the two adjacent sides of the delta divided by the sum of all sides: R = 10·20/(10+20+30) = 200/60 ≈ 3.33 Ω.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "i = \\frac{dq}{dt}, \\quad u = \\frac{dW}{dq}, \\quad p = ui", name: "Current, voltage, power" },
    { tex: "u_R = Ri, \\quad u_L = L\\frac{di}{dt}, \\quad i = C\\frac{du_C}{dt}", name: "Passive elements" },
    { tex: "J = \\frac{E}{R_g}", name: "Converting an EMF source into a current source" },
    { tex: "I = \\frac{\\sum E}{\\sum R}", name: "Ohm's law for a closed loop" },
    { tex: "\\sum i_k = 0 \\quad \\text{(node)}; \\qquad \\sum U_k = \\sum E_k \\quad \\text{(loop)}", name: "Kirchhoff's laws" },
    { tex: "R_{series} = \\sum R_k, \\quad \\frac{1}{R_{parallel}} = \\sum \\frac{1}{R_k}", name: "Equivalent resistances" },
    { tex: "R_1 = \\frac{R_{12}R_{31}}{R_{12}+R_{23}+R_{31}}", name: "Delta → star" },
    { tex: "R_{12} = R_1 + R_2 + \\frac{R_1R_2}{R_3}", name: "Star → delta" },
  ],
  quiz: [
    {
      id: "c1l01-q1",
      prompt: "In a calculation the current turned out negative ($I = -2$ A). What does this mean?",
      options: [
        { id: "a", text: "The current is 2 times less than expected" },
        { id: "b", text: "The actual direction is opposite to the chosen arrow on the diagram" },
        { id: "c", text: "There is a calculation error — current cannot be negative" },
        { id: "d", text: "The current flows in both directions" },
      ],
      correct: "b",
      explanation: "The sign of the current reflects only the direction relative to the arbitrarily chosen positive direction. A negative value means that the actual current flows opposite to the arrow.",
    },
    {
      id: "c1l01-q2",
      prompt: "Which expression corresponds to Kirchhoff's current law for a node?",
      options: [
        { id: "a", text: "$\\sum U_k = \\sum E_k$" },
        { id: "b", text: "$\\sum i_k = 0$" },
        { id: "c", text: "$u = iR$" },
        { id: "d", text: "$p = ui$" },
      ],
      correct: "b",
      explanation: "Kirchhoff's first law (current law) states: the algebraic sum of currents at a node is zero. The second law (voltage law) is ΣU = ΣE around a loop.",
    },
    {
      id: "c1l01-q3",
      prompt: "Two resistors of 6 Ω and 3 Ω are connected in parallel. The equivalent resistance is:",
      options: [
        { id: "a", text: "9 Ω" },
        { id: "b", text: "4.5 Ω" },
        { id: "c", text: "2 Ω" },
        { id: "d", text: "18 Ω" },
      ],
      correct: "c",
      explanation: "R = R₁R₂/(R₁+R₂) = 6·3/(6+3) = 18/9 = 2 Ω. A parallel connection always gives a result smaller than the smallest of the resistances.",
    },
    {
      id: "c1l01-q4",
      prompt: "An EMF source E = 12 V with an internal resistance of 4 Ω. What is the equivalent current source?",
      options: [
        { id: "a", text: "$J = 3$ A, $R = 4$ Ω in parallel" },
        { id: "b", text: "$J = 48$ A, $R = 4$ Ω" },
        { id: "c", text: "$J = 3$ A, $R = 4$ Ω in series" },
        { id: "d", text: "$J = 0.33$ A, $R = 4$ Ω" },
      ],
      correct: "a",
      explanation: "J = E/R = 12/4 = 3 A; the internal resistance remains 4 Ω but is connected in parallel with the current source (the current source sets the current at the node, and the leakage flows through R).",
    },
    {
      id: "c1l01-q5",
      prompt: "The current through an element flows from the “+” terminal to the “−” terminal (voltage u > 0). The power of the element is:",
      options: [
        { id: "a", text: "positive, the element consumes energy" },
        { id: "b", text: "negative, the element delivers energy" },
        { id: "c", text: "equal to zero" },
        { id: "d", text: "always negative" },
      ],
      correct: "b",
      explanation: "If the current leaves the “+” terminal, then in the consistent reference system i < 0 (or u < 0), hence p = ui < 0: the element delivers energy. The one into which the current flows through the “+” consumes energy.",
    },
    {
      id: "c1l01-q6",
      prompt: "What stores magnetic field energy?",
      options: [
        { id: "a", text: "a resistor" },
        { id: "b", text: "a capacitor" },
        { id: "c", text: "an inductor" },
        { id: "d", text: "an ideal EMF source" },
      ],
      correct: "c",
      explanation: "Magnetic field energy W = Li²/2 is stored in an inductance. A capacitor stores electric field energy W = Cu²/2; a resistor only dissipates heat.",
    },
    {
      id: "c1l01-q7",
      prompt: "Three 5 Ω resistors are connected in series with a 15 V source. What is the current?",
      options: [
        { id: "a", text: "1 A" },
        { id: "b", text: "3 A" },
        { id: "c", text: "0.33 A" },
        { id: "d", text: "5 A" },
      ],
      correct: "a",
      explanation: "R_eq = 5+5+5 = 15 Ω, I = U/R = 15/15 = 1 A.",
    },
  ],
  summary: [
    "Current is the rate of charge transfer (A), voltage is work per unit charge (V), power p = ui (W).",
    "Passive elements: R (losses), L (magnetic field), C (electric field). At DC, L is a short circuit and C is an open circuit.",
    "An EMF source with R_g is equivalent to a current source J = E/R_g with the same R_g.",
    "Ohm's law for a closed loop: I = ΣE/ΣR; Kirchhoff's current law: Σi = 0 at a node; voltage law: ΣU = ΣE around a loop.",
    "A series connection adds resistances, a parallel connection adds conductances.",
    "The Δ↔Y conversion allows “bridge” circuits to be reduced.",
  ],
};
