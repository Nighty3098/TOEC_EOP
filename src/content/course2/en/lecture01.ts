import type { Lecture } from "../../types";

export const lecture01: Lecture = {
  id: "c2-l01",
  course: 2,
  number: 1,
  title: "Time-domain method of electric circuit analysis",
  subtitle: "Step and impulse responses, the Duhamel integral, the superposition (convolution) integral, differentiating and integrating circuits",
  source: "2 курс/лекция 1. pdf.pdf · 48 слайдов",
  minutes: 45,
  goals: [
    "Understand what step and impulse responses are and how they are related",
    "Write the Duhamel integral in different forms and the convolution integral",
    "Calculate the response of a circuit to an arbitrary signal step by step",
    "Distinguish differentiating and integrating RC circuits by their conditions",
  ],
  sections: [
    {
      id: "s1",
      title: "Step and impulse responses",
      blocks: [
        {
          type: "text",
          md: "**Step response** $g(t)$ is the ratio of the circuit response to the unit function $1(t)$ to its value; under zero initial conditions it is simply the response to a step.",
        },
        {
          type: "formula",
          tex: "g(t) = \\frac{f_{resp}(t)}{1} = f_{resp}(t)\\Big|_{in\\,=\\,1(t)}",
          caption: "Step responses are distinguished by voltage $g_u(t)$ and by current $g_i(t)$, depending on what is at the input (a voltage or current source) and what is at the output.",
        },
        {
          type: "text",
          md: "To find $g(t)$, one must calculate the transient process under zero initial conditions when a unit source is connected. This can be done by the classical or the operational method.",
        },
        {
          type: "text",
          md: "**Impulse response** $h(t)$ is the ratio of the response to the impulse function $\\delta(t)$ to the area of the impulse; under zero initial conditions:",
        },
        {
          type: "formula",
          tex: "h(t) = \\frac{f_{resp}(t)}{S_\\delta} \\Big|_{in\\,=\\,\\delta(t)}",
        },
        {
          type: "formula",
          tex: "g(t) = \\int_0^t h(\\tau)\\,d\\tau, \\qquad h(t) = g'(t)",
          caption: "Relationship between the responses: the impulse response is the derivative of the step response (if g(0) = 0). In operational form G(p) = H(p)/p.",
        },
        {
          type: "example",
          title: "RC circuit",
          md: "Find $g(t)$ and $h(t)$ for an RC circuit (the output is the voltage across the capacitor, the input is a unit step).",
          solution:
            "$g(t) = u_C(t) = 1 - e^{-t/\\tau}$, $\\tau = RC$; $h(t) = g'(t) = \\frac{1}{\\tau}e^{-t/\\tau}$. Check: $\\int_0^t h\\,d\\tau = 1 - e^{-t/\\tau}$ ✓.",
        },
        {
          type: "check",
          question: {
            id: "c2l01-check1",
            prompt: "If the step response of a circuit is $g(t) = 1 - e^{-100t}$, what is its impulse response?",
            options: [
              { id: "a", text: "$100e^{-100t}$" },
              { id: "b", text: "$1 - e^{-100t}$" },
              { id: "c", text: "$e^{-100t}$" },
              { id: "d", text: "$100t$" },
            ],
            correct: "a",
            explanation: "h(t) = g'(t) = d/dt(1 − e^(−100t)) = 100e^(−100t). The dimension is 1/s, as it should be for an impulse density.",
          },
        },
      ],
    },
    {
      id: "s2",
      title: "Duhamel integral",
      blocks: [
        {
          type: "text",
          md: "Suppose an arbitrary signal $u_1(t)$ acts on a circuit with step response $g(t)$. Let us split it into steps — we obtain the Duhamel integral. It is written in several equivalent forms:",
        },
        {
          type: "formula",
          tex: "u_2(t) = u_1(0)\\,g(t) + \\int_0^t u_1'(\\tau)\\,g(t-\\tau)\\,d\\tau",
          caption: "First form: the jump at zero is taken into account separately.",
        },
        {
          type: "formula",
          tex: "u_2(t) = u_1(t)\\,g(0) + \\int_0^t u_1(t-\\tau)\\,g'(\\tau)\\,d\\tau",
          caption: "Second form.",
        },
        {
          type: "formula",
          tex: "u_2(t) = u_1(t)\\,g(0) + \\int_0^t u_1'(t-\\tau)\\,g(\\tau)\\,d\\tau",
          caption: "Third form.",
        },
        {
          type: "formula",
          tex: "u_2(t) = u_1(0)\\,g(t) + \\int_0^t u_1(t-\\tau)\\,h(\\tau)\\,d\\tau",
          caption: "Fourth form (in terms of the impulse response).",
        },
        {
          type: "warning",
          title: "Piecewise signals",
          md: "If $u_1(t)$ has different analytical expressions on different time intervals, the response is written for each interval separately, carefully taking into account the jumps at the boundaries.",
        },
      ],
    },
    {
      id: "s3",
      title: "Superposition (convolution) integral",
      blocks: [
        {
          type: "text",
          md: "In terms of the impulse response, the response is expressed as the convolution of the input signal and $h(t)$:",
        },
        {
          type: "formula",
          tex: "u_2(t) = \\int_0^t u_1(\\tau)\\,h(t-\\tau)\\,d\\tau = \\int_0^t h(\\tau)\\,u_1(t-\\tau)\\,d\\tau",
          caption: "Two equivalent forms of the superposition integral.",
        },
        {
          type: "text",
          md: "**Calculation procedure:**\n- Describe the input signal analytically (piecewise).\n- Calculate the step (or impulse) response of the circuit.\n- Write the Duhamel (convolution) integral for each segment.\n- Plot the response.",
        },
        {
          type: "example",
          title: "RL circuit",
          md: "$R = 20$ Ω, $L = 50$ mH, a rectangular pulse at the input. Find $g(t)$ and $h(t)$ for the current.",
          solution:
            "$\\tau = L/R = 2{,}5$ ms; for the current $g(t) = \\frac{1}{R}(1-e^{-t/\\tau})$, $h(t) = \\frac{1}{L}e^{-t/\\tau}$. Then the response to a pulse of duration $t_p$ is found from the Duhamel integral piecewise: during the pulse and after it.",
        },
      ],
    },
    {
      id: "s4",
      title: "Differentiating and integrating circuits",
      blocks: [
        {
          type: "text",
          md: "**Differentiating circuit** is one whose response is proportional to the derivative of the input voltage: $u_2 \\approx K\\,du_1/dt$. The simplest implementation: an RC circuit with the output taken across $R$ (or an RL circuit with the output across L).",
        },
        {
          type: "formula",
          tex: "u_1(t) = iR + u_C, \\qquad u_2 = iR = RC\\frac{du_C}{dt} \\approx RC\\frac{du_1}{dt}",
          caption: "The approximation is more accurate the smaller uC is compared with uR.",
        },
        {
          type: "formula",
          tex: "\\tau = RC \\ll t_p \\quad \\text{(differentiation condition)}",
          caption: "The time constant is much less than the pulse duration.",
        },
        {
          type: "text",
          md: "**Integrating circuit** is one whose response is proportional to the integral of the input voltage: $u_2 \\approx K\\int u_1 dt$. An RC circuit with the output taken across $C$.",
        },
        {
          type: "formula",
          tex: "u_2 = u_C = \\frac{1}{C}\\int i\\,dt \\approx \\frac{1}{RC}\\int u_1\\,dt",
          caption: "Valid as long as $u_C \\ll u_R$ (that is, $u_R \\approx u_1$): the capacitor has almost no time to charge during the pulse.",
        },
        {
          type: "formula",
          tex: "\\tau = RC \\gg t_p \\quad \\text{(integration condition)}",
        },
        {
          type: "table",
          head: ["Circuit", "Output", "Condition", "Response"],
          rows: [
            ["RC", "across R", "$\\tau \\ll t_p$", "$u_2 \\approx RC\\dfrac{du_1}{dt}$"],
            ["RC", "across C", "$\\tau \\gg t_p$", "$u_2 \\approx \\dfrac{1}{RC}\\int u_1\\,dt$"],
          ],
        },
        {
          type: "sim",
          id: "transient-rc",
        },
        {
          type: "check",
          question: {
            id: "c2l01-check2",
            prompt: "An RC circuit (with $R$ at the output) must work as a differentiating circuit. What condition must the time constant satisfy?",
            options: [
              { id: "a", text: "$RC \\gg t_p$" },
              { id: "b", text: "$RC \\ll t_p$" },
              { id: "c", text: "$RC = t_p$" },
              { id: "d", text: "does not depend on $t_p$" },
            ],
            correct: "b",
            explanation: "Differentiation: the capacitor must hardly charge during the pulse, i.e. $\\tau = RC$ is much less than the pulse duration. For integration it is the opposite: $\\tau \\gg t_p$.",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "h(t) = g'(t), \\quad g(t) = \\int_0^t h(\\tau)\\,d\\tau", name: "Relationship between responses" },
    { tex: "u_2 = u_1(0)g(t) + \\int_0^t u_1'(\\tau)g(t-\\tau)\\,d\\tau", name: "Duhamel integral (1st form)" },
    { tex: "u_2 = \\int_0^t u_1(\\tau)h(t-\\tau)\\,d\\tau", name: "Superposition integral (convolution)" },
    { tex: "RC \\ll t_p \\Rightarrow u_2 \\approx RC\\frac{du_1}{dt}", name: "Differentiating circuit" },
    { tex: "RC \\gg t_p \\Rightarrow u_2 \\approx \\frac{1}{RC}\\int u_1\\,dt", name: "Integrating circuit" },
  ],
  quiz: [
    {
      id: "c2l01-q1",
      prompt: "The step response $g(t)$ is the response of a circuit to…",
      options: [
        { id: "a", text: "a δ-impulse" },
        { id: "b", text: "the unit step function 1(t) under zero initial conditions" },
        { id: "c", text: "a sinusoid" },
        { id: "d", text: "an arbitrary signal" },
      ],
      correct: "b",
      explanation: "g(t) is the response to 1(t), h(t) is the response to δ(t). Under zero initial conditions.",
    },
    {
      id: "c2l01-q2",
      prompt: "How are the step and impulse responses related?",
      options: [
        { id: "a", text: "$g = h'$" },
        { id: "b", text: "$h = g'$" },
        { id: "c", text: "$g = h^2$" },
        { id: "d", text: "they are not related" },
      ],
      correct: "b",
      explanation: "δ(t) = d1(t)/dt, therefore, by linearity, h(t) = dg/dt.",
    },
    {
      id: "c2l01-q3",
      prompt: "The Duhamel integral makes it possible to find…",
      options: [
        { id: "a", text: "the circuit response to an arbitrary signal, given the step response" },
        { id: "b", text: "only the DC component" },
        { id: "c", text: "the signal spectrum" },
        { id: "d", text: "the circuit resistance" },
      ],
      correct: "a",
      explanation: "It splits the input signal into steps and sums the responses to them (the superposition principle for a linear circuit).",
    },
    {
      id: "c2l01-q4",
      prompt: "The condition for an RC circuit to work as an integrating circuit:",
      options: [
        { id: "a", text: "$RC \\ll t_p$" },
        { id: "b", text: "$RC \\gg t_p$" },
        { id: "c", text: "$RC = 0$" },
        { id: "d", text: "$RC = t_p/2$" },
      ],
      correct: "b",
      explanation: "With a large time constant the capacitor accumulates charge slowly, and the voltage across it is proportional to the integral of the input voltage.",
    },
    {
      id: "c2l01-q5",
      prompt: "The output of a differentiating RC circuit is taken across…",
      options: [
        { id: "a", text: "the capacitor" },
        { id: "b", text: "the resistor" },
        { id: "c", text: "the source" },
        { id: "d", text: "ground" },
      ],
      correct: "b",
      explanation: "$u_R = iR = RC\\,du_C/dt \\approx RC\\,du_1/dt$ for a small τ. The integrating circuit is the opposite: the output is taken across the capacitor.",
    },
    {
      id: "c2l01-q6",
      prompt: "What is the response to a unit step if the impulse response is $h(t) = 5e^{-5t}$?",
      options: [
        { id: "a", text: "$1 - e^{-5t}$" },
        { id: "b", text: "$5e^{-5t}$" },
        { id: "c", text: "$e^{-5t}$" },
        { id: "d", text: "$25e^{-5t}$" },
      ],
      correct: "a",
      explanation: "g(t) = ∫₀ᵗ 5e^{−5τ}dτ = 1 − e^{−5t}. Check: g'(t) = 5e^{−5t} = h(t) ✓.",
    },
  ],
  summary: [
    "g(t) is the response to 1(t), h(t) is the response to δ(t); h = g'.",
    "The Duhamel integral gives the response to an arbitrary signal via g(t), the superposition integral via h(t).",
    "Calculation procedure: describe the signal → find g/h → write the integral for each segment → plot.",
    "Differentiating RC: output across R, $\\tau \\ll t_p$; integrating: output across C, $\\tau \\gg t_p$.",
  ],
};
