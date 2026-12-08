import type { Lecture } from "../../types";

export const lecture07: Lecture = {
  id: "c1-l07",
  course: 1,
  number: 7,
  title: "Voltage resonance. Series circuit",
  subtitle: "Resonance curves, quality factor, detuning, bandwidth, selectivity, effect of source and load",
  source: "Лекция 7.pdf · 28 слайдов",
  minutes: 40,
  goals: [
    "Understand the conditions and signs of voltage resonance",
    "Calculate the secondary parameters of the circuit: f₀, ρ, Q, d",
    "Plot and read the resonance curves of current and voltages",
    "Calculate detuning and bandwidth",
    "Understand why the source and load “spoil” the quality factor",
  ],
  sections: [
    {
      id: "s1",
      title: "Resonance and the series circuit",
      blocks: [
        {
          type: "text",
          md: "**Resonance** is a mode of a circuit with reactive elements in which the current is in phase with the applied voltage. In a series RLC circuit this is **voltage resonance** (series resonance), and in a parallel one it is **current resonance** (parallel resonance).",
        },
        {
          type: "formula",
          tex: "Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right), \\qquad \\omega L = \\frac{1}{\\omega C}",
          caption: "Resonance condition: X_L = X_C.",
        },
        {
          type: "formula",
          tex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
        },
        {
          type: "formula",
          tex: "\\rho = \\sqrt{\\frac{L}{C}} = \\omega_0 L = \\frac{1}{\\omega_0 C}, \\qquad Q = \\frac{\\rho}{R}, \\qquad d = \\frac{1}{Q} = \\frac{R}{\\rho}",
          caption: "ρ is the characteristic (surge) impedance, Q is the quality factor, d is the damping.",
        },
        {
          type: "keyIdea",
          title: "Physical meaning of Q",
          md: "The quality factor shows how many times the voltage across the reactive elements at resonance exceeds the input voltage: $U_L = U_C = Q U$, and also how many times the bandwidth is narrower than the resonant frequency.",
        },
      ],
    },
    {
      id: "s2",
      title: "Signs of voltage resonance",
      blocks: [
        {
          type: "text",
          md: "- Current and voltage are in phase: $\\varphi = 0$, $\\cos\\varphi = 1$.\n- The input impedance is minimal and purely resistive: $Z_0 = R$.\n- The current is maximal: $I_0 = U/R$.\n- The voltages across L and C are equal in magnitude and Q times the input voltage: $U_L = U_C = QU$.",
        },
        {
          type: "warning",
          title: "Overvoltages",
          md: "At a high quality factor (Q = 100–300, as in radio circuits) the voltage across L and C at resonance can be hundreds of times the input voltage. This is a real cause of breakdown of capacitors and coil insulation.",
        },
        {
          type: "check",
          question: {
            id: "c1l07-check1",
            prompt: "A circuit with $Q = 50$ is connected to a 10 V source. What are the voltages across the inductor and the capacitor at resonance?",
            options: [
              { id: "a", text: "10 V each" },
              { id: "b", text: "500 V each" },
              { id: "c", text: "50 V each" },
              { id: "d", text: "0 V" },
            ],
            correct: "b",
            explanation: "UL = UC = Q·U = 50·10 = 500 V. The voltages are equal in magnitude and opposite in phase, so the total voltage across the circuit is 10 V.",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Resonance curves and detuning",
      blocks: [
        {
          type: "formula",
          tex: "I(\\omega) = \\frac{U}{\\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}}, \\qquad U_C = I X_C, \\quad U_L = I X_L",
        },
        {
          type: "text",
          md: "Normalized current resonance curve:",
        },
        {
          type: "formula",
          tex: "\\frac{I}{I_0} = \\frac{1}{\\sqrt{1 + \\xi^2}}, \\qquad \\xi = Q\\left(\\frac{\\omega}{\\omega_0} - \\frac{\\omega_0}{\\omega}\\right)",
          caption: "ξ is the generalized detuning. For small detunings, ξ ≈ 2Q·δ.",
        },
        {
          type: "text",
          md: "**Detunings:** absolute $\\Delta\\omega = \\omega - \\omega_0$, relative $\\delta = \\Delta\\omega/\\omega_0$, generalized $\\xi = Q(\\omega/\\omega_0 - \\omega_0/\\omega)$. At resonance all detunings are zero; the region of small detunings $\\xi \\ll 1$ is called the normal operating mode of the circuit.",
        },
        {
          type: "text",
          md: "The curves $U_C(\\omega)$ and $U_L(\\omega)$ reach their maximum not at $\\omega_0$:",
        },
        {
          type: "formula",
          tex: "\\omega_C = \\omega_0\\sqrt{1 - \\frac{1}{2Q^2}} < \\omega_0, \\qquad \\omega_L = \\frac{\\omega_0}{\\sqrt{1 - \\frac{1}{2Q^2}}} > \\omega_0",
          caption: "The higher Q, the closer both maxima are to ω₀.",
        },
      ],
    },
    {
      id: "s4",
      title: "Bandwidth and selectivity",
      blocks: [
        {
          type: "text",
          md: "Bandwidth is the frequency range at whose boundaries the current (or voltage) decreases by a factor of $\\sqrt{2}$ compared with the maximum, that is, to the level 0.707 (−3 dB).",
        },
        {
          type: "formula",
          tex: "\\Delta\\omega_{bw} = \\frac{\\omega_0}{Q}, \\qquad \\Delta f_{bw} = \\frac{f_0}{Q}, \\qquad \\frac{\\Delta f_{bw}}{f_0} = \\frac{1}{Q}",
        },
        {
          type: "text",
          md: "Selectivity is the ability of the circuit to pass the useful signal and suppress interference. The greater Q and the narrower the bandwidth, the higher the selectivity and the steeper the slopes of the resonance curve.",
        },
        {
          type: "sim",
          id: "resonance",
        },
      ],
    },
    {
      id: "s5",
      title: "Effect of source and load",
      blocks: [
        {
          type: "text",
          md: "A real source has an internal resistance $R_g$, and a load $R_{load}$ (or its reflected part) is connected to the circuit. Both enter the circuit in series with $R$, therefore:",
        },
        {
          type: "formula",
          tex: "Q_{eq} = \\frac{\\rho}{R + R_g + R_{load}} < Q",
          caption: "Any additional resistance reduces the quality factor and widens the bandwidth.",
        },
        {
          type: "keyIdea",
          title: "Practical conclusions",
          md: "- A series circuit works only with a **voltage** source (small internal resistance).\n- To preserve high selectivity, the source and load are made to influence the circuit weakly (small Rg, large Rload in terms of reflected resistance).\n- The resonant frequency hardly changes, but Q drops.",
        },
        {
          type: "check",
          question: {
            id: "c1l07-check2",
            prompt: "A circuit has $Q = 100$, $f_0 = 100$ kHz. What is its bandwidth?",
            options: [
              { id: "a", text: "100 Hz" },
              { id: "b", text: "1 kHz" },
              { id: "c", text: "10 kHz" },
              { id: "d", text: "100 kHz" },
            ],
            correct: "b",
            explanation: "Δf = f0/Q = 100 000/100 = 1000 Hz = 1 kHz. If resistance is added, Q drops and the bandwidth becomes wider.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}", name: "Resonant frequency" },
    { tex: "\\rho = \\sqrt{L/C}, \\quad Q = \\frac{\\rho}{R}, \\quad d = \\frac{1}{Q}", name: "Secondary parameters of the circuit" },
    { tex: "U_L = U_C = QU", name: "Overvoltages at resonance" },
    { tex: "\\xi = Q\\left(\\frac{\\omega}{\\omega_0} - \\frac{\\omega_0}{\\omega}\\right), \\quad \\frac{I}{I_0} = \\frac{1}{\\sqrt{1+\\xi^2}}", name: "Generalized detuning and resonance curve" },
    { tex: "\\Delta\\omega_{bw} = \\frac{\\omega_0}{Q}", name: "Bandwidth" },
    { tex: "Q_{eq} = \\frac{\\rho}{R+R_g+R_{load}}", name: "Effect of source and load" },
  ],
  quiz: [
    {
      id: "c1l07-q1",
      prompt: "Which condition is the condition for voltage resonance in a series RLC circuit?",
      options: [
        { id: "a", text: "$R = 0$" },
        { id: "b", text: "$X_L = X_C$" },
        { id: "c", text: "$X_L = R$" },
        { id: "d", text: "$\\omega = 0$" },
      ],
      correct: "b",
      explanation: "Resonance occurs when the reactance is compensated: ωL = 1/(ωC), so XL = XC and Z = R.",
    },
    {
      id: "c1l07-q2",
      prompt: "What happens to the current in a series circuit at resonance?",
      options: [
        { id: "a", text: "it is minimal and equal to U/ρ" },
        { id: "b", text: "it is maximal and equal to U/R" },
        { id: "c", text: "it is zero" },
        { id: "d", text: "it is equal to Q·U" },
      ],
      correct: "b",
      explanation: "At resonance |Z| is minimal (= R), so the current is maximal: I0 = U/R.",
    },
    {
      id: "c1l07-q3",
      prompt: "How is the quality factor related to the bandwidth?",
      options: [
        { id: "a", text: "the larger Q, the wider the bandwidth" },
        { id: "b", text: "the larger Q, the narrower the bandwidth (Δω = ω₀/Q)" },
        { id: "c", text: "they are not related" },
        { id: "d", text: "Δω = Q·ω₀" },
      ],
      correct: "b",
      explanation: "Δω_bw = ω0/Q: high quality factor = narrow bandwidth = high selectivity.",
    },
    {
      id: "c1l07-q4",
      prompt: "An inductor and a capacitor in a series circuit: $L = 10$ mH, $C = 1$ µF. What is the characteristic impedance ρ?",
      options: [
        { id: "a", text: "10 Ω" },
        { id: "b", text: "100 Ω" },
        { id: "c", text: "1000 Ω" },
        { id: "d", text: "10 kΩ" },
      ],
      correct: "b",
      explanation: "ρ = √(L/C) = √(10·10⁻³/10⁻⁶) = √(10⁴) = 100 Ω. The resonant frequency is f0 = 1/(2π√(10⁻²·10⁻⁶)) ≈ 1592 Hz.",
    },
    {
      id: "c1l07-q5",
      prompt: "When the resistance R of the circuit increases, its quality factor and bandwidth…",
      options: [
        { id: "a", text: "Q grows, the bandwidth narrows" },
        { id: "b", text: "Q drops, the bandwidth widens" },
        { id: "c", text: "both Q and the bandwidth grow" },
        { id: "d", text: "do not change" },
      ],
      correct: "b",
      explanation: "Q = ρ/R: larger R → smaller Q → wider bandwidth Δω = ω0/Q. The circuit selects frequencies worse.",
    },
    {
      id: "c1l07-q6",
      prompt: "Where does the capacitor voltage curve $U_C(\\omega)$ reach its maximum?",
      options: [
        { id: "a", text: "exactly at ω₀" },
        { id: "b", text: "slightly below ω₀" },
        { id: "c", text: "slightly above ω₀" },
        { id: "d", text: "at ω → ∞" },
      ],
      correct: "b",
      explanation: "$\\omega_C = \\omega_0\\sqrt{1-1/(2Q^2)} < \\omega_0$. The voltage across the inductor, on the contrary, is maximal slightly above ω₀.",
    },
  ],
  summary: [
    "Voltage resonance: XL = XC, ω₀ = 1/√(LC), the current is maximal, Z = R.",
    "ρ = √(L/C), Q = ρ/R, d = 1/Q; at resonance UL = UC = QU.",
    "Generalized detuning ξ = Q(ω/ω₀ − ω₀/ω); I/I0 = 1/√(1+ξ²).",
    "Bandwidth at the −3 dB level: Δω = ω₀/Q.",
    "The source and load add resistance → Q drops, the bandwidth widens.",
  ],
};
