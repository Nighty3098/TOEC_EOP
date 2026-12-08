import type { Lecture } from "../../types";

export const lecture06: Lecture = {
  id: "c2-l06",
  course: 2,
  number: 6,
  title: "Active circuits and feedback",
  subtitle: "Dependent sources, operational amplifier, op-amp circuits, feedback, stability and the Nyquist and Routh–Hurwitz criteria",
  source: "2 курс/лекция 6 2 курс.pdf · 65 слайдов",
  minutes: 50,
  goals: [
    "Know the four types of dependent sources",
    "Understand the ideal and real op-amp and the virtual ground principle",
    "Calculate the gains of basic op-amp circuits",
    "Distinguish positive and negative feedback, understand the transfer function formula with feedback",
    "Check stability using poles, the Nyquist hodograph and Hurwitz determinants",
  ],
  sections: [
    {
      id: "s1",
      title: "Dependent (controlled) sources",
      blocks: [
        {
          type: "text",
          md: "A dependent source is a two-port network in which the input current/voltage controls the output current/voltage. Four types:",
        },
        {
          type: "table",
          head: ["Type", "Designation", "Relation", "Parameter"],
          rows: [
            ["Voltage-controlled voltage source", "VCVS", "$U_2 = K_U U_1$", "$K_U$ (dimensionless)"],
            ["Current-controlled voltage source", "CCVS", "$U_2 = K_I I_1$", "$K_I$ [Ω]"],
            ["Voltage-controlled current source", "VCCS", "$I_2 = S U_1$", "$S$ [S]"],
            ["Current-controlled current source", "CCCS", "$I_2 = K_I I_1$", "$K_I$ (dimensionless)"],
          ],
        },
        {
          type: "text",
          md: "Example: the field-effect transistor model is a VCCS ($I_d = S U_{gs}$). An operational amplifier is ideally a VCVS with a huge coefficient.",
        },
      ],
    },
    {
      id: "s2",
      title: "Operational amplifier",
      blocks: [
        {
          type: "text",
          md: "An op-amp is an amplifier with a differential input (inverting “−” and non-inverting “+”) and one output: $u_{out} = K_{opamp}(u_+ - u_-)$.",
        },
        {
          type: "table",
          head: ["Parameter", "Ideal op-amp", "Real op-amp"],
          rows: [
            ["Gain $K_{opamp}$", "$\\infty$", "$10^5 \\dots 10^{10}$"],
            ["Input resistance", "$\\infty$", "$10^6 \\dots 10^{12}$ Ω"],
            ["Output resistance", "$0$", "$10 \\dots 50$ Ω"],
          ],
        },
        {
          type: "keyIdea",
          title: "Virtual ground",
          md: "With negative feedback and $K_{opamp} \\to \\infty$: $u_+ - u_- = u_{out}/K_{opamp} \\to 0$, that is $u_+ \\approx u_-$. If “+” is grounded, the potential of “−” is also almost zero, although the terminal is not connected to ground directly: this is a **virtual ground**. The op-amp input current is ≈ 0 at the same time.",
        },
        {
          type: "text",
          md: "It is the virtual ground that allows us to assume $I_{R1} = U_{in}/R_1$: all the current flows through $R_2$ into the feedback network.",
        },
      ],
    },
    {
      id: "s3",
      title: "Op-amp circuits",
      blocks: [
        {
          type: "formula",
          tex: "K = -\\frac{R_2}{R_1}, \\qquad R_{in} = R_1",
          caption: "Inverting amplifier (input through R₁ to “−”, R₂ in the feedback path).",
        },
        {
          type: "formula",
          tex: "K = 1 + \\frac{R_2}{R_1}, \\qquad R_{in} \\to \\infty",
          caption: "Non-inverting amplifier (input to “+”, R₁–R₂ divider in the feedback path).",
        },
        {
          type: "formula",
          tex: "K = 1 \\quad (R_2 = 0, R_1 = \\infty)",
          caption: "Voltage follower: the output repeats the input, R_in → ∞, R_out → 0.",
        },
        {
          type: "formula",
          tex: "U_{out} = -R_2\\left(\\frac{U_1}{R_1} + \\frac{U_2}{R_2} + \\frac{U_3}{R_3}\\right)",
          caption: "Inverting summing amplifier.",
        },
        {
          type: "formula",
          tex: "H_{diff}(p) = -pRC, \\qquad U_{out} = -RC\\frac{dU_{in}}{dt}",
          caption: "Op-amp differentiator (C at the input, R in the feedback path).",
        },
        {
          type: "formula",
          tex: "H_{int}(p) = -\\frac{1}{pRC}, \\qquad U_{out} = -\\frac{1}{RC}\\int U_{in}\\,dt",
          caption: "Op-amp integrator (R at the input, C in the feedback path).",
        },
        {
          type: "sim",
          id: "opamp",
        },
        {
          type: "check",
          question: {
            id: "c2l06-check1",
            prompt: "Inverting amplifier: $R_1 = 10$ kΩ, $R_2 = 50$ kΩ, $U_{in} = 0{,}2$ V. What is the output?",
            options: [
              { id: "a", text: "−1 V" },
              { id: "b", text: "+1 V" },
              { id: "c", text: "−0.4 V" },
              { id: "d", text: "+10 V" },
            ],
            correct: "a",
            explanation: "K = −R2/R1 = −5; U_out = −5·0.2 = −1 V. The inverting amplifier always changes the sign.",
          },
        },
      ],
    },
    {
      id: "s4",
      title: "Feedback",
      blocks: [
        {
          type: "text",
          md: "A circuit with feedback has two signal paths: forward (input → output) and reverse (output → input) through the feedback network.",
        },
        {
          type: "text",
          md: "Classification of feedback: positive and negative; external and internal; by the type of elements: active/passive, linear/nonlinear, frequency-dependent/independent.",
        },
        {
          type: "text",
          md: "**Positive feedback** means the phase of the feedback signal coincides with the phase of the input voltage; **negative feedback** means it is opposite.",
        },
        {
          type: "formula",
          tex: "H = \\frac{H_{amp}}{1 - H_{amp}H_{fb}}",
          caption: "Transfer function of the closed-loop circuit via the amplifier transfer H_amp and the feedback network transfer H_fb. The product H_amp·H_fb is the loop gain.",
        },
        {
          type: "text",
          md: "If $1 - H_{amp}H_{fb} > 1$, negative feedback reduces the gain but stabilizes it, reduces distortion and widens the bandwidth. If $H_{amp}H_{fb} > 1$ (positive feedback), the circuit may become unstable and self-excite. As the frequency changes, the type of feedback may change from positive to negative and vice versa.",
        },
      ],
    },
    {
      id: "s5",
      title: "Stability of feedback circuits",
      blocks: [
        {
          type: "text",
          md: "**A stable circuit** is a circuit in which free oscillations decay over time.",
        },
        {
          type: "formula",
          tex: "H(p) = \\frac{W(p)}{V(p)}, \\qquad V(p) = 0 \\text{ is the characteristic equation}",
          caption: "The poles of the transfer function are the roots of V(p). Stability: all poles in the left half-plane.",
        },
        {
          type: "formula",
          tex: "p_k = c_k + j\\omega_k, \\qquad Q_k = \\frac{\\sqrt{c_k^2+\\omega_k^2}}{2|c_k|}",
          caption: "Quality factor of a zero/pole; c_k < 0 means damping.",
        },
        {
          type: "text",
          md: "**Nyquist criterion:** if the open-loop system is stable, then for the closed-loop system to be stable it is necessary and sufficient that the hodograph $H_{ol}(j\\omega) = H_{amp}(j\\omega)H_{fb}(j\\omega)$ does not encircle the point $(1; j0)$.",
        },
        {
          type: "text",
          md: "**Routh–Hurwitz criterion:** the circuit is stable if the characteristic polynomial $V(p)$ is a Hurwitz polynomial. Properties: all coefficients are positive; as $\\omega$ goes from 0 to ∞, the argument changes from 0 to $n\\pi/2$. It is necessary and sufficient that all principal minors of the Hurwitz matrix be > 0.",
        },
        {
          type: "formula",
          tex: "V(p) = b_0p^n + b_1p^{n-1} + \\dots + b_n, \\qquad b_k > 0, \\qquad \\Delta_1 = b_1 > 0, \\; \\Delta_2 = \\begin{vmatrix}b_1&b_3\\\\b_0&b_2\\end{vmatrix} > 0, \\dots",
        },
        {
          type: "example",
          title: "Second-order section with adjustable K",
          md: "Characteristic equation $p^2 + \\frac{3-K}{RC}p + \\frac{1}{R^2C^2} = 0$.",
          solution:
            "Roots: $p_{1,2} = -\\frac{3-K}{2RC} \\pm \\sqrt{\\frac{(3-K)^2}{4R^2C^2} - \\frac{1}{R^2C^2}}$. Cases: $K < 1$: the roots are real, aperiodic; $1 < K < 3$: damped oscillations (stable); $K = 3$: purely imaginary, undamped (boundary); $K > 3$: growing oscillations (unstable). By Hurwitz: $b_1 = (3-K)/(RC) > 0 \\Leftrightarrow K < 3$.",
        },
        {
          type: "check",
          question: {
            id: "c2l06-check2",
            prompt: "Characteristic equation $p^2 + 4p + 3 = 0$. Is the circuit stable?",
            options: [
              { id: "a", text: "yes, both roots are in the left half-plane" },
              { id: "b", text: "no, there is a root on the right" },
              { id: "c", text: "on the stability boundary" },
              { id: "d", text: "cannot be determined" },
            ],
            correct: "a",
            explanation: "Roots $p_{1,2} = -2 \\pm \\sqrt{4-3} = -2 \\pm 1$: $p_1 = -1$, $p_2 = -3$: both in the left half-plane. By Hurwitz: all coefficients (1, 4, 3) are positive, $\\Delta_1 = 4 > 0$, $\\Delta_2 = 4\\cdot3 = 12 > 0$ ✓.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "U_2 = K_U U_1 \\;(\\text{VCVS}), \\quad I_2 = S U_1 \\;(\\text{VCCS})", name: "Dependent sources" },
    { tex: "u_{out} = K_{opamp}(u_+ - u_-), \\quad K_{opamp} \\to \\infty", name: "Op-amp" },
    { tex: "K_{inv} = -\\frac{R_2}{R_1}, \\quad K_{noninv} = 1 + \\frac{R_2}{R_1}", name: "Op-amp amplifiers" },
    { tex: "H = \\frac{H_{amp}}{1 - H_{amp}H_{fb}}", name: "Transfer function with feedback" },
    { tex: "V(p) = 0 \\text{ is the characteristic equation}", name: "Stability" },
    { tex: "\\Delta_1 > 0, \\Delta_2 > 0, \\dots", name: "Routh–Hurwitz criterion" },
    { tex: "\\text{hodograph } H_{ol}(j\\omega) \\text{ does not encircle } (1; j0)", name: "Nyquist criterion" },
  ],
  quiz: [
    {
      id: "c2l06-q1",
      prompt: "The gain of an inverting op-amp amplifier with $R_1 = 10$ kΩ, $R_2 = 30$ kΩ is…",
      options: [
        { id: "a", text: "+3" },
        { id: "b", text: "−3" },
        { id: "c", text: "+4" },
        { id: "d", text: "−4" },
      ],
      correct: "b",
      explanation: "K = −R2/R1 = −3. If the amplifier were non-inverting: K = 1 + 30/10 = 4.",
    },
    {
      id: "c2l06-q2",
      prompt: "What is a “virtual ground” at the “−” input of an op-amp?",
      options: [
        { id: "a", text: "a terminal physically connected to ground" },
        { id: "b", text: "a terminal whose potential, with negative feedback and a large K, is almost equal to the potential of “+” (zero), although it is not grounded" },
        { id: "c", text: "the op-amp power supply" },
        { id: "d", text: "the op-amp output" },
      ],
      correct: "b",
      explanation: "With negative feedback $u_+ - u_- = u_{out}/K_{opamp} \\to 0$, so the “−” input has an almost zero potential while remaining isolated from ground.",
    },
    {
      id: "c2l06-q3",
      prompt: "Negative feedback…",
      options: [
        { id: "a", text: "always makes the circuit unstable" },
        { id: "b", text: "reduces the gain but stabilizes it, reduces distortion and widens the bandwidth" },
        { id: "c", text: "increases the gain" },
        { id: "d", text: "does not affect distortion" },
      ],
      correct: "b",
      explanation: "Negative feedback “sacrifices” gain for quality: stability, linearity, wide bandwidth, the required input/output resistances.",
    },
    {
      id: "c2l06-q4",
      prompt: "A stable linear circuit is a circuit in which…",
      options: [
        { id: "a", text: "all poles of the transfer function are in the left half-plane" },
        { id: "b", text: "all poles are in the right half-plane" },
        { id: "c", text: "there are no poles" },
        { id: "d", text: "the poles are on the imaginary axis" },
      ],
      correct: "a",
      explanation: "Free oscillations $e^{p_k t}$ decay if Re p_k < 0. Poles on the imaginary axis are the stability boundary.",
    },
    {
      id: "c2l06-q5",
      prompt: "Nyquist criterion for a closed-loop circuit with feedback: the hodograph of the open-loop circuit must not encircle the point…",
      options: [
        { id: "a", text: "(0; j0)" },
        { id: "b", text: "(1; j0)" },
        { id: "c", text: "(−1; j0)" },
        { id: "d", text: "(0; j1)" },
      ],
      correct: "b",
      explanation: "For Hol(jω) = Hamp·Hfb the critical point is (1; j0). Encircling means a pole on the right → instability (given a stable open-loop system).",
    },
    {
      id: "c2l06-q6",
      prompt: "In the feedback circuit at $K = 3$ (see the example with $p^2 + \\frac{3-K}{RC}p + \\frac{1}{R^2C^2}$), the circuit is…",
      options: [
        { id: "a", text: "in a stable aperiodic mode" },
        { id: "b", text: "on the stability boundary (undamped oscillations)" },
        { id: "c", text: "unstable" },
        { id: "d", text: "at rest without oscillations" },
      ],
      correct: "b",
      explanation: "At K = 3 the coefficient of p is zero: the roots are purely imaginary $p_{1,2} = \\pm j/(RC)$ → undamped oscillations. This is exactly how oscillators work (Lecture 7).",
    },
  ],
  summary: [
    "Dependent sources: VCVS, CCVS, VCCS, CCCS.",
    "Ideal op-amp: K→∞, R_in→∞, R_out→0; with negative feedback the virtual ground applies.",
    "Inverting K = −R2/R1, non-inverting K = 1 + R2/R1, follower K = 1.",
    "Feedback: H = H_amp/(1 − H_amp·H_fb); negative feedback stabilizes, positive feedback can lead to oscillation.",
    "Stability: poles on the left; Nyquist criterion (point (1; j0)) and Hurwitz criterion (minors > 0).",
  ],
};
