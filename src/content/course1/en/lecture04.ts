import type { Lecture } from "../../types";

export const lecture04: Lecture = {
  id: "c1-l04",
  course: 1,
  number: 4,
  title: "Circuits under harmonic excitation",
  subtitle: "Harmonic oscillations, RMS value, three forms of representation, R, L and C in a sinusoidal current circuit",
  source: "лекция 4.pdf · 37 слайдов",
  minutes: 40,
  goals: [
    "Understand amplitude, phase, frequency and RMS value",
    "Convert a harmonic signal between the three forms of representation",
    "Know how R, L and C behave in a sinusoidal current circuit",
    "Confidently perform operations with complex numbers for circuit analysis",
  ],
  sections: [
    {
      id: "s1",
      title: "Harmonic oscillations: basic concepts",
      blocks: [
        {
          type: "text",
          md: "A harmonic oscillation is the variation of a quantity (voltage, current, charge) around a mean value according to a sine or cosine law:",
        },
        {
          type: "formula",
          tex: "f(t) = A\\sin(\\omega t + \\psi)",
        },
        {
          type: "text",
          md: "- $A$ (or $A_m$) is the **amplitude**, the maximum value.\n- $\\psi$ is the **initial phase** (rad or degrees).\n- $\\omega$ is the **angular frequency**, rad/s.\n- $T$ is the period, s; $f = 1/T$ is the frequency, Hz; $\\omega = 2\\pi f = 2\\pi/T$.",
        },
        {
          type: "formula",
          tex: "u(t) = U_m\\sin(\\omega t + \\psi_u), \\qquad i(t) = I_m\\sin(\\omega t + \\psi_i)",
        },
        {
          type: "text",
          md: "Phase shift between voltage and current: $\\varphi = \\psi_u - \\psi_i$.",
        },
        {
          type: "text",
          md: "Instruments show **RMS** values. The RMS value is the direct current that releases in a resistance over a period the same amount of heat as the alternating current:",
        },
        {
          type: "formula",
          tex: "I = \\sqrt{\\frac{1}{T}\\int_0^T i^2(t)\\,dt} = \\frac{I_m}{\\sqrt{2}} \\approx 0{,}707\\,I_m, \\qquad U = \\frac{U_m}{\\sqrt{2}}",
        },
        {
          type: "keyIdea",
          title: "Remember",
          md: "The 220 V in a wall outlet is the RMS value, while the amplitude is $U_m = 220\\sqrt{2} \\approx 311$ V. For calculations it is convenient to work with RMS values: then the power formulas coincide with those for direct current.",
        },
      ],
    },
    {
      id: "s2",
      title: "Three forms of representation of harmonic signals",
      blocks: [
        {
          type: "text",
          md: "**1. Time-domain (trigonometric):** $i(t) = I_m\\sin(\\omega t + \\psi_i)$. We substitute time directly; Kirchhoff's laws can be used for instantaneous values.",
        },
        {
          type: "text",
          md: "**2. Vector:** a harmonic signal is represented by a rotating vector. The instantaneous value is the projection of the vector onto the ordinate axis, the vector length is the amplitude, and the angle is the phase. Addition of oscillations of the same frequency becomes addition of vectors.",
        },
        {
          type: "text",
          md: "**3. Symbolic (complex):** a vector in the complex plane is written as a complex number:",
        },
        {
          type: "formula",
          tex: "\\dot{A} = A_m e^{j\\psi} = A_m(\\cos\\psi + j\\sin\\psi)",
          caption: "The exponential form A_m·e^{jψ} is convenient for multiplication/division, the algebraic form a + jb for addition/subtraction.",
        },
        {
          type: "text",
          md: "Operations with complex numbers:",
        },
        {
          type: "formula",
          tex: "\\dot{A}_1 \\pm \\dot{A}_2 = (a_1 \\pm a_2) + j(b_1 \\pm b_2), \\qquad \\dot{A}_1\\dot{A}_2 = A_1A_2\\,e^{j(\\psi_1+\\psi_2)}, \\qquad \\frac{\\dot{A}_1}{\\dot{A}_2} = \\frac{A_1}{A_2}e^{j(\\psi_1-\\psi_2)}",
        },
        {
          type: "formula",
          tex: "A = \\sqrt{a^2+b^2}, \\qquad \\psi = \\operatorname{arctg}\\frac{b}{a} \\; (\\text{taking the quadrant into account})",
        },
        {
          type: "example",
          title: "Addition of oscillations",
          md: "Add $i_1 = 20\\sin(\\omega t + 45^\\circ)$ A and $i_2 = 15\\sin(\\omega t - 30^\\circ)$ A. Find the instantaneous value of the sum and the RMS value.",
          solution:
            "$\\dot{I}_1 = 20e^{j45°} = 14{,}14 + j14{,}14$; $\\dot{I}_2 = 15e^{-j30°} = 13 - j7{,}5$; $\\dot{I} = 27{,}14 + j6{,}64$; $|I| = \\sqrt{27{,}14^2 + 6{,}64^2} = 27{,}9$ A; $\\psi = \\operatorname{arctg}(6{,}64/27{,}14) = 13{,}7°$. Thus $i(t) = 27{,}9\\sin(\\omega t + 13{,}7°)$ A, RMS value $I = 27{,}9/\\sqrt{2} \\approx 19{,}7$ A.",
        },
      ],
    },
    {
      id: "s3",
      title: "Resistance R in a sinusoidal current circuit",
      blocks: [
        {
          type: "formula",
          tex: "u_R(t) = R\\,i(t) \\;\\Rightarrow\\; U_{mR} = R I_m, \\quad \\psi_u = \\psi_i",
          caption: "The current and voltage across a resistor are in phase.",
        },
        {
          type: "formula",
          tex: "p(t) = u i = U I(1 - \\cos 2\\omega t), \\qquad P = UI = I^2 R = \\frac{U^2}{R}",
          caption: "The instantaneous power pulsates at double frequency; the average (active) power is positive.",
        },
        {
          type: "text",
          md: "In symbolic form: $Z_R = R$; phasor diagram: $\\dot{U}_R$ is in the same direction as $\\dot{I}$.",
        },
      ],
    },
    {
      id: "s4",
      title: "Inductance L in a sinusoidal current circuit",
      blocks: [
        {
          type: "formula",
          tex: "u_L = L\\frac{di}{dt} \\;\\Rightarrow\\; U_{mL} = \\omega L I_m, \\quad \\psi_u = \\psi_i + 90^\\circ",
          caption: "The voltage across an inductor leads the current by 90°.",
        },
        {
          type: "formula",
          tex: "X_L = \\omega L \\; [\\text{Ω}], \\qquad Z_L = jX_L = j\\omega L",
        },
        {
          type: "text",
          md: "Behavior at the edges of the range: at $\\omega \\to 0$ ($I$ = const) $X_L \\to 0$: short circuit; at $\\omega \\to \\infty$ $X_L \\to \\infty$: open circuit.",
        },
        {
          type: "formula",
          tex: "p(t) = u i = U I \\sin 2\\omega t, \\qquad Q_L = U_L I = I^2 X_L \\; [\\text{var}]",
          caption: "The average power over a period is zero: an inductor does not consume energy but exchanges it with the source.",
        },
      ],
    },
    {
      id: "s5",
      title: "Capacitance C in a sinusoidal current circuit",
      blocks: [
        {
          type: "formula",
          tex: "i = C\\frac{du_C}{dt} \\;\\Rightarrow\\; U_{mC} = \\frac{I_m}{\\omega C}, \\quad \\psi_u = \\psi_i - 90^\\circ",
          caption: "The voltage across a capacitor lags the current by 90°.",
        },
        {
          type: "formula",
          tex: "X_C = \\frac{1}{\\omega C} \\; [\\text{Ω}], \\qquad Z_C = -jX_C = \\frac{1}{j\\omega C}",
        },
        {
          type: "text",
          md: "At $\\omega \\to 0$ $X_C \\to \\infty$: open circuit (a capacitor does not pass direct current); at $\\omega \\to \\infty$ $X_C \\to 0$: short circuit (for high frequencies it is a “jumper”).",
        },
        {
          type: "formula",
          tex: "p(t) = -U I \\sin 2\\omega t, \\qquad Q_C = -U_C I = -I^2 X_C",
          caption: "The average power over a period is zero; the reactive power of a capacitor is opposite in sign to the inductive one.",
        },
        {
          type: "check",
          question: {
            id: "c1l04-check1",
            prompt: "How will the inductive reactance $X_L$ change if the frequency is doubled?",
            options: [
              { id: "a", text: "it will decrease by a factor of 2" },
              { id: "b", text: "it will increase by a factor of 2" },
              { id: "c", text: "it will not change" },
              { id: "d", text: "it will increase by a factor of 4" },
            ],
            correct: "b",
            explanation: "X_L = ωL = 2πfL is proportional to frequency. And the capacitive reactance X_C = 1/(ωC), on the contrary, will decrease by half.",
          },
        },
        {
          type: "check",
          question: {
            id: "c1l04-check2",
            prompt: "The phase of the voltage across a capacitor relative to the current…",
            options: [
              { id: "a", text: "coincides" },
              { id: "b", text: "leads by 90°" },
              { id: "c", text: "lags by 90°" },
              { id: "d", text: "lags by 180°" },
            ],
            correct: "c",
            explanation: "Mnemonic: in an inductor the current “lags” the voltage (the voltage leads by +90°); in a capacitor it is the opposite: the voltage lags the current by 90° (−90°).",
          },
        },
      ],
    },
    {
      id: "s6",
      title: "Summary table and phasor diagrams",
      blocks: [
        {
          type: "table",
          head: ["Element", "Impedance", "Phase ψu − ψi", "Average P", "Reactive Q"],
          rows: [
            ["R", "$R$", "$0$", "$I^2R$", "0"],
            ["L", "$jX_L = j\\omega L$", "$+90°$", "0", "$+I^2X_L$"],
            ["C", "$-jX_C = \\frac{1}{j\\omega C}$", "$-90°$", "0", "$-I^2X_C$"],
          ],
        },
        {
          type: "text",
          md: "Phasor diagrams are drawn in the complex plane: currents and voltages are represented by vectors. For R the vectors coincide, for L the voltage is rotated by +90° relative to the current, for C by −90°.",
        },
        {
          type: "keyIdea",
          title: "Why the symbolic method works",
          md: "Differentiation $d/dt$ of a harmonic signal becomes multiplication by $j\\omega$ in symbolic form. Therefore the differential equations of the circuit become algebraic ones with complex coefficients $Z = R + jX$: you can use the usual Ohm's and Kirchhoff's laws, but for complex amplitudes.",
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "i(t) = I_m\\sin(\\omega t+\\psi_i), \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}", name: "Harmonic signal" },
    { tex: "I = \\frac{I_m}{\\sqrt{2}} \\approx 0{,}707 I_m", name: "RMS value" },
    { tex: "\\dot{A} = A_m e^{j\\psi}", name: "Symbolic form" },
    { tex: "Z_R = R, \\quad Z_L = j\\omega L, \\quad Z_C = \\frac{1}{j\\omega C} = -j\\frac{1}{\\omega C}", name: "Complex impedances" },
    { tex: "X_L = \\omega L, \\quad X_C = \\frac{1}{\\omega C}", name: "Reactances" },
    { tex: "P_R = I^2R = UI, \\quad Q_L = I^2X_L, \\quad Q_C = -I^2X_C", name: "Powers of the elements" },
  ],
  quiz: [
    {
      id: "c1l04-q1",
      prompt: "The RMS value of the mains voltage is $U = 220$ V. What is the amplitude?",
      options: [
        { id: "a", text: "220 V" },
        { id: "b", text: "156 V" },
        { id: "c", text: "311 V" },
        { id: "d", text: "440 V" },
      ],
      correct: "c",
      explanation: "Um = U√2 = 220·1.414 ≈ 311 V. The RMS value is √2 times smaller than the amplitude.",
    },
    {
      id: "c1l04-q2",
      prompt: "In an inductor, the voltage relative to the current…",
      options: [
        { id: "a", text: "is in phase" },
        { id: "b", text: "leads by 90°" },
        { id: "c", text: "lags by 90°" },
        { id: "d", text: "leads by 45°" },
      ],
      correct: "b",
      explanation: "$u_L = L\\,di/dt$: the derivative of a sine gives a cosine, that is a shift of +90°. In a capacitor it is the opposite: the voltage lags the current by 90°.",
    },
    {
      id: "c1l04-q3",
      prompt: "The complex impedance of a capacitor:",
      options: [
        { id: "a", text: "$j\\omega C$" },
        { id: "b", text: "$\\frac{1}{j\\omega C} = -j\\frac{1}{\\omega C}$" },
        { id: "c", text: "$\\omega C$" },
        { id: "d", text: "$j\\omega L$" },
      ],
      correct: "b",
      explanation: "The current through C leads the voltage, therefore $Z_C = 1/(jωC) = −j/(ωC)$: the reactive part is negative.",
    },
    {
      id: "c1l04-q4",
      prompt: "What is the average power over a period in an ideal inductor?",
      options: [
        { id: "a", text: "$I^2X_L$" },
        { id: "b", text: "0" },
        { id: "c", text: "$UI$" },
        { id: "d", text: "$I^2\\omega L/2$" },
      ],
      correct: "b",
      explanation: "The average (active) power in a purely reactive element over a period is zero: the magnetic field energy is stored and then returned. The reactive power Q = I²X_L is not zero, however.",
    },
    {
      id: "c1l04-q5",
      prompt: "What happens to the capacitive reactance when the frequency increases?",
      options: [
        { id: "a", text: "it will increase" },
        { id: "b", text: "it will decrease" },
        { id: "c", text: "it will not change" },
        { id: "d", text: "it will become negative" },
      ],
      correct: "b",
      explanation: "X_C = 1/(ωC) is inversely proportional to frequency: a capacitor conducts high frequencies better.",
    },
    {
      id: "c1l04-q6",
      prompt: "The complex current is $\\dot{I} = 3 + j4$ A. What is its amplitude?",
      options: [
        { id: "a", text: "7 A" },
        { id: "b", text: "5 A" },
        { id: "c", text: "1 A" },
        { id: "d", text: "√7 A" },
      ],
      correct: "b",
      explanation: "$|I| = \\sqrt{3^2+4^2} = 5$ A. The phase is $\\psi = \\operatorname{arctg}(4/3) \\approx 53°$.",
    },
  ],
  summary: [
    "Harmonic signal: $A\\sin(ωt+ψ)$; $ω = 2πf$; instruments show RMS values $A_m/√2$.",
    "Three forms of representation: time-domain, vector and symbolic (complex).",
    "In R the current and voltage are in phase; in L the voltage leads by 90° ($X_L = ωL$); in C it lags by 90° ($X_C = 1/(ωC)$).",
    "Average (active) power exists only in R; L and C exchange reactive power.",
    "Symbolic method: $Z_R = R$, $Z_L = jωL$, $Z_C = 1/(jωC)$.",
  ],
};
