import type { Lecture } from "../../types";

export const lecture07: Lecture = {
  id: "c2-l07",
  course: 2,
  number: 7,
  title: "Self-oscillating circuits",
  subtitle: "Oscillators, self-excitation condition, amplitude and phase balance, average transconductance, soft and hard modes, LC and RC oscillators",
  source: "2 курс/лекция 7 2 курс.pdf · 63 слайда",
  minutes: 50,
  goals: [
    "Understand the structure of an oscillator and the mechanism of oscillation generation",
    "Write the amplitude and phase balance conditions",
    "Understand the soft and hard modes of self-excitation",
    "Calculate the frequency and generation condition for LC and RC oscillators",
  ],
  sections: [
    {
      id: "s1",
      title: "Basic concepts",
      blocks: [
        {
          type: "text",
          md: "**An oscillator** is a circuit with a dependent source in which electrical oscillations arise without any external influence. The power supply serves as the energy source, and the oscillations are born due to positive feedback.",
        },
        {
          type: "text",
          md: "Classification:\n- by operating principle: with external and internal feedback;\n- by signal shape: harmonic and non-harmonic;\n- by passive base: LC and RC oscillators;\n- by active base: transistor-based, tunnel-diode-based, op-amp-based, etc.",
        },
        {
          type: "text",
          md: "Oscillator structure: **an amplifier with amplitude limiting** + **frequency-dependent positive feedback**. A closed-loop system with feedback.",
        },
      ],
    },
    {
      id: "s2",
      title: "Physical processes and conditions",
      blocks: [
        {
          type: "text",
          md: "When the power is switched on, low-amplitude noise is amplified in the circuit over the whole frequency range. Thanks to positive feedback, oscillations of a single frequency are selected and amplified: per period the amplifier delivers more energy to the load than is dissipated, the amplitude grows, and the system is unstable.",
        },
        {
          type: "formula",
          tex: "H_{loop}(j\\omega) = H_{amp}(j\\omega)H_{fb}(j\\omega) = |H_{amp}||H_{fb}|e^{j(\\varphi_{amp}+\\varphi_{fb})}",
          caption: "Loop gain of the open-loop circuit.",
        },
        {
          type: "keyIdea",
          title: "Self-excitation condition (small signal)",
          md: "$|H_{amp}H_{fb}| > 1$ at the frequency where the phase balance holds. Then the oscillations grow.",
        },
        {
          type: "text",
          md: "As the amplitude grows, the nonlinearity of the amplifier comes into play: the average transconductance decreases and the amplitude stabilizes. The system reaches the boundary of stability: the energy delivered by the amplifier per period equals the energy dissipated in the load.",
        },
        {
          type: "formula",
          tex: "|H_{amp}|\\,|H_{fb}| = 1 \\qquad \\text{(amplitude balance)}",
        },
        {
          type: "formula",
          tex: "\\varphi_{amp} + \\varphi_{fb} = 2\\pi k, \\; k = 0, 1, 2, \\dots \\qquad \\text{(phase balance)}",
        },
        {
          type: "text",
          md: "The phase balance determines the **frequency** of generation, while the amplitude balance determines the **condition for the existence** of the steady-state mode.",
        },
      ],
    },
    {
      id: "s3",
      title: "LC oscillator with transformer feedback",
      blocks: [
        {
          type: "text",
          md: "The feedback network is a parallel resonant circuit, the amplifier is a transistor with the transfer characteristic $i_c = F(u_{be})$, and the operating point is set by the bias $U_0$.",
        },
        {
          type: "formula",
          tex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\rho = \\sqrt{\\frac{L}{C}}, \\qquad R_0 = Q\\rho",
          caption: "Resonant frequency of the circuit and its resistance at resonance.",
        },
        {
          type: "formula",
          tex: "M > M_{cr} \\;\\Rightarrow\\; \\text{oscillations grow}, \\qquad M \\le M_{cr} \\;\\Rightarrow\\; \\text{no oscillations}",
          caption: "The critical mutual inductance depends on the slope S, the losses in the circuit and C: larger S and fewer losses → smaller M_cr.",
        },
        {
          type: "text",
          md: "The differential equation of the oscillator is obtained from Kirchhoff's current law for the circuit node and the coupling equation $u_{tank} = M\\,di_c/dt$; the nonlinearity $i_c = F(u_{be})$ makes the equation nonlinear.",
        },
      ],
    },
    {
      id: "s4",
      title: "Steady-state mode and average transconductance",
      blocks: [
        {
          type: "text",
          md: "In the steady-state mode the amplitude settles when the average transconductance has decreased enough for the amplitude balance to hold.",
        },
        {
          type: "formula",
          tex: "S_{avg}(U_{m,fb}) = \\frac{I_{m1}}{U_{m,fb}}",
          caption: "Average transconductance = amplitude of the first current harmonic / amplitude of the feedback voltage. It depends on the operating point and the amplitude.",
        },
        {
          type: "formula",
          tex: "S_{avg}(U_{m,fb}) = S_{avg}^{*} \\qquad \\text{(steady-state amplitude)}",
        },
        {
          type: "text",
          md: "Stability condition of the steady-state mode: $\\frac{\\partial S_{avg}(U_{m,fb})}{\\partial U_{m,fb}} < 0$ — when the amplitude accidentally increases, the transconductance drops and the oscillation returns to equilibrium.",
        },
      ],
    },
    {
      id: "s5",
      title: "Soft and hard modes",
      blocks: [
        {
          type: "table",
          head: ["", "Soft mode", "Hard mode"],
          rows: [
            ["Operating point", "middle of the linear region with maximum slope", "lower bend of the V-I curve"],
            ["Onset", "smoothly at $M > M_{cr}$: the amplitude grows continuously", "abruptly at $M > M_{exc}$"],
            ["Breakdown", "smoothly as M decreases", "abruptly at $M < M_{break}$ (hysteresis)"],
            ["Advantage", "smooth amplitude control", "high efficiency"],
          ],
        },
        {
          type: "text",
          md: "In the hard mode the “amplitude versus M” graph has a loop: point A is the breakdown of oscillations, point B is the stable steady state.",
        },
      ],
    },
    {
      id: "s6",
      title: "RC oscillators",
      blocks: [
        {
          type: "text",
          md: "**Wien bridge.** The feedback network contains a passive two-port (series $R_1C_1$ and parallel $R_2C_2$), and the amplifier is a non-inverting op-amp stage.",
        },
        {
          type: "formula",
          tex: "\\omega_{osc} = \\frac{1}{\\sqrt{R_1R_2C_1C_2}}, \\qquad \\beta = H_{fb} = \\frac{1}{1 + \\frac{R_1}{R_2} + \\frac{C_2}{C_1}}",
          caption: "Generation frequency (where φ_fb = 0) and the transfer coefficient of the feedback network at this frequency.",
        },
        {
          type: "formula",
          tex: "R_1 = R_2 = R, \\; C_1 = C_2 = C: \\quad f_{osc} = \\frac{1}{2\\pi RC}, \\quad \\beta = \\frac{1}{3}, \\quad K \\ge 3",
          caption: "Classic result: for the Wien bridge the amplifier must provide a gain of at least 3.",
        },
        {
          type: "text",
          md: "**Oscillator with ladder feedback.** The feedback network consists of three RC sections. Each section provides a maximum phase shift of no more than 90°, so three sections are needed for the phase balance (180°).",
        },
        {
          type: "formula",
          tex: "\\omega_{osc} = \\frac{1}{\\sqrt{6}\\,RC}, \\qquad H_{fb}(j\\omega_{osc}) = -\\frac{1}{29}, \\qquad K \\ge 29",
          caption: "For three identical RC sections: the frequency is 1/(√6 RC), and the amplifier must compensate an attenuation of 1/29 and a 180° shift.",
        },
        {
          type: "sim",
          id: "oscillator",
        },
        {
          type: "check",
          question: {
            id: "c2l07-check1",
            prompt: "Wien bridge with $R_1 = R_2 = 10$ kΩ, $C_1 = C_2 = 100$ nF. What is the generation frequency?",
            options: [
              { id: "a", text: "≈ 159 Hz" },
              { id: "b", text: "≈ 1592 Hz" },
              { id: "c", text: "≈ 15.9 kHz" },
              { id: "d", text: "≈ 100 Hz" },
            ],
            correct: "a",
            explanation: "f_osc = 1/(2πRC) = 1/(2π·10⁴·10⁻⁷) ≈ 159 Hz. And the amplifier must provide K ≥ 3.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "|H_{amp}H_{fb}| = 1", name: "Amplitude balance" },
    { tex: "\\varphi_{amp} + \\varphi_{fb} = 2\\pi k", name: "Phase balance" },
    { tex: "|H_{amp}H_{fb}| > 1 \\text{ at the phase-balance frequency}", name: "Self-excitation condition" },
    { tex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}", name: "LC oscillator frequency" },
    { tex: "S_{avg} = \\frac{I_{m1}}{U_{m,fb}}", name: "Average transconductance" },
    { tex: "f_{osc} = \\frac{1}{2\\pi RC}, \\quad K \\ge 3", name: "Wien bridge (equal elements)" },
    { tex: "\\omega_{osc} = \\frac{1}{\\sqrt{6}RC}, \\quad K \\ge 29", name: "Three RC sections" },
  ],
  quiz: [
    {
      id: "c2l07-q1",
      prompt: "Conditions of the steady-state oscillator mode:",
      options: [
        { id: "a", text: "$|K_{amp}K_{fb}| = 1$ and $φ_{amp} + φ_{fb} = 2πk$" },
        { id: "b", text: "$|K_{amp}K_{fb}| = 0$" },
        { id: "c", text: "$φ_{amp} + φ_{fb} = π/2$" },
        { id: "d", text: "$K_{amp} = K_{fb}$" },
      ],
      correct: "a",
      explanation: "Amplitude balance |K_amp·K_fb| = 1 and phase balance φ_amp + φ_fb = 2πk. For self-excitation |K_amp·K_fb| > 1 is needed.",
    },
    {
      id: "c2l07-q2",
      prompt: "Why does the amplitude of self-oscillations not grow indefinitely?",
      options: [
        { id: "a", text: "the source energy runs out" },
        { id: "b", text: "the nonlinearity of the amplifier reduces the average transconductance as the amplitude grows" },
        { id: "c", text: "the frequency changes" },
        { id: "d", text: "the feedback becomes negative" },
      ],
      correct: "b",
      explanation: "At large amplitudes the operating point leaves the linear region of the V-I curve, S_avg drops to the value at which |K·β| = 1: a steady-state amplitude is established.",
    },
    {
      id: "c2l07-q3",
      prompt: "What gain is required for an oscillator with three identical RC sections in the feedback network?",
      options: [
        { id: "a", text: "≥ 3" },
        { id: "b", text: "≥ 29" },
        { id: "c", text: "≥ 6" },
        { id: "d", text: "≥ 1" },
      ],
      correct: "b",
      explanation: "Three sections at the generation frequency give an attenuation of 1/29 and a 180° shift, so the amplifier must provide K ≥ 29 and another 180° (an inverter).",
    },
    {
      id: "c2l07-q4",
      prompt: "Why does an RC oscillator with a phase-shifting network use exactly three sections?",
      options: [
        { id: "a", text: "each section gives no more than 90° of shift, so three are needed for 180°" },
        { id: "b", text: "one section is too expensive" },
        { id: "c", text: "three sections provide gain" },
        { id: "d", text: "it produces less noise" },
      ],
      correct: "a",
      explanation: "One RC section gives a maximum of 90° (asymptotically). To obtain the required 180° at the generation frequency, three sections are used.",
    },
    {
      id: "c2l07-q5",
      prompt: "The soft mode of self-excitation is characterized by…",
      options: [
        { id: "a", text: "an operating point in the middle of the linear region and a smooth growth of the amplitude",
        },
        { id: "b", text: "an operating point at the bend of the V-I curve and an abrupt onset",
        },
        { id: "c", text: "the absence of feedback",
        },
        { id: "d", text: "high efficiency",
        },
      ],
      correct: "a",
      explanation: "Soft mode: maximum slope at the operating point, the amplitude grows smoothly as M increases. The hard mode starts abruptly and exhibits hysteresis.",
    },
    {
      id: "c2l07-q6",
      prompt: "What does the phase balance determine?",
      options: [
        { id: "a", text: "the amplitude of oscillations" },
        { id: "b", text: "the generation frequency" },
        { id: "c", text: "the efficiency" },
        { id: "d", text: "the pulse shape" },
      ],
      correct: "b",
      explanation: "The phase balance φ_amp + φ_fb = 2πk holds at a certain frequency (the generation frequency). The amplitude balance fixes the steady-state amplitude.",
    },
  ],
  summary: [
    "Oscillator = amplifier with limiting + frequency-dependent positive feedback.",
    "Self-excitation: |K_ampK_fb| > 1 with phase balance. Steady state: |K_ampK_fb| = 1, φ_amp+φ_fb = 2πk.",
    "Nonlinearity reduces the average transconductance S_avg and stabilizes the amplitude; stability: dS_avg/dU_m < 0.",
    "LC oscillator: ω₀ = 1/√(LC), condition M > M_cr.",
    "Soft mode: smooth growth; hard mode: jump and hysteresis.",
    "Wien bridge: f = 1/(2πRC), K ≥ 3. Three RC sections: ω = 1/(√6 RC), K ≥ 29.",
  ],
};
