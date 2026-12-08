import type { Lecture } from "../../types";

export const lecture03: Lecture = {
  id: "c1-l03",
  course: 1,
  number: 3,
  title: "Mesh current, nodal voltage and equivalent generator methods",
  subtitle: "Mesh and nodal methods without circuit transformation, choosing the reference node, Thevenin's and Norton's theorems",
  source: "лекция 3.pdf · 38 слайдов",
  minutes: 40,
  goals: [
    "Set up the mesh current equations and understand the signs of mutual resistances",
    "Set up the nodal voltage equations and choose the reference node correctly",
    "Eliminate unnecessary equations when current sources are present",
    "Find the parameters of the equivalent generator (Thevenin/Norton) and calculate the current of a single branch",
  ],
  sections: [
    {
      id: "s1",
      title: "Mesh current method (MCM)",
      blocks: [
        {
          type: "text",
          md: "A method without transforming the circuit. It is convenient when there are many nodes and few independent loops. Instead of branch currents, **mesh currents** are introduced — they coincide in magnitude and direction with the currents of branches that are not common to several loops.",
        },
        {
          type: "text",
          md: "- **Self-resistance of a loop** $R_{11}$ — the sum of all resistances of the loop.\n- **Mutual resistance of loops** $R_{12}$ — the sum of the resistances of the branches common to two loops.\n- **Self-EMF of a loop** $E_{11}$ — the algebraic sum of the EMFs in the loop.",
        },
        {
          type: "formula",
          tex: "\\begin{cases} I_{11}R_{11} \\pm I_{22}R_{12} = E_{11} \\\\ \\pm I_{11}R_{12} + I_{22}R_{22} = E_{22} \\end{cases}",
          caption: "The “+” sign for the mutual term if the mesh currents flow through the common branch in the same direction, “−” if in opposite directions.",
        },
        {
          type: "text",
          md: "Algorithm:\n- Label the branch currents and choose independent loops with directions of the mesh currents.\n- Calculate $R_{kk}$, $R_{km}$, $E_{kk}$.\n- Solve the system for the mesh currents.\n- Branch currents = algebraic sums of the mesh currents flowing through them.",
        },
        {
          type: "warning",
          title: "Branch with an ideal current source",
          md: "If there is a branch with an ideal current source, exactly one mesh current must flow through it, coinciding in direction with $J$ (an auxiliary loop). No equation is set up for this loop: its current is known.",
        },
        {
          type: "example",
          title: "Mesh current method",
          md: "Two independent loops: $R_{11} = R_1 + R_2$, $R_{22} = R_2 + R_3$, $R_{12} = -R_2$ (the mesh currents in the common branch $R_2$ are directed oppositely), $E_{11} = E_1$, $E_{22} = E_2$. System: $I_{11}(R_1+R_2) - I_{22}R_2 = E_1$; $-I_{11}R_2 + I_{22}(R_2+R_3) = E_2$.",
        },
      ],
    },
    {
      id: "s2",
      title: "Nodal voltage method (NVM)",
      blocks: [
        {
          type: "text",
          md: "Used when there are few nodes and many branches. The unknowns are the node potentials (nodal voltages relative to the reference node). Number of equations = number of unknown potentials = $N_n - 1$.",
        },
        {
          type: "text",
          md: "- **Self-conductance of a node** $G_{11}$ — the sum of the conductances of all branches connected to the node.\n- **Mutual conductance** $G_{12}$ — the sum of the conductances of the branches between nodes 1 and 2.\n- **Nodal current** $I_{node1}$ — the algebraic sum of the currents of the sources connected to the node.",
        },
        {
          type: "formula",
          tex: "\\begin{cases} \\varphi_1 G_{11} - \\varphi_2 G_{12} - \\dots = I_{node1} \\\\ -\\varphi_1 G_{12} + \\varphi_2 G_{22} - \\dots = I_{node2} \\end{cases}",
        },
        {
          type: "keyIdea",
          title: "Reference node",
          md: "The potential of one node is taken to be zero: $\\varphi_{ref} = 0$. It is convenient to choose as the reference the node to which an ideal EMF is connected: then the potential of the other end of this branch is immediately known. If $\\varphi_1 = 0$, then $\\varphi_2 = E$; if $\\varphi_2 = 0$, then $\\varphi_1 = -E$.",
        },
        {
          type: "text",
          md: "Sign rule for the nodal current: “+” if the source current flows **toward** the node, “−” if **away from** the node. For a branch with an ideal voltage source the contribution to the nodal current is $\\pm E/R$.",
        },
        {
          type: "warning",
          title: "Current source in the nodal method",
          md: "The conductance of a branch with an ideal current source is zero ($R \\to \\infty$, $G = 1/R \\to 0$), so it does not enter the self-conductances, and the source current itself is taken into account only in the nodal current.",
        },
        {
          type: "check",
          question: {
            id: "c1l03-check1",
            prompt: "How many equations are needed by the nodal voltage method for a circuit with 5 nodes?",
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "4" },
              { id: "c", text: "6" },
              { id: "d", text: "it depends on the number of branches" },
            ],
            correct: "b",
            explanation: "One node is taken as the reference (its potential is 0), the remaining 5−1 = 4 potentials are unknown → 4 equations.",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Equivalent generator method",
      blocks: [
        {
          type: "text",
          md: "Needed when the current in only one branch is to be found. The rest of the circuit relative to the terminals of this branch is replaced by an equivalent generator — by Thevenin's theorem (equivalent voltage generator) or Norton's theorem (equivalent current generator).",
        },
        {
          type: "formula",
          tex: "E_g = U_{oc}, \\qquad I = \\frac{E_g}{R_g + R}",
          caption: "Thevenin equivalent: the EMF of the equivalent generator = the open-circuit voltage at the terminals; the internal resistance = the input resistance of the circuit with the sources turned off.",
        },
        {
          type: "formula",
          tex: "J_g = I_{sc}, \\qquad I = J_g\\frac{R_g}{R_g + R}",
          caption: "Norton equivalent: the generator current = the short-circuit current of the terminals.",
        },
        {
          type: "formula",
          tex: "R_g = \\frac{U_{oc}}{I_{sc}}",
          caption: "The internal resistance can also be found experimentally: measure the open-circuit voltage and the short-circuit current.",
        },
        {
          type: "text",
          md: "Thevenin equivalent algorithm:\n- Label the sought current in branch R and choose its direction.\n- Remove R and find $R_{eq}$ relative to terminals a–b (EMF sources → short circuit, current sources → open circuit).\n- In the open-circuit mode calculate $U_{ab} = U_{oc}$ (coinciding in direction with the sought current).\n- $E_g = U_{oc}$, $R_g = R_{eq}$, then $I = E_g/(R_g + R)$.",
        },
        {
          type: "example",
          title: "Thevenin",
          md: "Circuit: $E = 12$ V, $R_1 = 4$ Ω in series, $R_2 = 6$ Ω in parallel, load $R_{load} = 2$ Ω in the third branch. Find the current through the load.",
          solution:
            "Without the load: $U_{oc} = E\\frac{R_2}{R_1+R_2} = 12\\cdot\\frac{6}{10} = 7{,}2$ V. $R_g = R_1 \\parallel R_2 = \\frac{4\\cdot6}{10} = 2{,}4$ Ω. Then $I_{load} = \\frac{7{,}2}{2{,}4+2} = 1{,}636$ A.",
        },
        {
          type: "check",
          question: {
            id: "c1l03-check2",
            prompt: "A Thevenin equivalent generator has $E_g = 10$ V and $R_g = 5$ Ω. What current will flow through the load $R_{load} = 5$ Ω?",
            options: [
              { id: "a", text: "2 A" },
              { id: "b", text: "1 A" },
              { id: "c", text: "0.5 A" },
              { id: "d", text: "4 A" },
            ],
            correct: "b",
            explanation: "$I = E_g/(R_g + R_{load}) = 10/10 = 1$ A. Incidentally, when R_load = R_g the maximum power is dissipated in the load.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "I_{11}R_{11} \\pm I_{22}R_{12} = E_{11}", name: "Mesh current equations" },
    { tex: "\\varphi_1 G_{11} - \\varphi_2 G_{12} = I_{node1}", name: "Nodal voltage equations" },
    { tex: "N_{mesh} = N_{loops}, \\quad N_{nodal} = N_n - 1", name: "Number of equations" },
    { tex: "E_g = U_{oc}, \\quad R_g = R_{eq}, \\quad I = \\frac{E_g}{R_g+R}", name: "Equivalent generator (Thevenin)" },
    { tex: "J_g = I_{sc}, \\quad R_g = \\frac{U_{oc}}{I_{sc}}", name: "Norton and experimental determination of R_g" },
  ],
  quiz: [
    {
      id: "c1l03-q1",
      prompt: "How many equations does the system for the mesh current method contain?",
      options: [
        { id: "a", text: "the number of branches" },
        { id: "b", text: "the number of independent loops" },
        { id: "c", text: "the number of nodes minus one" },
        { id: "d", text: "the number of sources" },
      ],
      correct: "b",
      explanation: "The unknowns of the mesh current method are the mesh currents; there are as many of them as independent loops: N_b − N_n + 1 (minus branches with current sources, if any).",
    },
    {
      id: "c1l03-q2",
      prompt: "Two mesh currents flow through a common branch in opposite directions. What sign does the mutual resistance $R_{12}$ have in the equations?",
      options: [
        { id: "a", text: "plus" },
        { id: "b", text: "minus" },
        { id: "c", text: "it does not matter" },
        { id: "d", text: "it depends on the EMF" },
      ],
      correct: "b",
      explanation: "If the directions of the mesh currents in the common branch coincide, “+”; if opposite, “−”. This is the sign rule of the mesh current method.",
    },
    {
      id: "c1l03-q3",
      prompt: "Which node is it reasonable to choose as the reference if an ideal EMF source is connected between nodes 1 and 2?",
      options: [
        { id: "a", text: "any of them, it is always equally convenient" },
        { id: "b", text: "one of nodes 1 or 2 — then the potential of the other is immediately ±E" },
        { id: "c", text: "the node with the largest number of branches" },
        { id: "d", text: "the node to which the current source is connected" },
      ],
      correct: "b",
      explanation: "If φ1 = 0, then φ2 = E (and conversely, φ2 = 0 → φ1 = −E). One equation is immediately eliminated.",
    },
    {
      id: "c1l03-q4",
      prompt: "What is taken into account in the nodal current $I_{node1}$?",
      options: [
        { id: "a", text: "only the currents of current sources" },
        { id: "b", text: "the algebraic sum of the currents of the sources connected to the node (EMF source currents are taken into account as E/R)" },
        { id: "c", text: "all branch currents" },
        { id: "d", text: "the sum of conductances" },
      ],
      correct: "b",
      explanation: "The nodal current is the “contribution of the sources” to the right-hand side: the currents of current sources and the currents produced by EMF sources (E/R). The “+” sign if the current is directed toward the node.",
    },
    {
      id: "c1l03-q5",
      prompt: "The EMF of the equivalent generator (Thevenin) equals…",
      options: [
        { id: "a", text: "the short-circuit current" },
        { id: "b", text: "the open-circuit voltage at the terminals" },
        { id: "c", text: "the sum of all EMFs of the circuit" },
        { id: "d", text: "the voltage across the load" },
      ],
      correct: "b",
      explanation: "E_g = U_oc (open-circuit mode), R_g = R_eq. For Norton J_g = I_sc.",
    },
    {
      id: "c1l03-q6",
      prompt: "What should the internal resistance $R_g$ be in the Thevenin equivalent for calculating the current of a branch?",
      options: [
        { id: "a", text: "zero" },
        { id: "b", text: "infinity" },
        { id: "c", text: "the equivalent resistance of the rest of the circuit relative to the terminals" },
        { id: "d", text: "the resistance of the branch itself" },
      ],
      correct: "c",
      explanation: "R_g = the input resistance of the whole rest of the circuit relative to terminals a–b with the sources turned off (EMF → short circuit, current → open circuit).",
    },
  ],
  summary: [
    "Mesh current method: the unknowns are the mesh currents, the number of equations = the number of independent loops; the signs of mutual resistances depend on the directions of the mesh currents.",
    "A branch with an ideal current source is made a loop with a known current, and no equation is written for it.",
    "Nodal voltage method: the unknowns are the node potentials, the number of equations = N_n − 1; the reference node is usually at the end of an ideal EMF.",
    "An ideal current source in the nodal method has zero conductance and enters only the nodal current.",
    "Equivalent generator method: E_g = U_oc, R_g = R_eq = U_oc/I_sc; for Norton J_g = I_sc. The method is good when the current of a single branch is needed.",
  ],
};
