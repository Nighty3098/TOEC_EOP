import type { Lecture } from "../../types";

export const lecture05: Lecture = {
  id: "c1-l05",
  course: 1,
  number: 5,
  title: "RLC circuits of sinusoidal current",
  subtitle: "Series and parallel connection, voltage, impedance and power triangles, power balance, load matching",
  source: "лекция 5.pdf · 40 слайдов",
  minutes: 50,
  goals: [
    "Construct voltage, impedance and power triangles",
    "Analyze series and parallel RLC circuits by the symbolic method",
    "Understand active (real), reactive and apparent power, cos φ",
    "Verify calculations with the balance of complex powers",
    "Know the condition for maximum active power transfer to a complex load",
  ],
  sections: [
    {
      id: "s1",
      title: "Series connection of R, L and C",
      blocks: [
        {
          type: "text",
          md: "In a series connection there is a single current $I$, and the voltages add up: $U = U_R + U_L + U_C$ (in vector form).",
        },
        {
          type: "formula",
          tex: "U = \\sqrt{U_R^2 + (U_L - U_C)^2}, \\qquad \\varphi = \\operatorname{arctg}\\frac{U_L - U_C}{U_R} = \\operatorname{arctg}\\frac{X}{R}",
          caption: "Voltage triangle: the legs are UR and (UL − UC), the hypotenuse is U.",
        },
        {
          type: "formula",
          tex: "Z = R + j(X_L - X_C) = R + jX = |Z|e^{j\\varphi}, \\qquad |Z| = \\sqrt{R^2 + X^2}",
          caption: "Impedance triangle.",
        },
        {
          type: "text",
          md: "If $X_L > X_C$ ($X > 0$), the circuit is inductive and the current lags the voltage ($\\varphi > 0$). If $X_L < X_C$ ($X < 0$), it is capacitive and the current leads ($\\varphi < 0$). If $X_L = X_C$, there is resonance: $Z = R$, $\\varphi = 0$.",
        },
        {
          type: "text",
          md: "Multiplying the voltage triangle by $I$, we obtain the power triangle:",
        },
        {
          type: "formula",
          tex: "P = U_R I = UI\\cos\\varphi = I^2 R, \\quad Q = U_X I = UI\\sin\\varphi = I^2 X, \\quad S = UI = I^2 Z = \\sqrt{P^2+Q^2}",
          caption: "P is active power (W), Q is reactive power (var), S is apparent power (V·A).",
        },
        {
          type: "formula",
          tex: "\\cos\\varphi = \\frac{P}{S} = \\frac{R}{Z}",
          caption: "Power factor. The ideal cos φ = 1 is achieved when XL = XC.",
        },
        {
          type: "example",
          title: "Series circuit",
          md: "$R = 3$ Ω, $X_L = 10$ Ω, $X_C = 6$ Ω, $I = 2$ A. Find U, P, Q, S.",
          solution:
            "$X = 4$ Ω; $Z = \\sqrt{9+16} = 5$ Ω; $U = IZ = 10$ V; $P = I^2R = 12$ W; $Q = I^2X = 16$ var; $S = UI = 20$ V·A. Check: $\\sqrt{12^2+16^2} = 20$ ✓; $\\cos\\varphi = R/Z = 0{,}6$.",
        },
        {
          type: "sim",
          id: "ac-phasor",
        },
      ],
    },
    {
      id: "s2",
      title: "Parallel connection of R, L and C",
      blocks: [
        {
          type: "text",
          md: "In a parallel connection there is a single voltage $U$, and the currents add up: $I = I_R + I_L + I_C$.",
        },
        {
          type: "formula",
          tex: "Y = \\frac{1}{Z} = G - jB_L + jB_C = G + j(B_C - B_L), \\qquad G = \\frac{1}{R}, \\; B_L = \\frac{1}{X_L}, \\; B_C = \\frac{1}{X_C}",
        },
        {
          type: "text",
          md: "In this course the reactive admittance is denoted $B = B_L - B_C$, so $Y = G - jB$. At current resonance $B_L = B_C$, that is $B = 0$ and $Y = G$.",
        },
        {
          type: "formula",
          tex: "|Y| = \\sqrt{G^2 + B^2}, \\qquad |Z| = \\frac{1}{|Y|}",
          caption: "Admittance triangle.",
        },
        {
          type: "formula",
          tex: "I = \\sqrt{I_R^2 + (I_L - I_C)^2}",
          caption: "Current triangle.",
        },
        {
          type: "keyIdea",
          title: "Duality",
          md: "Series and parallel circuits are described in the same way if we replace $Z \\leftrightarrow Y$, $R \\leftrightarrow G$, $X \\leftrightarrow B$, $U \\leftrightarrow I$. That is why their triangles are “mirror images”.",
        },
      ],
    },
    {
      id: "s3",
      title: "Complex method and phasor diagrams",
      blocks: [
        {
          type: "text",
          md: "Symbolic method: all voltages and currents are replaced by complex amplitudes (or RMS values), and impedances by complex ones $Z = R + jX$. After that the usual Ohm's and Kirchhoff's laws apply.",
        },
        {
          type: "formula",
          tex: "\\dot{U} = \\dot{I}\\,Z, \\qquad Z = \\frac{\\dot{U}}{\\dot{I}} = |Z|e^{j\\varphi}",
        },
        {
          type: "formula",
          tex: "\\underline{S} = \\dot{U}\\dot{I}^{*} = UI e^{j\\varphi} = P + jQ",
          caption: "Complex power: I* is the complex-conjugate current. The real part is P, the imaginary part is Q.",
        },
        {
          type: "example",
          title: "A complex circuit",
          md: "Given $e(t) = 141\\sin(\\omega t + 45°)$ V, branches: $Z_1 = (5 - j10)$ kΩ, $Z_2 = (12 - j6)$ kΩ, $Z_3 = (4{,}6 + j8)$ kΩ ($Z_2$ and $Z_3$ are in parallel, then in series with $Z_1$).",
          solution:
            "$\\dot{E} = 100e^{j45°}$ V; $Z_{23} = \\frac{Z_2Z_3}{Z_2+Z_3} = 6{,}616 + j3{,}323$ kΩ; $Z_{eq} = Z_1 + Z_{23} = 11{,}616 - j6{,}677$ kΩ; $\\dot{I}_1 = \\dot{E}/Z_{eq} = 1{,}946 + j7{,}206$ mA $= 7{,}464e^{j74{,}9°}$ mA; $i_1(t) = 10{,}56\\sin(\\omega t + 74{,}9°)$ mA. Then $\\dot{I}_2 = \\dot{I}_1\\frac{Z_3}{Z_2+Z_3}$, $\\dot{I}_3 = \\dot{I}_1 - \\dot{I}_2$.",
        },
        {
          type: "text",
          md: "Phasor diagram: currents and voltages are drawn as vectors in the complex plane, to scale. It is convenient to combine the diagram with the triangles: the phase shifts are immediately visible.",
        },
      ],
    },
    {
      id: "s4",
      title: "Power balance in a sinusoidal current circuit",
      blocks: [
        {
          type: "text",
          md: "The sum of the complex powers of the sources equals the sum of the complex powers of the consumers. Both the active and the reactive parts must balance separately:",
        },
        {
          type: "formula",
          tex: "\\sum \\underline{S}_{src} = \\sum \\underline{S}_{cons}, \\quad \\sum P_{src} = \\sum P_{cons}, \\quad \\sum Q_{src} = \\sum Q_{cons}",
        },
        {
          type: "formula",
          tex: "\\underline{S}_{src} = \\dot{U}_{src}\\dot{I}_{src}^{*}, \\qquad \\underline{S}_{cons} = \\sum I_k^2 R_k + j\\sum I_k^2 X_k",
        },
        {
          type: "warning",
          title: "Sign of reactive power",
          md: "An inductor consumes $Q = +I^2X_L$, a capacitor delivers $Q = -I^2X_C$. If the circuit contains capacitors, the total reactive power may be negative.",
        },
      ],
    },
    {
      id: "s5",
      title: "Transfer of maximum active power to a complex load",
      blocks: [
        {
          type: "text",
          md: "A source with internal impedance $Z_g = R_g + jX_g$ feeds a load $Z_L = R_L + jX_L$.",
        },
        {
          type: "formula",
          tex: "I = \\frac{E}{R_g+R_L + j(X_g+X_L)}, \\qquad P_L = \\frac{E^2 R_L}{(R_g+R_L)^2 + (X_g+X_L)^2}",
        },
        {
          type: "text",
          md: "Maximum with respect to $X_L$: $\\partial P_L/\\partial X_L = 0 \\Rightarrow X_L = -X_g$ (reactance compensation). Maximum with respect to $R_L$: $\\partial P_L/\\partial R_L = 0 \\Rightarrow R_L = R_g$.",
        },
        {
          type: "formula",
          tex: "Z_L = Z_g^{*} \\;\\Rightarrow\\; R_L = R_g, \\; X_L = -X_g, \\qquad P_{max} = \\frac{E^2}{4R_g}",
          caption: "The load must be the complex conjugate of the internal impedance of the source.",
        },
        {
          type: "check",
          question: {
            id: "c1l05-check1",
            prompt: "A generator has $Z_g = 10 + j20$ Ω. What should the load impedance be for maximum active power transfer?",
            options: [
              { id: "a", text: "$10 + j20$ Ω" },
              { id: "b", text: "$10 - j20$ Ω" },
              { id: "c", text: "$20 + j10$ Ω" },
              { id: "d", text: "$10$ Ω" },
            ],
            correct: "b",
            explanation: "Matching for maximum active power: ZL = Zg* = 10 − j20 Ω. The reactive part of the load compensates the reactance of the generator.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "Z = R + j(X_L - X_C), \\quad |Z| = \\sqrt{R^2+X^2}, \\quad \\varphi = \\operatorname{arctg}\\frac{X}{R}", name: "Complex impedance" },
    { tex: "U = \\sqrt{U_R^2 + (U_L-U_C)^2}", name: "Voltage triangle" },
    { tex: "P = UI\\cos\\varphi = I^2R, \\quad Q = UI\\sin\\varphi = I^2X, \\quad S = UI = \\sqrt{P^2+Q^2}", name: "Power triangle" },
    { tex: "Y = G + j(B_C - B_L), \\quad I = \\sqrt{I_R^2 + (I_L-I_C)^2}", name: "Parallel connection" },
    { tex: "\\underline{S} = \\dot{U}\\dot{I}^{*} = P + jQ", name: "Complex power" },
    { tex: "\\sum \\underline{S}_{src} = \\sum \\underline{S}_{cons}", name: "Power balance" },
    { tex: "Z_L = Z_g^{*} \\Rightarrow P_{max} = \\frac{E^2}{4R_g}", name: "Load matching" },
  ],
  quiz: [
    {
      id: "c1l05-q1",
      prompt: "Series circuit: $R = 6$ Ω, $X_L = 14$ Ω, $X_C = 6$ Ω. What is $|Z|$?",
      options: [
        { id: "a", text: "10 Ω" },
        { id: "b", text: "26 Ω" },
        { id: "c", text: "8 Ω" },
        { id: "d", text: "14 Ω" },
      ],
      correct: "a",
      explanation: "X = XL − XC = 8 Ω; |Z| = √(6²+8²) = 10 Ω. The circuit is inductive, φ = arctg(8/6) ≈ 53°.",
    },
    {
      id: "c1l05-q2",
      prompt: "What happens to the reactive power at voltage resonance?",
      options: [
        { id: "a", text: "it reaches a maximum" },
        { id: "b", text: "it is zero: Q_L and Q_C cancel each other" },
        { id: "c", text: "it equals the active power" },
        { id: "d", text: "it becomes permanently negative" },
      ],
      correct: "b",
      explanation: "At XL = XC energy is exchanged between the inductor and the capacitor, and the source supplies only active power: Q_L + Q_C = 0, cos φ = 1.",
    },
    {
      id: "c1l05-q3",
      prompt: "$U = 100$ V, $I = 2$ A, $\\cos\\varphi = 0{,}8$. What is the active power?",
      options: [
        { id: "a", text: "200 W" },
        { id: "b", text: "160 W" },
        { id: "c", text: "120 W" },
        { id: "d", text: "80 W" },
      ],
      correct: "b",
      explanation: "P = UI cos φ = 100·2·0.8 = 160 W. Here S = 200 V·A, Q = √(200²−160²) = 120 var.",
    },
    {
      id: "c1l05-q4",
      prompt: "In an ideal capacitor in an AC circuit, the average power over a period…",
      options: [
        { id: "a", text: "is positive" },
        { id: "b", text: "is zero" },
        { id: "c", text: "is negative" },
        { id: "d", text: "equals $I^2X_C$" },
      ],
      correct: "b",
      explanation: "A capacitor only exchanges energy: the average (active) power is zero, the reactive power is Q = −I²X_C.",
    },
    {
      id: "c1l05-q5",
      prompt: "The condition for resonance in a parallel circuit:",
      options: [
        { id: "a", text: "$X_L = X_C$" },
        { id: "b", text: "$B_L = B_C$" },
        { id: "c", text: "$R = 0$" },
        { id: "d", text: "$G = B$" },
      ],
      correct: "b",
      explanation: "Current resonance: the reactive susceptances are equal, B = BL − BC = 0, the total admittance is minimal and equal to G. (In a series circuit the condition is XL = XC.)",
    },
    {
      id: "c1l05-q6",
      prompt: "What does $\\cos\\varphi = 1$ mean?",
      options: [
        { id: "a", text: "the circuit is purely reactive" },
        { id: "b", text: "the current and voltage are in phase, all power is active" },
        { id: "c", text: "the resistance is infinite" },
        { id: "d", text: "the power is zero" },
      ],
      correct: "b",
      explanation: "cos φ = 1 at φ = 0 (resonance or a purely resistive circuit): S = P, there is no reactive power.",
    },
  ],
  summary: [
    "Z = R + jX, |Z| = √(R²+X²); the circuit is inductive when XL>XC and capacitive when XL<XC.",
    "U = √(UR²+(UL−UC)²); the voltage, impedance and power triangles are similar.",
    "P = I²R, Q = I²X, S = √(P²+Q²) = UI; cos φ = R/Z.",
    "Parallel circuit: Y = G + j(BC−BL), resonance when BL = BC.",
    "The balance of complex powers verifies the calculation: ΣŠsrc = ΣŠcons (separately P and Q).",
    "Maximum active power to the load when ZL = Zg*.",
  ],
};
