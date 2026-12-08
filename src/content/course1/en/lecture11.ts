import type { Lecture } from "../../types";

export const lecture11: Lecture = {
  id: "c1-l11",
  course: 1,
  number: 11,
  title: "Operational method of analysis",
  subtitle:
    "Laplace transform, properties, table of images, Ohm's and Kirchhoff's laws in operator form",
  source: "лекция 11.pdf · 23 слайда",
  minutes: 35,
  goals: [
    "Understand the direct and inverse Laplace transform",
    "Use the basic properties of the transform",
    "Write Ohm's and Kirchhoff's laws in operator form",
    "Build an operational equivalent circuit with nonzero initial conditions",
  ],
  sections: [
    {
      id: "s1",
      title: "Laplace transform",
      blocks: [
        {
          type: "text",
          md: "The operational method reduces a system of differential equations to a system of **algebraic** equations. It is based on the Laplace transform.",
        },
        {
          type: "formula",
          tex: "F(p) = \\int_0^{\\infty} f(t) e^{-pt}\\,dt \\qquad \\text{(direct)}",
          caption:
            "f(t) is the original (real variable t), F(p) is the image (complex variable p = c + jω).",
        },
        {
          type: "formula",
          tex: "f(t) = \\frac{1}{2\\pi j}\\int_{c-j\\infty}^{c+j\\infty} F(p) e^{pt}\\,dp \\qquad \\text{(inverse)}",
          caption:
            "In practice, the inverse transform is done from tables or by the expansion theorem.",
        },
        {
          type: "text",
          md: "Notation for the correspondence: $f(t) \\risingdotseq F(p)$ or $f(t) \\to F(p)$. The original must be continuous for $t > 0$ and grow no faster than an exponential (then the image exists).",
        },
      ],
    },
    {
      id: "s2",
      title: "Properties of the Laplace transform",
      blocks: [
        {
          type: "formula",
          tex: "\\sum A_k f_k(t) \\;\\to\\; \\sum A_k F_k(p)",
          caption: "1. Linearity.",
        },
        {
          type: "formula",
          tex: "f(t-\\tau) \\;\\to\\; e^{-p\\tau}F(p)",
          caption: "2. Delay (shifting theorem of the original).",
        },
        {
          type: "formula",
          tex: "f'(t) \\;\\to\\; pF(p) - f(0), \\qquad f''(t) \\;\\to\\; p^2F(p) - pf(0) - f'(0)",
          caption:
            "3. Differentiation of the original. With zero initial conditions it is simply pF(p).",
        },
        {
          type: "formula",
          tex: "\\int_0^t f(\\tau)\\,d\\tau \\;\\to\\; \\frac{F(p)}{p}",
          caption:
            "4. Integration of the original (with zero initial conditions).",
        },
        {
          type: "formula",
          tex: "f(at) \\;\\to\\; \\frac{1}{a}F\\left(\\frac{p}{a}\\right), \\qquad e^{at}f(t) \\;\\to\\; F(p-a)",
          caption: "5. Similarity theorem and 6. shifting of the image.",
        },
        {
          type: "formula",
          tex: "F_1(p)F_2(p) \\;\\to\\; \\int_0^t f_1(\\tau)f_2(t-\\tau)\\,d\\tau",
          caption: "7. Convolution.",
        },
        {
          type: "formula",
          tex: "f(0) = \\lim_{p\\to\\infty} pF(p), \\qquad f(\\infty) = \\lim_{p\\to 0} pF(p)",
          caption: "8. Limiting relations (if the limits exist).",
        },
      ],
    },
    {
      id: "s3",
      title: "Table of basic images",
      blocks: [
        {
          type: "table",
          head: ["Original f(t)", "Image F(p)"],
          rows: [
            ["$1(t)$", "$\\frac{1}{p}$"],
            ["$\\delta(t)$", "$1$"],
            ["$e^{-at}$", "$\\frac{1}{p+a}$"],
            ["$\\sin\\omega t$", "$\\frac{\\omega}{p^2+\\omega^2}$"],
            ["$\\cos\\omega t$", "$\\frac{p}{p^2+\\omega^2}$"],
            ["$t$", "$\\frac{1}{p^2}$"],
            ["$te^{-at}$", "$\\frac{1}{(p+a)^2}$"],
          ],
        },
        {
          type: "text",
          md: "The δ-function (Dirac function) is a mathematical abstraction: an infinite pulse of unit area at $t = 0$. Its image equals 1.",
        },
      ],
    },
    {
      id: "s4",
      title: "Ohm's and Kirchhoff's laws in operator form",
      blocks: [
        {
          type: "text",
          md: "Resistance, capacitance and inductance in the operational circuit:",
        },
        {
          type: "formula",
          tex: "U_R(p) = R I(p)",
        },
        {
          type: "formula",
          tex: "U_L(p) = pL I(p) - L i(0), \\qquad Z_L(p) = pL",
          caption:
            "Inductance: an “internal” EMF source L·i(0) acts in series with pL.",
        },
        {
          type: "formula",
          tex: "U_C(p) = \\frac{I(p)}{pC} + \\frac{u_C(0)}{p}, \\qquad Z_C(p) = \\frac{1}{pC}",
          caption: "Capacitance: a source uC(0)/p acts in parallel with 1/(pC).",
        },
        {
          type: "formula",
          tex: "E(p) = \\frac{E}{p}, \\qquad J(p) = \\frac{J}{p}",
          caption: "Images of constant sources.",
        },
        {
          type: "formula",
          tex: "\\sum_k I_k(p) = 0, \\qquad \\sum_k U_k(p) = \\sum_k E_k(p)",
          caption: "Kirchhoff's laws in operator form.",
        },
        {
          type: "keyIdea",
          title: "How to build the operational circuit",
          md: "Draw the circuit after switching. Replace the elements with their operational impedances, and account for nonzero initial conditions with “internal” sources: $L i(0)$ in series with $pL$, $u_C(0)/p$ in series with $1/(pC)$ (polarity according to the direction matching the current). EMF/current sources are replaced by their images $E/p$, $J/p$.",
        },
        {
          type: "check",
          question: {
            id: "c1l11-check1",
            prompt: "What is the operational impedance of an inductance?",
            options: [
              { id: "a", text: "$L$" },
              { id: "b", text: "$pL$" },
              { id: "c", text: "$\\frac{1}{pL}$" },
              { id: "d", text: "$pL + L i(0)$" },
            ],
            correct: "b",
            explanation:
              "Z_L(p) = pL (and the initial conditions are added by the source L·i(0), which is not a resistance). Similarly Z_C(p) = 1/(pC), Z_R = R.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    {
      tex: "F(p) = \\int_0^\\infty f(t)e^{-pt}\\,dt",
      name: "Direct Laplace transform",
    },
    {
      tex: "f'(t) \\to pF(p) - f(0)",
      name: "Differentiation of the original",
    },
    {
      tex: "1(t) \\to \\frac{1}{p}, \\quad \\delta(t) \\to 1, \\quad e^{-at} \\to \\frac{1}{p+a}",
      name: "Images",
    },
    {
      tex: "Z_R = R, \\quad Z_L = pL, \\quad Z_C = \\frac{1}{pC}",
      name: "Operational impedances",
    },
    {
      tex: "U_L = pLI - Li(0), \\quad U_C = \\frac{I}{pC} + \\frac{u_C(0)}{p}",
      name: "Nonzero initial conditions",
    },
    {
      tex: "f(0) = \\lim_{p\\to\\infty} pF(p), \\quad f(\\infty) = \\lim_{p\\to 0} pF(p)",
      name: "Limiting relations",
    },
  ],
  quiz: [
    {
      id: "c1l11-q1",
      prompt: "The image of the unit step function $1(t)$:",
      options: [
        { id: "a", text: "$1$" },
        { id: "b", text: "$\\frac{1}{p}$" },
        { id: "c", text: "$\\frac{1}{p^2}$" },
        { id: "d", text: "$p$" },
      ],
      correct: "b",
      explanation:
        "∫₀^∞ e^{−pt}dt = 1/p. The image of δ(t) is 1, and t → 1/p².",
    },
    {
      id: "c1l11-q2",
      prompt:
        "What is the image of the derivative $f'(t)$ if $f(0) \\ne 0$?",
      options: [
        { id: "a", text: "$pF(p)$" },
        { id: "b", text: "$pF(p) - f(0)$" },
        { id: "c", text: "$pF(p) + f(0)$" },
        { id: "d", text: "$\\frac{F(p)}{p}$" },
      ],
      correct: "b",
      explanation:
        "Differentiation of the original gives $pF(p) - f(0)$. It is the nonzero initial conditions that give the extra term, which is then represented by an “internal” source in the equivalent circuit.",
    },
    {
      id: "c1l11-q3",
      prompt: "The operational impedance of a capacitance:",
      options: [
        { id: "a", text: "$pC$" },
        { id: "b", text: "$\\frac{1}{pC}$" },
        { id: "c", text: "$C$" },
        { id: "d", text: "$p/C$" },
      ],
      correct: "b",
      explanation:
        "Z_C(p) = 1/(pC). For p = jω we get 1/(jωC) = −j/(ωC), the familiar complex impedance.",
    },
    {
      id: "c1l11-q4",
      prompt: "The main advantage of the operational method:",
      options: [
        { id: "a", text: "it does not require initial conditions" },
        {
          id: "b",
          text: "differential equations turn into algebraic ones",
        },
        { id: "c", text: "it works only for first-order circuits" },
        { id: "d", text: "it does not use complex numbers" },
      ],
      correct: "b",
      explanation:
        "The Laplace transform turns differentiation into multiplication by p, and the calculation of the transient process reduces to ordinary algebraic methods (with initial-condition sources).",
    },
    {
      id: "c1l11-q5",
      prompt:
        "By the limiting relation $f(0) = \\lim_{p\\to\\infty} pF(p)$. What does this equal for $F(p) = \\frac{1}{p+2}$?",
      options: [
        { id: "a", text: "0" },
        { id: "b", text: "1" },
        { id: "c", text: "2" },
        { id: "d", text: "infinity" },
      ],
      correct: "b",
      explanation:
        "$pF(p) = p/(p+2) \\to 1$ as p → ∞. Check: the original is $e^{-2t}$, equal to 1 at t = 0 ✓.",
    },
    {
      id: "c1l11-q6",
      prompt:
        "With zero initial conditions, Ohm's and Kirchhoff's laws in operator form:",
      options: [
        {
          id: "a",
          text: "coincide in form with the symbolic method, but p replaces jω",
        },
        { id: "b", text: "do not work" },
        { id: "c", text: "require integration" },
        { id: "d", text: "are valid only for R" },
      ],
      correct: "a",
      explanation:
        "With zero initial conditions, the operational equations look like ordinary algebraic ones with impedances Z(p): U(p) = Z(p)I(p). This is the same idea as the symbolic method, only p = c + jω instead of jω.",
    },
  ],
  summary: [
    "The Laplace transform maps f(t) to F(p) = ∫ f(t)e^(−pt)dt.",
    "Properties: linearity, delay e^(−pτ), differentiation pF−f(0), integration F/p, convolution, limiting relations.",
    "Images: 1(t)→1/p, δ(t)→1, e^(−at)→1/(p+a).",
    "Operational impedances: R, pL, 1/(pC); initial conditions are accounted for by internal sources.",
    "Ohm's and Kirchhoff's laws in operator form have the same appearance as for complex amplitudes.",
  ],
};
