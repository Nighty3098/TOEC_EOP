import type { Lecture } from "../../types";

export const lecture09: Lecture = {
  id: "c1-l09",
  course: 1,
  number: 9,
  title: "Transient processes in linear circuits. Classical method",
  subtitle: "Switching, switching laws, initial conditions, characteristic equation, analysis of RC and RL circuits",
  source: "лекция 9.pdf · 42 слайда",
  minutes: 45,
  goals: [
    "Understand what a transient process is and why it is possible only in circuits with L and C",
    "Apply both switching laws and find independent and dependent initial conditions",
    "Set up the characteristic equation of a circuit",
    "Calculate first-order transient processes by the classical method",
  ],
  sections: [
    {
      id: "s1",
      title: "Transient process and switching",
      blocks: [
        {
          type: "text",
          md: "**Transient process** is the operating mode of a circuit during the transition from one steady state to another. **Switching** is any change in the parameters of a circuit (closing, opening, commutation) that causes a transient process. It is performed by an ideal switch: $R_{closed} = 0$, $R_{open} = \\infty$.",
        },
        {
          type: "text",
          md: "Notation: $t = 0_-$ (before switching), $t = 0$ (the instant of switching), $t = 0_+$ (immediately after), $t \\to \\infty$ (steady state after switching).",
        },
        {
          type: "text",
          md: "A transient process is possible only in circuits containing reactive elements (L and C): they store energy, and it cannot change instantaneously.",
        },
      ],
    },
    {
      id: "s2",
      title: "Switching laws and initial conditions",
      blocks: [
        {
          type: "formula",
          tex: "i_L(0_-) = i_L(0_+) \\qquad \\text{(the current in an inductance cannot change abruptly)}",
          caption: "First switching law. It is valid as long as the voltage across L is finite.",
        },
        {
          type: "formula",
          tex: "u_C(0_-) = u_C(0_+) \\qquad \\text{(the voltage across a capacitance cannot change abruptly)}",
          caption: "Second switching law. It is valid as long as the current through C is finite.",
        },
        {
          type: "text",
          md: "**Independent initial conditions (IIC)** are the values $i_L(0_+)$ and $u_C(0_+)$; they do not change during switching and are found from the circuit before switching. **Dependent initial conditions (DIC)** are the remaining currents and voltages that can change abruptly; they are found by Kirchhoff's laws from the circuit after switching at $t = 0_+$.",
        },
        {
          type: "warning",
          title: "A common mistake",
          md: "You must not assume that the current through a resistor at the instant $0_+$ is the same as before switching. Only $i_L$ and $u_C$ (which are continuous) cannot change abruptly, while, for example, the current through a capacitor or the voltage across an inductor can jump. After that, all the remaining quantities are recalculated using Kirchhoff's laws.",
        },
      ],
    },
    {
      id: "s3",
      title: "Differential and characteristic equations",
      blocks: [
        {
          type: "text",
          md: "The current/voltage in a transient process is described by a linear inhomogeneous differential equation of order $n$ (usually $n$ = the number of reactive elements):",
        },
        {
          type: "formula",
          tex: "a_n\\frac{d^n x}{dt^n} + \\dots + a_1\\frac{dx}{dt} + a_0 x = F(t)",
        },
        {
          type: "text",
          md: "Solution: $x(t) = x_{forced}(t) + x_{free}(t)$: the forced part is the steady-state process after switching under the action of the sources, and the free part is the process without sources (the solution of the homogeneous equation).",
        },
        {
          type: "formula",
          tex: "x(t) = x_{forced}(t) + \\sum_k A_k e^{p_k t}",
          caption: "p_k are the roots of the characteristic equation.",
        },
        {
          type: "text",
          md: "The characteristic equation can be obtained as follows: draw the circuit after switching without sources (EMF → short circuit, current → open circuit), replace $L \\to pL$, $C \\to \\frac{1}{pC}$, find the input impedance $Z(p)$ and set it equal to zero:",
        },
        {
          type: "formula",
          tex: "Z(p) = 0",
          caption: "The roots p_k determine the form of the free component.",
        },
      ],
    },
    {
      id: "s4",
      title: "Classical method: calculation procedure",
      blocks: [
        {
          type: "text",
          md: "- Specify the directions of the currents.\n- Find the IIC from the circuit before switching ($i_L(0_-)$, $u_C(0_-)$).\n- Find the DIC from the circuit at $t = 0_+$.\n- Determine the forced component as $t \\to \\infty$.\n- Set up and solve the characteristic equation, find the roots.\n- Write the free component $x_{free} = A e^{pt}$ (or a sum for multiple/complex roots).\n- Find the constants of integration from the initial conditions.\n- Check at $t = 0_+$ and $t \\to \\infty$, plot the graph.",
        },
      ],
    },
    {
      id: "s5",
      title: "Connecting RC and RL circuits to a DC voltage",
      blocks: [
        {
          type: "formula",
          tex: "u_C(t) = E\\left(1 - e^{-t/\\tau}\\right), \\quad i(t) = \\frac{E}{R}e^{-t/\\tau}, \\quad u_R(t) = E e^{-t/\\tau}, \\quad \\tau = RC",
          caption: "RC: the capacitor is discharged, we connect to E.",
        },
        {
          type: "formula",
          tex: "i(t) = \\frac{E}{R}\\left(1 - e^{-t/\\tau}\\right), \\quad u_L(t) = E e^{-t/\\tau}, \\quad u_R(t) = E\\left(1 - e^{-t/\\tau}\\right), \\quad \\tau = \\frac{L}{R}",
          caption: "RL: we connect to E at zero initial current.",
        },
        {
          type: "example",
          title: "RC circuit",
          md: "$R = 1$ kΩ, $C = 1$ µF, $E = 10$ V, the capacitor is discharged. Find $u_C(t)$, $i(t)$, $\\tau$.",
          solution:
            "IIC: $u_C(0_-) = 0 = u_C(0_+)$. DIC: at $t=0_+$ the whole E drops across R: $i(0_+) = E/R = 10$ mA. As $t\\to\\infty$: $u_{C,forced} = E = 10$ V, $i_{forced} = 0$. Characteristic equation: $R + 1/(pC) = 0 \\Rightarrow p = -1/(RC) = -1000$ s⁻¹, $\\tau = 1$ ms. Result: $u_C = 10(1-e^{-1000t})$ V, $i = 10e^{-1000t}$ mA.",
        },
        {
          type: "sim",
          id: "transient-rc",
        },
        {
          type: "check",
          question: {
            id: "c1l09-check1",
            prompt: "In an RC circuit with $R = 2$ kΩ and $C = 10$ µF it was found that $\\tau = 20$ ms. What is the voltage across the capacitor 20 ms after connection to 10 V (if it was discharged)?",
            options: [
              { id: "a", text: "5 V" },
              { id: "b", text: "6.32 V" },
              { id: "c", text: "10 V" },
              { id: "d", text: "3.68 V" },
            ],
            correct: "b",
            explanation: "After one time constant $u_C = E(1-e^{-1}) = 10·0.632 = 6.32$ V. After 5τ it would be 9.93 V.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "i_L(0_-) = i_L(0_+), \\quad u_C(0_-) = u_C(0_+)", name: "Switching laws" },
    { tex: "x(t) = x_{forced}(t) + x_{free}(t)", name: "Solution method" },
    { tex: "Z(p) = 0", name: "Characteristic equation" },
    { tex: "\\tau = RC \\;\\text{or}\\; \\tau = \\frac{L}{R}", name: "Time constant" },
    { tex: "u_C = E(1-e^{-t/\\tau}), \\quad i = \\frac{E}{R}e^{-t/\\tau}", name: "RC charging" },
    { tex: "i = \\frac{E}{R}(1-e^{-t/\\tau}), \\quad u_L = E e^{-t/\\tau}", name: "Connecting RL" },
  ],
  quiz: [
    {
      id: "c1l09-q1",
      prompt: "The first switching law states that … cannot change abruptly",
      options: [
        { id: "a", text: "the current through a capacitor" },
        { id: "b", text: "the current through an inductance" },
        { id: "c", text: "the voltage across a resistor" },
        { id: "d", text: "the EMF of the source" },
      ],
      correct: "b",
      explanation: "i_L(0−) = i_L(0+): the magnetic field energy Li²/2 cannot change instantaneously. The second law concerns the voltage across a capacitance.",
    },
    {
      id: "c1l09-q2",
      prompt: "Why is there no transient process in circuits without reactive elements?",
      options: [
        { id: "a", text: "There is no energy source there" },
        { id: "b", text: "There are no elements capable of storing energy there, so the mode changes instantaneously" },
        { id: "c", text: "Ohm's law always holds there" },
        { id: "d", text: "The current there is always constant" },
      ],
      correct: "b",
      explanation: "A transient process is a redistribution of stored energy. Without L and C there is nowhere to store energy, and algebraic equations immediately give the new mode.",
    },
    {
      id: "c1l09-q3",
      prompt: "RL circuit: $L = 0.1$ H, $R = 100$ Ω. The time constant $\\tau$ is…",
      options: [
        { id: "a", text: "1 ms" },
        { id: "b", text: "10 ms" },
        { id: "c", text: "10 s" },
        { id: "d", text: "0.1 ms" },
      ],
      correct: "a",
      explanation: "τ = L/R = 0.1/100 = 0.001 s = 1 ms.",
    },
    {
      id: "c1l09-q4",
      prompt: "In an RC circuit the capacitor was discharged, and the circuit was connected to 12 V. What is the current immediately after switching ($t=0_+$), if $R = 6$ kΩ?",
      options: [
        { id: "a", text: "0 A" },
        { id: "b", text: "2 mA" },
        { id: "c", text: "12 mA" },
        { id: "d", text: "infinity" },
      ],
      correct: "b",
      explanation: "uC(0+) = 0 V, so the whole source voltage drops across R: I = 12/6000 = 2 mA. As the capacitor charges, the current decreases.",
    },
    {
      id: "c1l09-q5",
      prompt: "How do L and C behave in the steady state after switching ($t \\to \\infty$) under direct current?",
      options: [
        { id: "a", text: "L is an open circuit, C is a short circuit" },
        { id: "b", text: "L is a short circuit, C is an open circuit" },
        { id: "c", text: "both are short circuits" },
        { id: "d", text: "both are open circuits" },
      ],
      correct: "b",
      explanation: "Under direct current L creates no voltage drop (short circuit), while C passes no current (open circuit). This is the easiest way to find the forced component.",
    },
    {
      id: "c1l09-q6",
      prompt: "What determines the form of the free component of a transient process?",
      options: [
        { id: "a", text: "only the source" },
        { id: "b", text: "the roots of the characteristic equation" },
        { id: "c", text: "the initial charge of the capacitor" },
        { id: "d", text: "the choice of current directions" },
      ],
      correct: "b",
      explanation: "x_free = Σ A_k e^{p_k t}: the roots p_k determine the form (damping, oscillations, multiple roots). The constants A_k are found from the initial conditions.",
    },
  ],
  summary: [
    "A transient process occurs after switching only in circuits with L and C.",
    "Switching laws: i_L and u_C do not change abruptly.",
    "IIC are found before switching, DIC from the circuit at t = 0+.",
    "x(t) = x_forced(t) + x_free(t); the roots of the characteristic equation from Z(p) = 0.",
    "For first order τ = RC or L/R: in τ the process is 63% complete, in 5τ it is practically finished.",
  ],
};
