import type { Lecture } from "../../types";

export const lecture08: Lecture = {
  id: "c2-l08",
  course: 2,
  number: 8,
  title: "Electric filters",
  subtitle: "Classification, requirements, low-pass prototype, Butterworth and Chebyshev filters, implementation of LC and active RC filters, frequency transformations",
  source: "2 курс/лекция 8 2 курс.pdf · 59 слайдов",
  minutes: 55,
  goals: [
    "Classify filters and read their requirements",
    "Understand the physical realizability condition of a transfer function",
    "Calculate the order of Butterworth and Chebyshev filters",
    "Understand the transition to the low-pass prototype and frequency transformations",
    "Know methods for implementing passive and active filters",
  ],
  sections: [
    {
      id: "s1",
      title: "Definitions and classification",
      blocks: [
        {
          type: "text",
          md: "**An electric filter** is a device that practically does not attenuate the spectral components within a given frequency band and significantly attenuates them outside this band.",
        },
        {
          type: "text",
          md: "**The passband (PB)** is the range where the attenuation is not greater than $A_{max}$. **The stopband (SB)** is where the attenuation is not less than $A_{min}$. Between them lies the transition region.",
        },
        {
          type: "text",
          md: "Classification:\n- by the position of the passband: LPF, HPF, band-pass (BPF), notch/band-stop (BSF);\n- by the type of approximating function: polynomial and rational (with attenuation peaks);\n- by elements: passive LC, active RC, digital.",
        },
        {
          type: "table",
          head: ["Type", "Passes", "Where the passband is", "Where the stopband is"],
          rows: [
            ["LPF", "low frequencies", "$0 \\dots f_1$", "$f_2 \\dots \\infty$"],
            ["HPF", "high frequencies", "$f_2 \\dots \\infty$", "$0 \\dots f_1$"],
            ["BPF", "the band $f_1 \\dots f_2$", "between $f_1$ and $f_2$", "at the edges"],
            ["BSF", "everything except the band", "at the edges", "between $f_1$ and $f_2$"],
          ],
        },
      ],
    },
    {
      id: "s2",
      title: "Requirements and transfer function",
      blocks: [
        {
          type: "formula",
          tex: "A(\\omega) = 20\\lg\\frac{1}{|H(j\\omega)|} = 10\\lg\\frac{1}{|H(j\\omega)|^2} \\ [\\text{dB}]",
        },
        {
          type: "formula",
          tex: "H(p) = \\frac{a_m p^m + \\dots + a_1 p + a_0}{b_n p^n + \\dots + b_1 p + b_0} = \\frac{N(p)}{V(p)}, \\qquad n \\text{ is the filter order}",
        },
        {
          type: "keyIdea",
          title: "Physical realizability condition (PRC)",
          md: "1) $H(p)$ is a rational fraction; 2) the degree of the numerator is not greater than the degree of the denominator; 3) the roots of the denominator (poles) lie in the left half-plane (Hurwitz polynomial). Only then can the filter be built from real elements, and it will be stable.",
        },
        {
          type: "formula",
          tex: "|H(j\\Omega)|^2 = \\frac{1}{1 + \\varepsilon^2 \\psi^2(\\Omega)}, \\qquad A(\\Omega) = 10\\lg(1 + \\varepsilon^2\\psi^2(\\Omega))",
          caption: "ψ(Ω) is the filtering function, ε is the attenuation ripple coefficient in the passband, Ω = ω/ω_c is the normalized frequency.",
        },
        {
          type: "text",
          md: "Requirements on the filtering function: rational with real coefficients; $0 \\le \\psi^2 \\le 1$ for $\\Omega \\in [0;1]$ (in the passband); $\\psi^2 \\gg 1$ for $\\Omega > 1$ (in the stopband).",
        },
      ],
    },
    {
      id: "s3",
      title: "Low-pass prototype and synthesis procedure",
      blocks: [
        {
          type: "text",
          md: "**The low-pass prototype** is a low-pass filter; the other filters are calculated from its characteristics. Frequency normalization: $\\Omega = \\omega/\\omega_c$, where $\\omega_c$ is the cutoff frequency.",
        },
        {
          type: "text",
          md: "Synthesis procedure:\n- From the filter requirements, form the requirements for the low-pass prototype.\n- Choose the approximation type (Butterworth, Chebyshev) and determine its parameters.\n- Find the roots and the transfer function of the low-pass prototype.\n- Implement the circuit (as an LC ladder or with active RC sections).\n- Convert to the required filter type (HPF/BPF/BSF) by a frequency transformation.",
        },
      ],
    },
    {
      id: "s4",
      title: "Butterworth filters",
      blocks: [
        {
          type: "formula",
          tex: "B_n(\\Omega) = \\Omega^n, \\qquad A(\\Omega) = 10\\lg(1 + \\varepsilon^2\\Omega^{2n})",
          caption: "Butterworth polynomial; n is the order.",
        },
        {
          type: "formula",
          tex: "|H(j\\Omega)|^2 = \\frac{1}{1 + \\varepsilon^2\\Omega^{2n}}, \\qquad \\Omega = 0: |H| = 1, \\quad \\Omega \\to \\infty: |H| \\to 0",
        },
        {
          type: "formula",
          tex: "\\varepsilon^2 = 10^{0{,}1A_{max}} - 1, \\qquad n \\ge \\frac{\\lg\\sqrt{\\frac{10^{0{,}1A_{min}}-1}{10^{0{,}1A_{max}}-1}}}{\\lg\\Omega_s}",
          caption: "A_min is reached at Ω_s = ω_s/ω_c. n is rounded up to an integer.",
        },
        {
          type: "text",
          md: "The Butterworth poles lie on the unit circle: $p_k = e^{j\\pi(2k+n-1)/(2n)}$; only the left ones are taken. At $\\Omega = 1$ (the cutoff frequency) the attenuation equals $A_{max}$.",
        },
        {
          type: "text",
          md: "The larger n, the better the selectivity: as $\\Omega \\to \\infty$ the slope asymptotically approaches $20n$ dB/decade.",
        },
      ],
    },
    {
      id: "s5",
      title: "Chebyshev filters",
      blocks: [
        {
          type: "formula",
          tex: "T_n(\\Omega) = \\cos(n\\arccos\\Omega), \\; |\\Omega|\\le 1; \\qquad T_n(\\Omega) = \\operatorname{ch}(n\\operatorname{arch}\\Omega), \\; \\Omega > 1",
          caption: "Chebyshev polynomial: T0 = 1, T1 = Ω, T2 = 2Ω²−1, T3 = 4Ω³−3Ω, Tn+1 = 2ΩTn − Tn−1.",
        },
        {
          type: "formula",
          tex: "A(\\Omega) = 10\\lg(1 + \\varepsilon^2 T_n^2(\\Omega))",
        },
        {
          type: "formula",
          tex: "n \\ge \\frac{\\operatorname{arch}\\sqrt{\\frac{10^{0{,}1A_{min}}-1}{10^{0{,}1A_{max}}-1}}}{\\operatorname{arch}\\Omega_s}",
        },
        {
          type: "text",
          md: "The Chebyshev poles lie on an ellipse (not a circle), so the slope is steeper. In the passband the magnitude response “ripples” between 0 and Amax, the number of extrema is n, and the number of crossings of the X axis is n−1.",
        },
        {
          type: "keyIdea",
          title: "Butterworth vs Chebyshev",
          md: "**Chebyshev** gives the maximum slope (the best selectivity) among polynomial filters for the same requirements. **Butterworth** distorts the signal less: its magnitude and phase responses are monotonic in the passband, hence fewer phase distortions.",
        },
      ],
    },
    {
      id: "s6",
      title: "Implementation of passive LC filters",
      blocks: [
        {
          type: "text",
          md: "**Implementation** is finding the circuit from the transfer function $H(p)$. If the LC filter is loaded by $R_{load}$, from the input side it looks like a one-port network with input impedance $Z(p)$; it is implemented by a ladder (canonical) network.",
        },
        {
          type: "text",
          md: "**Darlington's method.** From $H(p)$ the reflection coefficient $\\rho(p)$ is found, and then the input impedance:",
        },
        {
          type: "formula",
          tex: "Z(p) = R\\frac{1 + \\rho(p)}{1 - \\rho(p)}, \\qquad \\rho(p) = \\frac{F(p)}{Y(p)}, \\qquad |\\rho(j\\omega)|^2 = 1 - |H(j\\omega)|^2",
          caption: "F(p) is the numerator (transmission zeros), Y(p) is the denominator of H(p). Continued-fraction expansion gives the ladder elements.",
        },
        {
          type: "text",
          md: "After synthesis, **denormalization** is performed: the resistances are multiplied by R_load and the normalized frequencies are divided by the frequency scale factor.",
        },
      ],
    },
    {
      id: "s7",
      title: "Frequency transformations",
      blocks: [
        {
          type: "formula",
          tex: "\\text{LPF} \\to \\text{HPF}: \\quad p_{lp} = \\frac{\\omega_c^2}{p_{hp}}, \\qquad \\Omega_{lp} = \\frac{\\Omega_c}{\\Omega_{hp}}",
          caption: "Inductance turns into capacitance and vice versa.",
        },
        {
          type: "formula",
          tex: "\\text{LPF} \\to \\text{BPF}: \\quad p_{lp} = \\frac{p^2 + \\omega_0^2}{\\Delta\\omega\\,p}, \\qquad \\omega_0^2 = \\omega_1\\omega_2, \\; \\Delta\\omega = \\omega_2 - \\omega_1",
        },
        {
          type: "formula",
          tex: "\\text{LPF} \\to \\text{BSF}: \\quad p_{lp} = \\frac{\\Delta\\omega\\,p}{p^2 + \\omega_0^2}",
        },
        {
          type: "warning",
          title: "The order grows",
          md: "When passing to a band-pass or band-stop filter, the order of the transfer function **doubles**: each reactive element of the prototype turns into a series or parallel resonant circuit of two elements.",
        },
      ],
    },
    {
      id: "s8",
      title: "Active RC filters (ARC)",
      blocks: [
        {
          type: "text",
          md: "Algorithm for synthesizing an active RC filter:\n- Go from the low-pass prototype to the function of the required filter $H_{filter}(p)$.\n- Factor $H_{filter}(p)$ into factors (first- and second-order sections).\n- Implement it as a cascade connection of op-amp sections.\n- Denormalize the elements.",
        },
        {
          type: "text",
          md: "A first-order section is an ordinary RC network with an op-amp (or without one); a second-order section is built on an op-amp with multiple-loop feedback. For example, for a second-order LPF:",
        },
        {
          type: "formula",
          tex: "H_{LPF}(p) = \\frac{K}{p^2 C_1 C_2 R_1 R_2 + p\\,C_2(R_1+R_2) + 1}",
          caption: "By comparing with the required H(p), a system of equations for R and C is obtained. Some elements are specified, the rest are found.",
        },
        {
          type: "text",
          md: "Advantages of active RC filters: no coils (size, losses), any magnitude response is easy to implement; disadvantages: a power supply is needed, a limited frequency range, sensitivity to parameters.",
        },
        {
          type: "sim",
          id: "butterworth-chebyshev",
        },
        {
          type: "check",
          question: {
            id: "c2l08-check1",
            prompt: "Requirements: $A_{max} = 3$ dB, $A_{min} = 40$ dB at $\\Omega_s = 2$ for a Butterworth filter. What is the minimum order?",
            options: [
              { id: "a", text: "3" },
              { id: "b", text: "5" },
              { id: "c", text: "7" },
              { id: "d", text: "10" },
            ],
            correct: "c",
            explanation: "$\\varepsilon^2 = 10^{0.3}-1 \\approx 1$; $n \\ge \\frac{\\lg\\sqrt{(10^4-1)/1}}{\\lg 2} = \\frac{\\lg 99.995}{0.301} \\approx 6.64 \\Rightarrow n = 7$.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "A(\\omega) = 10\\lg\\frac{1}{|H(j\\omega)|^2}", name: "Attenuation" },
    { tex: "|H(j\\Omega)|^2 = \\frac{1}{1+\\varepsilon^2\\psi^2(\\Omega)}", name: "Filtering function" },
    { tex: "A = 10\\lg(1+\\varepsilon^2\\Omega^{2n})", name: "Butterworth" },
    { tex: "A = 10\\lg(1+\\varepsilon^2T_n^2(\\Omega))", name: "Chebyshev" },
    { tex: "n \\ge \\frac{\\lg\\sqrt{\\frac{10^{0{,}1A_{min}}-1}{10^{0{,}1A_{max}}-1}}}{\\lg\\Omega_s}", name: "Butterworth order" },
    { tex: "n \\ge \\frac{\\operatorname{arch}\\sqrt{\\frac{10^{0{,}1A_{min}}-1}{10^{0{,}1A_{max}}-1}}}{\\operatorname{arch}\\Omega_s}", name: "Chebyshev order" },
    { tex: "Z(p) = R\\frac{1+\\rho(p)}{1-\\rho(p)}", name: "Darlington's method" },
    { tex: "p_{lp} = \\frac{p^2+\\omega_0^2}{\\Delta\\omega\\,p}", name: "LPF → BPF" },
  ],
  quiz: [
    {
      id: "c2l08-q1",
      prompt: "The passband of a filter is the frequency range in which…",
      options: [
        { id: "a", text: "the attenuation does not exceed the allowed value Amax" },
        { id: "b", text: "the attenuation is not less than Amin" },
        { id: "c", text: "the signal is zero" },
        { id: "d", text: "the phase is linear" },
      ],
      correct: "a",
      explanation: "Passband: A ≤ Amax; stopband: A ≥ Amin. Between them is the transition region.",
    },
    {
      id: "c2l08-q2",
      prompt: "Which condition is NOT part of the physical realizability condition for H(p)?",
      options: [
        { id: "a", text: "H(p) is a rational fraction" },
        { id: "b", text: "the degree of the numerator is not greater than the degree of the denominator" },
        { id: "c", text: "poles in the left half-plane" },
        { id: "d", text: "all coefficients of H(p) are integers" },
      ],
      correct: "d",
      explanation: "PRC: rational fraction, proper fraction, Hurwitz poles. The coefficients can be any real numbers.",
    },
    {
      id: "c2l08-q3",
      prompt: "Given the same requirements, which filter gives a steeper slope for the same order?",
      options: [
        { id: "a", text: "Butterworth" },
        { id: "b", text: "Chebyshev" },
        { id: "c", text: "both equally" },
        { id: "d", text: "it depends on the resistance" },
      ],
      correct: "b",
      explanation: "Chebyshev has the maximum slope among polynomial filters, but at the cost of ripples in the passband. Butterworth is smooth and distorts the signal shape less.",
    },
    {
      id: "c2l08-q4",
      prompt: "When passing from the low-pass prototype to a band-pass filter, the order…",
      options: [
        { id: "a", text: "does not change" },
        { id: "b", text: "doubles" },
        { id: "c", text: "is halved" },
        { id: "d", text: "increases by 1" },
      ],
      correct: "b",
      explanation: "Each element of the prototype turns into a resonant circuit (2 elements), so the BPF order is twice the order of the low-pass prototype.",
    },
    {
      id: "c2l08-q5",
      prompt: "For a first-order Butterworth filter at the cutoff frequency Ω = 1, the attenuation is…",
      options: [
        { id: "a", text: "0 dB" },
        { id: "b", text: "3 dB" },
        { id: "c", text: "20 dB" },
        { id: "d", text: "40 dB" },
      ],
      correct: "b",
      explanation: "|H|² = 1/(1+Ω²) at Ω=1 gives 1/2 → −3.01 dB (with ε = 1, i.e. Amax = 3 dB).",
    },
    {
      id: "c2l08-q6",
      prompt: "What is a low-pass prototype?",
      options: [
        { id: "a", text: "a low-pass filter from which other filters are calculated by frequency transformation" },
        { id: "b", text: "the original signal" },
        { id: "c", text: "a filter with the maximum frequency" },
        { id: "d", text: "a band-stop filter" },
      ],
      correct: "a",
      explanation: "First a normalized LPF is synthesized (Ω = ω/ω_c), then frequency transformations yield the HPF, BPF or BSF.",
    },
  ],
  summary: [
    "A filter passes one band and suppresses the rest; passband: A ≤ Amax, stopband: A ≥ Amin.",
    "PRC: a proper rational fraction with Hurwitz poles.",
    "Butterworth: |H|² = 1/(1+ε²Ω^{2n}) — maximally flat magnitude response.",
    "Chebyshev: |H|² = 1/(1+ε²Tn²) — maximum slope, but with ripples.",
    "The order n is determined from Amin, Amax and Ωs; the low-pass prototype is normalized in frequency.",
    "Passive implementation: Darlington ladder + denormalization.",
    "LPF→HPF/BPF/BSF by frequency transformation; for BPF and BSF the order doubles.",
    "Active RC filters: a cascade of op-amp sections without coils.",
  ],
};
