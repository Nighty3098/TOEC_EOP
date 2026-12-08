import type { Lecture } from "../../types";

export const lecture12: Lecture = {
  id: "c1-l12",
  course: 1,
  number: 12,
  title:
    "Calculation of transient processes by the operational method. Expansion theorem",
  subtitle:
    "Calculation algorithm, transition from image to original, a complete example with complex conjugate poles",
  source: "Лекция 12.pdf · 20 слайдов",
  minutes: 35,
  goals: [
    "Perform the calculation of a transient process by the operational method step by step",
    "Apply the expansion theorem and its special cases",
    "Work through a complete example: from the circuit to the instantaneous value of the current",
  ],
  sections: [
    {
      id: "s1",
      title: "Calculation algorithm",
      blocks: [
        {
          type: "text",
          md: "- Label the currents in the branches.\n- Determine the independent initial conditions $i_L(0_-)$, $u_C(0_-)$.\n- Set up the operational equivalent circuit.\n- By any method (Kirchhoff, mesh current method, nodal voltage method) write the image of the required quantity $F(p)$.\n- Perform the inverse Laplace transform (table or expansion theorem).\n- Check the result at $t=0_+$ and $t\\to\\infty$.",
        },
        {
          type: "formula",
          tex: "F(p) = \\frac{F_1(p)}{F_2(p)}, \\qquad f(t) = \\frac{1}{2\\pi j}\\int_{c-j\\infty}^{c+j\\infty} F(p)e^{pt}\\,dp",
        },
      ],
    },
    {
      id: "s2",
      title: "Expansion theorem",
      blocks: [
        {
          type: "text",
          md: "Let $F(p) = F_1(p)/F_2(p)$ be a rational fraction, with the degree of the numerator less than the degree of the denominator, and let $F_2(p)$ have roots (poles) $p_k$.",
        },
        {
          type: "formula",
          tex: "f(t) = \\sum_k \\frac{F_1(p_k)}{F_2'(p_k)}\\,e^{p_k t}",
          caption: "Expansion theorem for simple roots of F₂(p).",
        },
        {
          type: "text",
          md: "**Case 1: $p = 0$ is a root** ($F_2(p) = p F_3(p)$):",
        },
        {
          type: "formula",
          tex: "f(t) = \\frac{F_1(0)}{F_3(0)} + \\sum_{k} \\frac{F_1(p_k)}{p_k F_3'(p_k)}\\,e^{p_k t}",
          caption:
            "The first term is the forced (steady-state) component.",
        },
        {
          type: "text",
          md: "**Case 2: the poles are complex conjugate** $p_{1,2} = -\\alpha \\pm j\\omega_d$:",
        },
        {
          type: "formula",
          tex: "f(t) = 2\\operatorname{Re}\\left[\\frac{F_1(p_1)}{F_2'(p_1)}\\,e^{p_1 t}\\right] = 2A e^{-\\alpha t}\\cos(\\omega_d t + \\psi)",
          caption:
            "If F₁(p₁)/F₂′(p₁) = A·e^{jψ}, we get a decaying harmonic.",
        },
        {
          type: "text",
          md: "**Case 3: the poles are real and equal** $p_1 = p_2 = p$:",
        },
        {
          type: "formula",
          tex: "f(t) = \\left[\\frac{F_1(p)}{F_2''(p)}\\cdot 2t + \\dots\\right]e^{pt}",
          caption:
            "A multiple pole gives a term of the form t·e^{pt} (critical mode).",
        },
      ],
    },
    {
      id: "s3",
      title: "Complete example",
      blocks: [
        {
          type: "text",
          md: "Given: $E = 20$ V, $L = 100$ mH, $C = 200$ µF, $R_1 = R_2 = 25$ Ω. Before switching, the branches $R_1$–$R_2$ are connected to the source in series, and the capacitor is charged to $u_C = 10$ V. Find $i_3(t)$ after switching.",
        },
        {
          type: "text",
          md: "**Step 1. Independent initial conditions.** The current through the coil before switching:",
        },
        {
          type: "formula",
          tex: "i_L(0_-) = \\frac{E}{R_1+R_2} = \\frac{20}{50} = 0{,}4\\ \\text{A}, \\qquad u_C(0_-) = i_L\\,R_2 = 0{,}4\\cdot25 = 10\\ \\text{V}",
        },
        {
          type: "text",
          md: "**Step 2. Operational circuit.** Source $E/p$, inductance $pL$ with source $L i_L(0)$, capacitor $1/(pC)$ with source $u_C(0)/p$.",
        },
        {
          type: "formula",
          tex: "F_1(p) = E + pL\\,i_L(0) - u_C(0) = 20 + 0{,}04p - 10 = 10 + 0{,}04p",
          caption: "Numerator of the current image.",
        },
        {
          type: "formula",
          tex: "F_2(p) = p\\left(R_1 + R_2 + pL + \\frac{1}{pC}\\right) = 0{,}1p^2 + 25p + 5000",
          caption:
            "Denominator (the characteristic polynomial multiplied by p).",
        },
        {
          type: "text",
          md: "**Step 3. Roots** $0{,}1p^2 + 25p + 5000 = 0$, that is $p^2 + 250p + 50000 = 0$:",
        },
        {
          type: "formula",
          tex: "p_{1,2} = -125 \\pm j\\frac{\\sqrt{137500}}{2} = -125 \\pm j185{,}4",
        },
        {
          type: "text",
          md: "**Step 4. Expansion theorem.** $F_2'(p) = 25 + 0{,}2p$:",
        },
        {
          type: "formula",
          tex: "F_1(p_1) = 5 + j7{,}42 = 8{,}94e^{j56°}, \\qquad F_2'(p_1) = j37{,}08 = 37{,}08e^{j90°}",
        },
        {
          type: "formula",
          tex: "\\frac{F_1(p_1)}{F_2'(p_1)} = 0{,}241e^{-j34°}",
        },
        {
          type: "formula",
          tex: "i_3(t) = 2\\cdot0{,}241\\,e^{-125t}\\cos(185{,}4t - 34°) = 0{,}482\\,e^{-125t}\\sin(185{,}4t + 56°)\\ \\text{A}",
        },
        {
          type: "text",
          md: "**Check at $t = 0$:** $0{,}482\\sin(56°) \\approx 0{,}40$ A ✓ matches $i_L(0_-)$. As $t\\to\\infty$ the current tends to zero (after switching the source is disconnected from the loop).",
        },
        {
          type: "check",
          question: {
            id: "c1l12-check1",
            prompt:
              "In the example, at $t = 0_+$ the current $i_3$ equals 0.4 A. Which term in the solution ensures this?",
            options: [
              { id: "a", text: "the exponential $e^{-125t}$" },
              {
                id: "b",
                text: "the sine with phase 56°: $0{,}482\\sin 56° \\approx 0{,}4$",
              },
              { id: "c", text: "the factor 2 in front of Re" },
              { id: "d", text: "the imaginary part of the root $\\omega_d$" },
            ],
            correct: "b",
            explanation:
              "At t = 0 the exponential equals 1, and $0{,}482\\sin 56° \\approx 0{,}4$ A remains, as it should be according to the first switching law.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "F(p) = \\frac{F_1(p)}{F_2(p)}", name: "Image of the response" },
    {
      tex: "f(t) = \\sum_k \\frac{F_1(p_k)}{F_2'(p_k)}e^{p_k t}",
      name: "Expansion theorem (simple roots)",
    },
    {
      tex: "f(t) = 2\\operatorname{Re}\\left[\\frac{F_1(p_1)}{F_2'(p_1)}e^{p_1 t}\\right]",
      name: "Complex conjugate poles",
    },
    {
      tex: "\\frac{F_1(0)}{F_3(0)} + \\sum \\frac{F_1(p_k)}{p_kF_3'(p_k)}e^{p_k t}",
      name: "Case of the root p = 0",
    },
  ],
  quiz: [
    {
      id: "c1l12-q1",
      prompt:
        "What must be determined before setting up the operational equivalent circuit?",
      options: [
        { id: "a", text: "the forced component" },
        {
          id: "b",
          text: "the independent initial conditions $i_L(0_-)$, $u_C(0_-)$",
        },
        { id: "c", text: "the roots of the characteristic equation" },
        { id: "d", text: "the expansion theorem" },
      ],
      correct: "b",
      explanation:
        "The independent initial conditions set the internal sources in the operational circuit ($L·i(0)$ and $u_C(0)/p$). Without them the circuit would be incorrect.",
    },
    {
      id: "c1l12-q2",
      prompt:
        "Expansion theorem: if $F(p) = F_1(p)/F_2(p)$ and the roots of $F_2$ are simple, then the original equals…",
      options: [
        { id: "a", text: "$\\sum \\frac{F_1(p_k)}{F_2'(p_k)}e^{p_k t}$" },
        {
          id: "b",
          text: "$\\sum F_1(p_k)F_2'(p_k)e^{p_k t}$",
        },
        { id: "c", text: "$\\frac{F_1(0)}{F_2(0)}$" },
        { id: "d", text: "$\\int F_1(p)e^{pt}dp$" },
      ],
      correct: "a",
      explanation:
        "Each simple pole p_k gives a residue term $F_1(p_k)/F_2'(p_k)·e^{p_k t}$.",
    },
    {
      id: "c1l12-q3",
      prompt:
        "Which terms appear in the original if the pole is multiple ($p_1 = p_2$)?",
      options: [
        { id: "a", text: "only $e^{pt}$" },
        { id: "b", text: "$e^{pt}$ and $t\\,e^{pt}$" },
        { id: "c", text: "only a sinusoid" },
        { id: "d", text: "nothing" },
      ],
      correct: "b",
      explanation:
        "A double pole corresponds to the critical mode: $f(t) = (A + Bt)e^{pt}$ — that is exactly why for R = R_cr the solution has the form $(A_1+A_2t)e^{-αt}$.",
    },
    {
      id: "c1l12-q4",
      prompt:
        "In the operational circuit, an inductance with a nonzero initial current is represented as…",
      options: [
        { id: "a", text: "only $pL$" },
        {
          id: "b",
          text: "$pL$ in series with the source $L\\,i(0)$",
        },
        {
          id: "c",
          text: "$pL$ in parallel with the source $i(0)/p$",
        },
        { id: "d", text: "only the source $L\\,i(0)$" },
      ],
      correct: "b",
      explanation:
        "$U_L(p) = pLI(p) - L i(0)$: this is a series connection of $pL$ and the EMF source $L i(0)$ (taking the direction into account).",
    },
    {
      id: "c1l12-q5",
      prompt:
        "The poles turned out to be complex conjugate. What does the original look like?",
      options: [
        { id: "a", text: "a monotonic exponential" },
        {
          id: "b",
          text: "a decaying sinusoid $Ae^{-αt}\\cos(\\omega_d t+ψ)$",
        },
        { id: "c", text: "a linear function" },
        { id: "d", text: "an undamped sinusoid" },
      ],
      correct: "b",
      explanation:
        "A pair of complex conjugate poles $−α±jω_d$ gives a decaying harmonic (oscillatory mode).",
    },
  ],
  summary: [
    "Algorithm: independent initial conditions → operational circuit → image → inverse transform → check.",
    "Expansion theorem: $f(t) = Σ [F_1(p_k)/F_2'(p_k)] e^{p_k t}$ for simple poles.",
    "A multiple pole gives the term $t·e^{pt}$ (critical mode), complex conjugate poles give a decaying sinusoid.",
    "Complete example: $i_3(t) = 0{,}482 e^{-125t}\\sin(185{,}4t+56°)$ A.",
  ],
};
