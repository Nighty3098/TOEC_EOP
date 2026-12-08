import type { Lecture } from "../../types";

export const lecture04: Lecture = {
  id: "c2-l04",
  course: 2,
  number: 4,
  title: "Two-port networks",
  subtitle: "Classification, A-, Z-, Y-, H-parameters, connections, operating and characteristic parameters, operating attenuation",
  source: "2 курс/Лекция 4 2курс.pdf · 64 слайда",
  minutes: 55,
  goals: [
    "Classify two-port networks",
    "Write transmission equations in terms of A-parameters and the properties of reciprocal/symmetric two-ports",
    "Convert between parameter systems and calculate composite two-ports using matrices",
    "Understand operating and characteristic parameters, and operating attenuation",
  ],
  sections: [
    {
      id: "s1",
      title: "Definitions and classification",
      blocks: [
        {
          type: "text",
          md: "**Two-port network (two-port)** is an electric circuit of any complexity with two pairs of terminals (poles) through which pairwise equal currents flow. A special case is a two-port between a source and a load.",
        },
        {
          type: "text",
          md: "Classification:\n- by elements: linear/nonlinear, active/passive;\n- reciprocal (transmission in both directions is possible) and nonreciprocal;\n- symmetric (vertical axis of symmetry) and asymmetric;\n- balanced (horizontal axis) and unbalanced;\n- by structure: ladder (L-, T-, Π-shaped) and bridge.",
        },
      ],
    },
    {
      id: "s2",
      title: "Basic (primary) parameters: A-form",
      blocks: [
        {
          type: "text",
          md: "Transmission equations in the forward power transmission mode (current $I_2$ is the load current flowing from terminal 2 to 2'):",
        },
        {
          type: "formula",
          tex: "\\begin{cases} \\dot U_1 = A_{11}\\dot U_2 + A_{12}\\dot I_2 \\\\ \\dot I_1 = A_{21}\\dot U_2 + A_{22}\\dot I_2 \\end{cases} \\qquad \\begin{pmatrix}\\dot U_1\\\\\\dot I_1\\end{pmatrix} = A\\begin{pmatrix}\\dot U_2\\\\\\dot I_2\\end{pmatrix}",
          caption: "A-parameter matrix (generalized parameters, the main form of notation).",
        },
        {
          type: "text",
          md: "Properties of A-parameters: complex in the general case; determined only by the two-port itself and independent of external circuits; have a physical meaning; related to each other.",
        },
        {
          type: "formula",
          tex: "A_{11}A_{22} - A_{12}A_{21} = 1",
          caption: "Reciprocity condition: det A = 1. Any linear passive two-port is reciprocal (reciprocity principle).",
        },
        {
          type: "formula",
          tex: "A_{11} = A_{22}",
          caption: "Symmetry condition. A symmetric two-port is described by two independent parameters, a reciprocal (asymmetric) one by three.",
        },
        {
          type: "text",
          md: "Meaning of the parameters: $A_{11} = \\dot U_1/\\dot U_2$ at $I_2 = 0$ (voltage transfer coefficient in the open-circuit mode at the output); $A_{21} = \\dot I_1/\\dot U_2$ at $I_2 = 0$; $A_{12} = \\dot U_1/\\dot I_2$ at $U_2 = 0$ (transfer resistance in the short-circuit mode); $A_{22} = \\dot I_1/\\dot I_2$ at $U_2 = 0$ (current transfer coefficient in the short-circuit mode).",
        },
      ],
    },
    {
      id: "s3",
      title: "Other parameter systems: Z, Y, H, F",
      blocks: [
        {
          type: "formula",
          tex: "\\dot U_1 = Z_{11}\\dot I_1 + Z_{12}\\dot I_2, \\qquad \\dot U_2 = Z_{21}\\dot I_1 + Z_{22}\\dot I_2",
          caption: "Z-parameters (open-circuit parameters): Z11 = U1/I1 at I2=0, Z12 = U1/I2 at I1=0, etc.",
        },
        {
          type: "formula",
          tex: "\\dot I_1 = Y_{11}\\dot U_1 + Y_{12}\\dot U_2, \\qquad \\dot I_2 = Y_{21}\\dot U_1 + Y_{22}\\dot U_2",
          caption: "Y-parameters (short-circuit parameters).",
        },
        {
          type: "formula",
          tex: "\\dot U_1 = H_{11}\\dot I_1 + H_{12}\\dot U_2, \\qquad \\dot I_2 = H_{21}\\dot I_1 + H_{22}\\dot U_2",
          caption: "H-parameters (hybrid): convenient for transistors; [H] is used when describing electronic devices.",
        },
        {
          type: "formula",
          tex: "\\dot U_2 = F_{11}\\dot U_1 + F_{12}\\dot I_2, \\qquad \\dot I_1 = F_{21}\\dot U_1 + F_{22}\\dot I_2",
          caption: "F-parameters (reverse transmission).",
        },
        {
          type: "text",
          md: "Relation between A and Z: from $U_1 = A_{11}U_2 + A_{12}I_2$, $I_1 = A_{21}U_2 + A_{22}I_2$ we express $U_2, I_2$ in terms of $U_1, I_1$:",
        },
        {
          type: "formula",
          tex: "Z_{11} = \\frac{A_{11}}{A_{21}}, \\quad Z_{12} = Z_{21} = \\frac{1}{A_{21}}, \\quad Z_{22} = \\frac{A_{22}}{A_{21}}",
          caption: "The other relations are obtained similarly.",
        },
        {
          type: "text",
          md: "All forms of transmission equations are equivalent; the choice depends on the problem. Z and Y are convenient for connections, H for electronic devices, A for cascades and lines.",
        },
      ],
    },
    {
      id: "s4",
      title: "Connections of two-ports",
      blocks: [
        {
          type: "text",
          md: "If a complex two-port is composed of simple ones, its matrix is calculated according to the rules:",
        },
        {
          type: "formula",
          tex: "\\text{cascade: } [A] = [A_1]\\cdot[A_2]; \\quad \\text{series: } [Z] = [Z_1]+[Z_2]; \\quad \\text{parallel: } [Y] = [Y_1]+[Y_2]",
          caption: "Cascade connection multiplies A-matrices; series connection adds Z; parallel connection adds Y; series-parallel/parallel-series connection adds H/F.",
        },
        {
          type: "example",
          title: "Cascade of L-sections",
          md: "Connect in cascade two-ports with $A_1 = \\begin{pmatrix}1 & R_1\\\\0&1\\end{pmatrix}$ and $A_2 = \\begin{pmatrix}1&0\\\\1/R_2&1\\end{pmatrix}$.",
          solution: "$A = A_1A_2 = \\begin{pmatrix}1+R_1/R_2 & R_1\\\\1/R_2 & 1\\end{pmatrix}$ is an L-section with a series $R_1$ and a shunt $R_2$. Check det A = 1 ✓.",
        },
      ],
    },
    {
      id: "s5",
      title: "Methods for determining the parameters",
      blocks: [
        {
          type: "text",
          md: "- **Analytical:** calculate the circuit by any method (Kirchhoff, mesh current method, nodal voltage method) and express $U_1, I_1$ in terms of $U_2, I_2$.\n- **Partitioning:** a complex two-port is divided into simple ones and the matrices are multiplied.\n- **Experimental:** in the open-circuit and short-circuit modes at the output (and at the input), the ratios of voltages and currents are measured.",
        },
        {
          type: "formula",
          tex: "A_{11} = \\frac{U_1}{U_2}\\Big|_{I_2=0}, \\quad A_{21} = \\frac{I_1}{U_2}\\Big|_{I_2=0}, \\quad A_{12} = \\frac{U_1}{I_2}\\Big|_{U_2=0}, \\quad A_{22} = \\frac{I_1}{I_2}\\Big|_{U_2=0}",
        },
        {
          type: "sim",
          id: "two-port",
        },
      ],
    },
    {
      id: "s6",
      title: "Operating parameters",
      blocks: [
        {
          type: "text",
          md: "The two-port is connected between a source $(E, Z_g)$ and a load $Z_L$. The **input impedance** depends on the load:",
        },
        {
          type: "formula",
          tex: "Z_{in1} = \\frac{U_1}{I_1} = \\frac{A_{11}Z_L + A_{12}}{A_{21}Z_L + A_{22}}",
        },
        {
          type: "formula",
          tex: "Z_{oc1} = \\frac{A_{11}}{A_{21}}, \\quad Z_{sc1} = \\frac{A_{12}}{A_{22}}, \\quad Z_{oc2} = \\frac{A_{22}}{A_{21}}, \\quad Z_{sc2} = \\frac{A_{12}}{A_{11}}",
          caption: "Open-circuit and short-circuit impedances at the input and output sides.",
        },
        {
          type: "formula",
          tex: "H_{op} = \\frac{U_2}{U_1}\\sqrt{\\frac{Z_g}{Z_L}}\\Big|_{Z_L = Z_g^{\\ast}\\text{ or matching}}, \\qquad g_{op} = A_{op} + jB_{op} = \\ln\\frac{E}{2U_2}\\sqrt{\\frac{Z_L}{Z_g}}",
          caption: "Operating transfer function and operating propagation constant (operating phase B_op and operating attenuation A_op).",
        },
        {
          type: "formula",
          tex: "A_{op} = 10\\lg\\frac{P_{max}}{P_2}\\ [\\text{dB}]",
          caption: "Operating attenuation shows the reduction of apparent power at the output of the two-port relative to the maximum power that the source could deliver to a matched load.",
        },
        {
          type: "text",
          md: "Operating attenuation characterizes the power reduction both due to the two-port and due to mismatch. It is decomposed into intrinsic attenuation and additional components:",
        },
        {
          type: "formula",
          tex: "A_{op} = A_c + \\Delta A_1 + \\Delta A_2 + \\Delta A_3",
          caption: "ΔA1 is the input mismatch (part of the energy is reflected back to the generator), ΔA2 is the output mismatch, ΔA3 covers multiple reflections.",
        },
        {
          type: "text",
          md: "A sign of good matching: $Z_g = Z_{in1}$ and $Z_L = Z_{in2}$, then $A_{op} = A_c$.",
        },
      ],
    },
    {
      id: "s7",
      title: "Characteristic (intrinsic) parameters",
      blocks: [
        {
          type: "text",
          md: "Determined in the **matched mode**: $Z_{in1} = Z_{c1}$ with load $Z_L = Z_{c2}$, $Z_{in2} = Z_{c2}$ with $Z_g = Z_{c1}$.",
        },
        {
          type: "formula",
          tex: "Z_{c1} = \\sqrt{Z_{oc1}Z_{sc1}} = \\sqrt{\\frac{A_{11}A_{12}}{A_{21}A_{22}}}, \\qquad Z_{c2} = \\sqrt{Z_{oc2}Z_{sc2}} = \\sqrt{\\frac{A_{22}A_{12}}{A_{21}A_{11}}}",
          caption: "Characteristic impedances.",
        },
        {
          type: "formula",
          tex: "g_c = A_c + jB_c, \\qquad \\operatorname{ch} g_c = \\sqrt{A_{11}A_{22}}",
          caption: "Characteristic propagation constant: A_c is the characteristic attenuation, B_c is the phase constant.",
        },
        {
          type: "formula",
          tex: "Z_c = \\sqrt{Z_{oc}Z_{sc}}, \\quad \\operatorname{th} g_c = \\sqrt{\\frac{Z_{sc}}{Z_{oc}}}, \\quad \\text{symmetric: } Z_{c1}=Z_{c2}=Z_c",
          caption: "For a symmetric two-port: A11 = ch g_c, A12 = Zc sh g_c, A21 = sh g_c / Zc.",
        },
        {
          type: "keyIdea",
          title: "Operating vs characteristic",
          md: "**Operating** parameters depend on the actual load and source (operating attenuation takes mismatch into account). **Characteristic** parameters describe the two-port itself in the matched mode and do not depend on external circuits. For calculating a communication line, characteristic parameters are more convenient; for a cascade with a real generator, operating parameters.",
        },
        {
          type: "check",
          question: {
            id: "c2l04-check1",
            prompt: "For a passive reciprocal two-port, $Z_{oc} = 400$ Ω and $Z_{sc} = 100$ Ω are known. What is the characteristic impedance?",
            options: [
              { id: "a", text: "250 Ω" },
              { id: "b", text: "200 Ω" },
              { id: "c", text: "500 Ω" },
              { id: "d", text: "40 000 Ω" },
            ],
            correct: "b",
            explanation: "Zc = √(Zoc·Zsc) = √(400·100) = 200 Ω. The characteristic impedance always lies between the open-circuit and short-circuit values (geometric mean).",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "\\dot U_1 = A_{11}\\dot U_2 + A_{12}\\dot I_2, \\quad \\dot I_1 = A_{21}\\dot U_2 + A_{22}\\dot I_2", name: "Transmission equations (A)" },
    { tex: "A_{11}A_{22} - A_{12}A_{21} = 1", name: "Reciprocity (det A = 1)" },
    { tex: "A_{11} = A_{22}", name: "Symmetry" },
    { tex: "Z_{11} = \\frac{A_{11}}{A_{21}}, \\quad Z_{12} = \\frac{1}{A_{21}}, \\quad Z_{22} = \\frac{A_{22}}{A_{21}}", name: "Relation between A and Z" },
    { tex: "[A] = [A_1][A_2] \\text{ (cascade)}", name: "Connection of two-ports" },
    { tex: "Z_{c} = \\sqrt{Z_{oc}Z_{sc}}", name: "Characteristic impedance" },
    { tex: "A_{op} = 10\\lg\\frac{P_{max}}{P_2}", name: "Operating attenuation" },
    { tex: "A_{op} = A_c + \\Delta A_1 + \\Delta A_2 + \\Delta A_3", name: "Attenuation components" },
  ],
  quiz: [
    {
      id: "c2l04-q1",
      prompt: "What is the determinant of the A matrix for a passive reciprocal two-port?",
      options: [
        { id: "a", text: "0" },
        { id: "b", text: "1" },
        { id: "c", text: "−1" },
        { id: "d", text: "depends on the load" },
      ],
      correct: "b",
      explanation: "A11A22 − A12A21 = 1 for any reciprocal two-port. For a symmetric one, additionally A11 = A22.",
    },
    {
      id: "c2l04-q2",
      prompt: "How many independent A-parameters does a symmetric reciprocal two-port have?",
      options: [
        { id: "a", text: "4" },
        { id: "b", text: "3" },
        { id: "c", text: "2" },
        { id: "d", text: "1" },
      ],
      correct: "c",
      explanation: "Reciprocity gives det A = 1 (−1 constraint), symmetry gives A11 = A22 (−1 constraint): 2 independent ones remain.",
    },
    {
      id: "c2l04-q3",
      prompt: "When two two-ports are connected in cascade, their matrices…",
      options: [
        { id: "a", text: "are added" },
        { id: "b", text: "are multiplied: $[A] = [A_1][A_2]$" },
        { id: "c", text: "are subtracted" },
        { id: "d", text: "are undefined" },
      ],
      correct: "b",
      explanation: "Cascade: the output of the first is connected to the input of the second, therefore $\\begin{pmatrix}U_1\\\\I_1\\end{pmatrix} = A_1A_2\\begin{pmatrix}U_2\\\\I_2\\end{pmatrix}$.",
    },
    {
      id: "c2l04-q4",
      prompt: "The characteristic impedance of a symmetric two-port with $Z_{oc} = 900$ Ω and $Z_{sc} = 100$ Ω is…",
      options: [
        { id: "a", text: "300 Ω" },
        { id: "b", text: "500 Ω" },
        { id: "c", text: "800 Ω" },
        { id: "d", text: "90 kΩ" },
      ],
      correct: "a",
      explanation: "Zc = √(Zoc·Zsc) = √(900·100) = 300 Ω.",
    },
    {
      id: "c2l04-q5",
      prompt: "Operating attenuation is measured in…",
      options: [
        { id: "a", text: "volts" },
        { id: "b", text: "decibels (dB)" },
        { id: "c", text: "ohms" },
        { id: "d", text: "hertz" },
      ],
      correct: "b",
      explanation: "A_op = 10lg(Pmax/P2) in dB (or in nepers via ln). The characteristic attenuation A_c is also in dB/Np.",
    },
    {
      id: "c2l04-q6",
      prompt: "The Z-parameters of a two-port are determined in the modes…",
      options: [
        { id: "a", text: "open circuit at the output/input" },
        { id: "b", text: "short circuit at the output/input" },
        { id: "c", text: "matched load" },
        { id: "d", text: "direct current" },
      ],
      correct: "a",
      explanation: "Z-parameters are called open-circuit parameters: Z11 = U1/I1 at I2 = 0, Z12 = U1/I2 at I1 = 0, etc. Y-parameters, by contrast, are determined in the short-circuit mode.",
    },
  ],
  summary: [
    "A two-port is a circuit with two pairs of terminals; it is classified by linearity, activity, reciprocity, symmetry, and structure.",
    "A-form: U1 = A11U2 + A12I2, I1 = A21U2 + A22I2; det A = 1 (reciprocity), A11 = A22 (symmetry).",
    "Z, Y, H, F parameters are equivalent and related to each other; the choice depends on the problem.",
    "Cascade → product of A-matrices; series → sum of Z; parallel → sum of Y.",
    "Operating parameters take the real Z_g and Z_L into account (input impedance depends on the load, operating attenuation includes mismatch).",
    "Characteristic parameters: Zc = √(Zoc·Zsc), g = A + jB; in the matched mode A_op = A_c.",
  ],
};
