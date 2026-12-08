import type { Lecture } from "../../types";

export const lecture05: Lecture = {
  id: "c2-l05",
  course: 2,
  number: 5,
  title: "Nonlinear circuits",
  subtitle: "Nonlinear elements and V-I characteristics, static and differential resistance, graphical-analytical methods, approximation, current spectrum, conduction angle and Berg functions",
  source: "2 курс/лекция 5 2 курс.pdf · 54 слайда",
  minutes: 50,
  goals: [
    "Distinguish between the static and differential resistance of an NE",
    "Know which laws “break down” in nonlinear circuits",
    "Calculate simple nonlinear circuits graphically and analytically",
    "Approximate the V-I characteristic with a polynomial and a piecewise-linear function and find the current spectrum",
    "Use the conduction angle and Berg coefficients",
  ],
  sections: [
    {
      id: "s1",
      title: "Nonlinear elements and V-I characteristic parameters",
      blocks: [
        {
          type: "text",
          md: "**Nonlinear element (NE)** is an element whose parameters depend on the magnitude and/or direction of the current (voltage). Nonlinear resistive elements (diodes, transistors, vacuum tubes, thyristors), nonlinear inductances and capacitances are distinguished.",
        },
        {
          type: "text",
          md: "The main characteristic of a semiconductor device is the **V-I curve**: the dependence of current on voltage $I = F(U)$.",
        },
        {
          type: "formula",
          tex: "R_{static} = \\frac{U_0}{I_0} = \\operatorname{tg}\\beta_1",
          caption: "Static resistance: the resistance to direct current at the operating point.",
        },
        {
          type: "formula",
          tex: "r_{diff} = \\frac{du}{di}\\Big|_{U_0} = \\operatorname{ctg}\\beta_2, \\qquad S_{diff} = \\frac{di}{du} = \\frac{1}{r_{diff}}",
          caption: "Differential (dynamic) resistance: the resistance to alternating current of small amplitude; differential transconductance S.",
        },
        {
          type: "example",
          title: "Operating point",
          md: "At the point $U_0 = 2$ V, $I_0 = 1$ mA. A small increment $\\Delta u = 0{,}3$ V gives $\\Delta i = 1$ mA.",
          solution: "$R_{static} = 2/10^{-3} = 2$ kΩ; $r_{diff} = 0{,}3/10^{-3} = 300$ Ω; $S = 3{,}33$ mA/V. The static and differential resistances differ greatly!",
        },
      ],
    },
    {
      id: "s2",
      title: "Features of nonlinear circuits",
      blocks: [
        {
          type: "text",
          md: "- Ohm's law does not hold: $u = R_{static}(i)\\cdot i$ is nonlinear.\n- The superposition principle does not hold: the response to a sum is not equal to the sum of responses.\n- The reciprocity principle does not hold.\n- A negative differential resistance can be obtained ($S < 0$: a region of falling V-I curve, e.g. a tunnel diode).\n- New spectral components that were not present at the input appear at the output.",
        },
        {
          type: "formula",
          tex: "i = a u^2, \\quad u = u_1 + u_2 \\;\\Rightarrow\\; i = a(u_1+u_2)^2 = au_1^2 + au_2^2 + 2au_1u_2 \\ne au_1^2 + au_2^2",
          caption: "Example of the violation of superposition: a “cross” term 2au₁u₂ appears.",
        },
        {
          type: "example",
          title: "New harmonics",
          md: "$i = a u^2$, at the input $u = U_0 + U_m\\cos\\omega t$.",
          solution:
            "$i = a(U_0 + U_m\\cos\\omega t)^2 = a(U_0^2 + U_m^2/2) + 2aU_0U_m\\cos\\omega t + \\frac{aU_m^2}{2}\\cos 2\\omega t$: instead of a single frequency, we obtained a DC component and the second harmonic.",
        },
      ],
    },
    {
      id: "s3",
      title: "Graphical-analytical methods under DC excitation",
      blocks: [
        {
          type: "text",
          md: "If the V-I curve is given by a graph or a table, the circuit is calculated graphically.",
        },
        {
          type: "text",
          md: "**NE + linear resistor in series.** Circuit equation: $E = u_{NE} + iR$ → the (load) line $i = (E - u)/R$. The operating point is the intersection of this line with the V-I curve of the NE.",
        },
        {
          type: "text",
          md: "**Series connection of two NEs.** At the same current, the voltages are added: $u = u_1(i) + u_2(i)$: the total V-I curve is constructed point by point.",
        },
        {
          type: "text",
          md: "**Parallel connection of NEs.** At the same voltage, the currents are added: $i = i_1(u) + i_2(u)$.",
        },
        {
          type: "text",
          md: "**One NE in a complex linear circuit.** The entire linear part is replaced by an equivalent generator (Thevenin): $E_g$, $R_g$. Then the load line $i = (E_g - u)/R_g$ is superimposed on the V-I curve of the NE and the operating point is found. The remaining currents are determined from Kirchhoff's laws.",
        },
        {
          type: "check",
          question: {
            id: "c2l05-check1",
            prompt: "The linear part of the circuit is replaced by an equivalent generator $E_g = 6$ V, $R_g = 1$ kΩ. What does the load line for the NE look like?",
            options: [
              { id: "a", text: "$i = u/1000$" },
              { id: "b", text: "$i = (6 - u)/1000$" },
              { id: "c", text: "$i = 6u$" },
              { id: "d", text: "$u = 6 + 1000i$" },
            ],
            correct: "b",
            explanation: "Kirchhoff's equation for the loop: $E_g = u_{NE} + iR_g$ ⇒ $i = (E_g - u)/R_g$. The operating point = intersection with the V-I curve.",
          },
        },
      ],
    },
    {
      id: "s4",
      title: "Approximation of the V-I characteristic",
      blocks: [
        {
          type: "text",
          md: "**Approximation** is the representation of a tabulated/graphically given function by an analytical formula, so that the spectrum can be calculated analytically.",
        },
        {
          type: "text",
          md: "Stage 1: choose the class of functions:\n- power polynomial $i = a_0 + a_1u + a_2u^2 + \\dots$ (small amplitudes, good accuracy);\n- piecewise-linear (straight-line segments, large signals);\n- exponential $i = I_s(e^{u/\\varphi_T} - 1)$ (diodes);\n- hyperbolic tangent (smooth limiting).",
        },
        {
          type: "text",
          md: "Stage 2: determine the coefficients: interpolation method (number of nodes = degree + 1), Taylor method (expansion about the operating point), Chebyshev, least-squares approximation.",
        },
        {
          type: "formula",
          tex: "i(u) = a_0 + a_1(u-U_0) + a_2(u-U_0)^2 + \\dots \\quad \\text{(polynomial about the operating point)}",
          caption: "Taylor method: the coefficients are the derivatives of the V-I curve at the operating point divided by factorials.",
        },
      ],
    },
    {
      id: "s5",
      title: "Current spectrum under polynomial approximation",
      blocks: [
        {
          type: "text",
          md: "Let $i = a_0 + a_1u + a_2u^2$ and $u = U_0 + U_m\\cos\\omega t$. Using $\\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)$:",
        },
        {
          type: "formula",
          tex: "i(t) = \\left(a_0 + a_1U_0 + a_2U_0^2 + \\frac{a_2U_m^2}{2}\\right) + (a_1U_m + 2a_2U_0U_m)\\cos\\omega t + \\frac{a_2U_m^2}{2}\\cos 2\\omega t",
          caption: "DC component, first and second harmonics.",
        },
        {
          type: "keyIdea",
          title: "Main conclusion",
          md: "The number of harmonics in the current spectrum equals the degree of the approximating polynomial. By choosing the degree, we set the width of the output signal spectrum. The more nonlinear the element, the richer the spectrum.",
        },
        {
          type: "sim",
          id: "nonlinear",
        },
      ],
    },
    {
      id: "s6",
      title: "Piecewise-linear approximation: conduction angle and Berg functions",
      blocks: [
        {
          type: "text",
          md: "For large signals, the V-I curve is replaced by straight-line segments:",
        },
        {
          type: "formula",
          tex: "i = \\begin{cases} 0, & u < U_{cut} \\\\ S(u - U_{cut}), & u \\ge U_{cut} \\end{cases}",
          caption: "S is the transconductance, U_cut is the cutoff voltage.",
        },
        {
          type: "formula",
          tex: "\\cos\\theta = \\frac{U_0 - U_{cut}}{U_m}",
          caption: "Conduction angle θ: the part of the half-period during which the current exists (0…180°).",
        },
        {
          type: "formula",
          tex: "I_{max} = S U_m(1 - \\cos\\theta), \\qquad i(t) = I_{max}\\frac{\\cos\\omega t - \\cos\\theta}{1 - \\cos\\theta}",
        },
        {
          type: "formula",
          tex: "I_k = I_{max}\\,\\gamma_k(\\theta)",
          caption: "Berg coefficients γk(θ) = Ik/Imax; I0 = Imax·γ0, I1 = Imax·γ1, …",
        },
        {
          type: "formula",
          tex: "\\gamma_0 = \\frac{\\sin\\theta - \\theta\\cos\\theta}{\\pi}, \\qquad \\gamma_1 = \\frac{\\theta - \\sin\\theta\\cos\\theta}{\\pi}",
        },
        {
          type: "formula",
          tex: "\\gamma_k = \\frac{2}{\\pi}\\cdot\\frac{\\sin(k\\theta)\\cos\\theta - k\\cos(k\\theta)\\sin\\theta}{k(k^2-1)} \\quad (k \\ge 2)",
          caption: "Formula for higher harmonics. The values were verified by numerical integration in the application.",
        },
        {
          type: "text",
          md: "The optimum conduction angle maximizes the desired harmonic: for the first harmonic it is θ ≈ 120°, for the second ≈ 60°, for the third ≈ 40°. At θ = 180° the current repeats the shape of the input signal.",
        },
        {
          type: "warning",
          title: "The smaller θ, the slower the harmonic falloff",
          md: "Under piecewise-linear approximation, the number of harmonics is infinitely large (the pulse has kinks!). The smaller the conduction angle, the slower the harmonic amplitudes decay.",
        },
        {
          type: "check",
          question: {
            id: "c2l05-check2",
            prompt: "Conduction angle θ = 90°. What is the Berg coefficient γ₁?",
            options: [
              { id: "a", text: "0.318" },
              { id: "b", text: "0.5" },
              { id: "c", text: "1" },
              { id: "d", text: "0" },
            ],
            correct: "b",
            explanation: "γ₁(90°) = (θ − sinθcosθ)/π = (π/2 − 0)/π = 0.5. And γ₀(90°) = 1/π ≈ 0.318.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "R_{static} = \\frac{U_0}{I_0}, \\quad r_{diff} = \\frac{du}{di}, \\quad S = \\frac{1}{r_{diff}}", name: "NE parameters" },
    { tex: "i = (E - u)/R \\text{ (load line)}", name: "Graphical-analytical method" },
    { tex: "i = a_0 + a_1u + a_2u^2 + \\dots", name: "Polynomial approximation" },
    { tex: "\\cos\\theta = \\frac{U_0 - U_{cut}}{U_m}", name: "Conduction angle" },
    { tex: "I_k = I_{max}\\gamma_k(\\theta)", name: "Berg functions" },
    { tex: "\\gamma_0 = \\frac{\\sin\\theta - \\theta\\cos\\theta}{\\pi}, \\quad \\gamma_1 = \\frac{\\theta - \\sin\\theta\\cos\\theta}{\\pi}", name: "γ₀ and γ₁" },
  ],
  quiz: [
    {
      id: "c2l05-q1",
      prompt: "How does the differential resistance of an NE differ from the static one?",
      options: [
        { id: "a", text: "it does not" },
        { id: "b", text: "R_static = U/I (direct current), r_diff = du/di (small-amplitude alternating current)" },
        { id: "c", text: "R_static is always smaller" },
        { id: "d", text: "r_diff is measured in siemens" },
      ],
      correct: "b",
      explanation: "At the same point they can differ severalfold. Transconductance S = di/du = 1/r_diff.",
    },
    {
      id: "c2l05-q2",
      prompt: "Which principle does NOT hold for a nonlinear circuit?",
      options: [
        { id: "a", text: "law of conservation of energy" },
        { id: "b", text: "superposition principle" },
        { id: "c", text: "Kirchhoff's current law" },
        { id: "d", text: "Kirchhoff's voltage law" },
      ],
      correct: "b",
      explanation: "Kirchhoff's laws and energy conservation always hold, while superposition and reciprocity hold only for linear circuits.",
    },
    {
      id: "c2l05-q3",
      prompt: "V-I curve $i = au^2$, input $u = U_m\\cos\\omega t$. Which components will be in the current spectrum?",
      options: [
        { id: "a", text: "only ω" },
        { id: "b", text: "DC and 2ω" },
        { id: "c", text: "ω and 3ω" },
        { id: "d", text: "only 2ω" },
      ],
      correct: "b",
      explanation: "$au^2 = aU_m^2\\cos^2 = \\frac{aU_m^2}{2}(1+\\cos 2\\omega t)$: DC component + second harmonic. The first harmonic appears only with a nonzero bias U0 or odd terms of the polynomial.",
    },
    {
      id: "c2l05-q4",
      prompt: "A conduction angle θ = 180° means…",
      options: [
        { id: "a", text: "the current is zero" },
        { id: "b", text: "the current exists for the whole half-period, there is no cutoff" },
        { id: "c", text: "only the DC component" },
        { id: "d", text: "a pulse of zero duration" },
      ],
      correct: "b",
      explanation: "θ = 180° corresponds to cos θ = −1, i.e. U0 − Ucut = −Um: the bias is so large that the NE conducts all the time. As θ → 0, the current becomes an increasingly narrow pulse.",
    },
    {
      id: "c2l05-q5",
      prompt: "To obtain a maximum of the first harmonic, the optimum conduction angle is close to…",
      options: [
        { id: "a", text: "30°" },
        { id: "b", text: "60°" },
        { id: "c", text: "120°" },
        { id: "d", text: "180°" },
      ],
      correct: "c",
      explanation: "The classical result for the 1st harmonic: θ_opt ≈ 120°. For the 2nd harmonic ≈ 60°, for the 3rd ≈ 40° (verified numerically in the application).",
    },
    {
      id: "c2l05-q6",
      prompt: "How is the number of harmonics in the current spectrum related to the degree n of the approximating polynomial?",
      options: [
        { id: "a", text: "equal to n" },
        { id: "b", text: "equal to 2n" },
        { id: "c", text: "equal to n²" },
        { id: "d", text: "not related" },
      ],
      correct: "a",
      explanation: "A polynomial of degree n in cos ωt (by de Moivre's formula) contains harmonics up to the n-th: the number of harmonics is determined by the degree of the polynomial.",
    },
  ],
  summary: [
    "An NE is defined by its V-I curve; R_static = U0/I0, r_diff = du/di, S = 1/r_diff.",
    "In nonlinear circuits, Ohm's law, superposition and reciprocity do not hold; new harmonics appear; negative resistance is possible.",
    "Graphical analysis: load line + V-I curve; series NEs add voltages, parallel ones add currents.",
    "Approximation: polynomial (accuracy for small signals), piecewise-linear (large signals), exponential, tanh.",
    "Degree of the polynomial = number of harmonics in the spectrum.",
    "Piecewise-linear: cos θ = (U0−Ucut)/Um, Ik = Imax·γk(θ); θ_opt ≈ 120° for the first harmonic.",
  ],
};
