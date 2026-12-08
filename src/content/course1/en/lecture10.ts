import type { Lecture } from "../../types";

export const lecture10: Lecture = {
  id: "c1-l10",
  course: 1,
  number: 10,
  title: "Second-order transient processes",
  subtitle:
    "Capacitor discharge into an RL circuit, aperiodic, critical and oscillatory modes, branched circuits",
  source: "лекция 10.pdf · 32 слайда",
  minutes: 40,
  goals: [
    "Set up the second-order characteristic equation",
    "Distinguish the three modes by the type of roots",
    "Write the solution for each mode and find the constants",
    "See the advantages and disadvantages of the classical method",
  ],
  sections: [
    {
      id: "s1",
      title: "Capacitor discharge into RL",
      blocks: [
        {
          type: "text",
          md: "The capacitor is charged to voltage $E$, then connected by a switch to a coil with resistance $R$. We look for $u_C(t)$, $i(t)$, $u_L(t)$.",
        },
        {
          type: "text",
          md: "Initial conditions: $u_C(0_-) = E \\Rightarrow u_C(0_+) = E$; $i_L(0_-) = 0 \\Rightarrow i(0_+) = 0$. Then, by Kirchhoff's voltage law at $t=0_+$: $u_R + u_L + u_C = 0 \\Rightarrow 0 + u_L(0_+) + E = 0$, whence $u_L(0_+) = -E$: the voltage across the coil changes **abruptly** from 0 to −E. This is normal: a jump is admissible for the voltage across L (it is not a switching law), whereas the current could not jump.",
        },
        {
          type: "formula",
          tex: "u_C = u_R + u_L \\;\\text{(signs along the loop)} \\;\\Rightarrow\\; LC\\frac{d^2u_C}{dt^2} + RC\\frac{du_C}{dt} + u_C = 0",
        },
        {
          type: "formula",
          tex: "p^2 + \\frac{R}{L}p + \\frac{1}{LC} = 0, \\qquad p_{1,2} = -\\frac{R}{2L} \\pm \\sqrt{\\frac{R^2}{4L^2} - \\frac{1}{LC}} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}",
          caption:
            "α = R/2L is the damping coefficient, ω₀ = 1/√(LC) is the resonant frequency.",
        },
      ],
    },
    {
      id: "s2",
      title: "Three modes of the transient process",
      blocks: [
        {
          type: "text",
          md: "The type of roots depends on the relation between $R$ and $2\\sqrt{L/C} = 2\\rho$:",
        },
        {
          type: "table",
          head: ["Condition", "Roots", "Mode", "Free component"],
          rows: [
            [
              "$R > 2\\sqrt{L/C}$",
              "real and distinct",
              "aperiodic",
              "$A_1e^{p_1t}+A_2e^{p_2t}$",
            ],
            [
              "$R = 2\\sqrt{L/C}$",
              "real and equal $p=-α$",
              "critical",
              "$(A_1 + A_2t)e^{-αt}$",
            ],
            [
              "$R < 2\\sqrt{L/C}$",
              "complex conjugate $p=-α \\pm j\\omega_d$",
              "oscillatory",
              "$Ae^{-αt}\\sin(\\omega_dt+\\theta)$",
            ],
          ],
        },
        {
          type: "formula",
          tex: "\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2} = \\sqrt{\\frac{1}{LC} - \\frac{R^2}{4L^2}}",
          caption: "Frequency of free oscillations in the oscillatory mode.",
        },
        {
          type: "example",
          title: "Aperiodic mode",
          md: "The roots $p_1, p_2$ are real and distinct. $u_C = A_1e^{p_1t} + A_2e^{p_2t}$.",
          solution:
            "From the conditions $u_C(0)=E$ and $i(0)=C\\,du_C/dt|_{0}=0$: $A_1+A_2 = E$, $A_1p_1 + A_2p_2 = 0$. Hence $A_1 = \\frac{Ep_2}{p_2-p_1}$, $A_2 = \\frac{Ep_1}{p_1-p_2}$ and $u_C(t) = \\frac{E}{p_2-p_1}(p_2e^{p_1t} - p_1e^{p_2t})$ (compare with the discharge solution $u_C(t)$ in the simulation).",
        },
        {
          type: "example",
          title: "Oscillatory mode",
          md: "The roots $p_{1,2} = -α \\pm j\\omega_d$.",
          solution:
            "$u_C(t) = A e^{-αt}\\sin(\\omega_dt + θ)$. From the initial conditions: $A\\sinθ = E$ and $-αA\\sinθ + ω_dA\\cosθ = 0$, whence $\\operatorname{tg}θ = ω_d/α$ and $A = E/\\sinθ$.",
        },
        {
          type: "sim",
          id: "transient-rlc",
        },
        {
          type: "check",
          question: {
            id: "c1l10-check1",
            prompt: "In the capacitor discharge circuit into RL, $R = 10$ Ω, $L = 10$ mH, $C = 10$ µF. What mode will occur?",
            options: [
              { id: "a", text: "aperiodic" },
              { id: "b", text: "critical" },
              { id: "c", text: "oscillatory" },
              { id: "d", text: "there will be no transient" },
            ],
            correct: "c",
            explanation:
              "$2\\sqrt{L/C} = 2\\sqrt{10^{-2}/10^{-5}} = 2\\sqrt{1000} \\approx 63{,}2$ Ω > R = 10 Ω ⇒ the roots are complex ⇒ oscillatory mode. For $R > 63{,}2$ Ω it would be aperiodic.",
          },
        },
      ],
    },
    {
      id: "s3",
      title: "Transient process in a branched circuit",
      blocks: [
        {
          type: "text",
          md: "In a branched circuit with several reactive elements, the initial conditions and derivatives are found sequentially: independent initial conditions → dependent initial conditions → differentiate Kirchhoff's equations to find the derivatives of currents and voltages at $t=0_+$.",
        },
        {
          type: "formula",
          tex: "u_C(0_+) = u_C(0_-), \\quad i_L(0_+) = i_L(0_-), \\quad \\left.\\frac{du_C}{dt}\\right|_{0_+} = \\frac{i_C(0_+)}{C}, \\quad \\left.\\frac{di}{dt}\\right|_{0_+} = \\frac{u_L(0_+)}{L}",
          caption: "Relation of the derivatives to currents and voltages at t = 0+.",
        },
        {
          type: "text",
          md: "The characteristic equation for a branched circuit is obtained from $Z(p) = 0$ (the input impedance with EMF sources short-circuited and current sources open-circuited).",
        },
        {
          type: "keyIdea",
          title: "Advantages and disadvantages of the classical method",
          md: "**Pros:** physically intuitive, convenient for low-order circuits. **Cons:** for high order one must find the initial conditions of currents, voltages and their derivatives and solve several systems of equations; the roots of the characteristic equation have to be found separately.",
        },
      ],
    },
  ],
  keyFormulas: [
    {
      tex: "LC\\frac{d^2u_C}{dt^2} + RC\\frac{du_C}{dt} + u_C = 0",
      name: "Equation of C discharge into RL",
    },
    {
      tex: "p_{1,2} = -\\frac{R}{2L} \\pm \\sqrt{\\frac{R^2}{4L^2} - \\frac{1}{LC}} = -\\alpha \\pm j\\omega_d",
      name: "Roots of the characteristic equation",
    },
    {
      tex: "\\alpha = \\frac{R}{2L}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad \\omega_d = \\sqrt{\\omega_0^2-\\alpha^2}",
      name: "Process parameters",
    },
    { tex: "R_{cr} = 2\\sqrt{\\frac{L}{C}}", name: "Critical resistance" },
    {
      tex: "u_C = Ae^{-\\alpha t}\\sin(\\omega_dt+\\theta)",
      name: "Oscillatory mode",
    },
  ],
  quiz: [
    {
      id: "c1l10-q1",
      prompt: "What will the transient process be for $R < 2\\sqrt{L/C}$?",
      options: [
        { id: "a", text: "aperiodic" },
        { id: "b", text: "critical" },
        { id: "c", text: "oscillatory" },
        { id: "d", text: "without a transient process" },
      ],
      correct: "c",
      explanation:
        "Small R → complex conjugate roots → oscillatory mode with a decaying sinusoid.",
    },
    {
      id: "c1l10-q2",
      prompt:
        "In the capacitor discharge circuit into RL at $t=0_+$, the voltage across the coil is…",
      options: [
        { id: "a", text: "0" },
        { id: "b", text: "$E$" },
        { id: "c", text: "$-E$" },
        { id: "d", text: "$E/2$" },
      ],
      correct: "c",
      explanation:
        "uC(0+) = E, i(0+) = 0 ⇒ uR = 0 ⇒ from KVL uL = −uC = −E. The voltage across L can change abruptly, but the current cannot.",
    },
    {
      id: "c1l10-q3",
      prompt:
        "The critical resistance of the circuit with $L = 25$ mH, $C = 4$ µF is…",
      options: [
        { id: "a", text: "50 Ω" },
        { id: "b", text: "158 Ω" },
        { id: "c", text: "200 Ω" },
        { id: "d", text: "100 Ω" },
      ],
      correct: "b",
      explanation:
        "$R_{cr} = 2\\sqrt{L/C} = 2\\sqrt{25\\cdot10^{-3}/4\\cdot10^{-6}} = 2\\sqrt{6250} \\approx 2\\cdot79{,}06 \\approx 158{,}1$ Ω.",
    },
    {
      id: "c1l10-q4",
      prompt: "What is the number of roots of the characteristic equation equal to?",
      options: [
        { id: "a", text: "the number of sources" },
        {
          id: "b",
          text: "the order of the equation = the number of independent reactive elements (for simple circuits)",
        },
        { id: "c", text: "the number of branches" },
        { id: "d", text: "always two" },
      ],
      correct: "b",
      explanation:
        "The order of the differential equation is determined by the number of energy storage elements (independent L and C), so there are the same number of roots.",
    },
    {
      id: "c1l10-q5",
      prompt: "The frequency of free oscillations in the oscillatory mode:",
      options: [
        { id: "a", text: "$\\omega_0$" },
        { id: "b", text: "$\\sqrt{\\omega_0^2 - \\alpha^2}$" },
        { id: "c", text: "$\\sqrt{\\omega_0^2 + \\alpha^2}$" },
        { id: "d", text: "$\\alpha$" },
      ],
      correct: "b",
      explanation:
        "The roots $p = -α \\pm jω_d$, where $ω_d = \\sqrt{ω_0^2 - α^2}$: losses reduce the oscillation frequency.",
    },
  ],
  summary: [
    "The discharge of C into RL is described by a second-order equation: the roots are $p=-α±√(α²−ω₀²)$.",
    "Three modes: aperiodic (R > 2ρ), critical (R = 2ρ), oscillatory (R < 2ρ).",
    "For the oscillatory one: $ω_d = √(ω₀²−α²)$, envelope $e^{−αt}$.",
    "Independent initial conditions: uC and iL are continuous; dependent initial conditions (e.g. uL(0+)) can change abruptly.",
    "The classical method is intuitive but cumbersome for high orders.",
  ],
};
