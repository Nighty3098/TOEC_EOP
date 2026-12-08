import type { Lecture } from "../../types";

export const lecture09: Lecture = {
  id: "c2-l09",
  course: 2,
  number: 9,
  title: "Equalizers",
  subtitle: "Linear distortions, undistorted transmission condition, amplitude and phase equalizers, bridge networks, equalizer synthesis",
  source: "2 курс/лекция 9 2 курс.pdf · 43 слайда",
  minutes: 40,
  goals: [
    "Distinguish amplitude, phase and nonlinear distortions",
    "Check the undistorted transmission condition and calculate the group delay time (GD)",
    "Understand the structure and operation of amplitude and phase equalizers",
    "Know the stages of amplitude equalizer synthesis",
  ],
  sections: [
    {
      id: "s1",
      title: "Signal distortions in a two-port network",
      blocks: [
        {
          type: "text",
          md: "Any signal transmission circuit is treated as a two-port network. Depending on its properties, the output signal is distorted compared with the input.",
        },
        {
          type: "text",
          md: "**Linear distortions** are caused by the reactive elements L and C: the output spectrum contains the same harmonics as the input, but with different amplitudes and phases.\n- **Amplitude distortions** (affect audio and video channels): a non-flat magnitude response.\n- **Phase distortions** (affect video channels): a nonlinear phase response.\n- **Nonlinear distortions** are caused by nonlinear elements: new harmonics appear in the spectrum.",
        },
        {
          type: "formula",
          tex: "u_2(t) = K\\,u_1(t - t_0)",
          caption: "Undistorted transmission condition in the time domain: a copy of the signal scaled by K and delayed by t₀.",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = K e^{-j\\omega t_0} \\;\\Rightarrow\\; |H| = K = const, \\quad \\varphi(\\omega) = -\\omega t_0",
          caption: "Complex transfer function of a distortionless circuit.",
        },
        {
          type: "formula",
          tex: "A(\\omega) = 20\\lg\\frac{1}{|H(j\\omega)|} = const, \\qquad \\tau_{gd}(\\omega) = -\\frac{d\\varphi}{d\\omega} = t_0 = const",
          caption: "The group delay time (GD) must be constant: all frequencies are delayed equally.",
        },
        {
          type: "text",
          md: "A two-port network introduces no amplitude distortions when its magnitude response is constant, and no phase distortions when its phase response is linear.",
        },
      ],
    },
    {
      id: "s2",
      title: "Equalizers: types",
      blocks: [
        {
          type: "text",
          md: "To satisfy the undistorted transmission condition, equalizers are used in circuits:",
        },
        {
          type: "text",
          md: "- **amplitude equalizers (AE)** equalize the attenuation versus frequency;\n- **phase equalizers (PE)** equalize the group delay;\n- **amplitude–phase equalizers (APE)** correct both.",
        },
      ],
    },
    {
      id: "s3",
      title: "Amplitude equalizers",
      blocks: [
        {
          type: "text",
          md: "**An amplitude equalizer** is a two-port network with a constant characteristic impedance operating in a matched mode. Its attenuation complements the attenuation of the distorting circuit up to a constant value over the operating frequency range. It is connected in cascade into the communication line.",
        },
        {
          type: "text",
          md: "Requirements on the amplitude equalizer:\n- the input impedance does not depend on frequency: $Z_{in}(\\omega) = const$;\n- the attenuation varies inversely to the attenuation of the distorting circuit: $A_{eq}(\\omega) = A - A_{circ}(\\omega)$, where $A \\ge \\max A_{circ}$.",
        },
        {
          type: "text",
          md: "The basic equalizer circuit is a **balanced bridge** with arms R₀ (constant resistance), a direct arm $Z_1$ (a one-port network) and a reverse arm $Z_2$ (the one-port network inverse to $Z_1$). At balance the bridge nodes can be opened or short-circuited.",
        },
        {
          type: "formula",
          tex: "Z_1 Z_2 = R_0^2 = const \\;\\Rightarrow\\; Z_{in} = R_0",
          caption: "Condition for a constant input impedance (duality of the arms).",
        },
        {
          type: "formula",
          tex: "A_{eq}(\\omega) = 20\\lg\\frac{1}{|K_{eq}(\\omega)|}",
          caption: "Attenuation of the equalizer. The direct arm determines the order of the equalizer (the number of reactive elements) and the character of the attenuation versus frequency.",
        },
        {
          type: "text",
          md: "**First-order section.** The direct arm $Z_1$ contains one reactive element (for example, $R$ and $L$ in series), and the reverse arm $Z_2$ is its dual. The attenuation grows with frequency: $A_{eq}(0) = 0$, $A_{eq}(\\omega \\to \\infty) = A_{eq\\,max} = 20\\lg(1/K)$.",
        },
        {
          type: "text",
          md: "**Second-order section.** The direct arm contains a parallel resonant circuit, the reverse arm a series (dual) one. The attenuation has the shape of a “hump” near the resonant frequency.",
        },
        {
          type: "keyIdea",
          title: "Stages of amplitude equalizer synthesis",
          md: "1) From the given (or measured) $A_{circ}(ω)$, determine the required attenuation $A_{eq}(ω) = A - A_{circ}(ω)$, $A = \\max A_{circ} + (1\\dots2)$ dB.\n2) Choose the circuit according to the character of the required dependence.\n3) Calculate the elements by the interpolation method.\n4) Check the accuracy: achieve an equiripple error $|A_{eq}(ω) - A_{circ}(ω)| \\le \\Delta A$.\n5) If the error is large: change the interpolation points, increase the order, or connect two equalizers in cascade.\n\nIf some element turns out negative, change the attenuation or the interpolation points.",
        },
        {
          type: "formula",
          tex: "C = \\frac{1}{\\omega_1 X_1(\\omega_1)}, \\qquad Z_2 = \\frac{R_0^2}{Z_1}",
          caption: "Example calculation: the impedance of the direct arm from the attenuation A₁ at the frequency ω₁, then the dual arm from the reversibility condition.",
        },
      ],
    },
    {
      id: "s4",
      title: "Phase equalizers",
      blocks: [
        {
          type: "text",
          md: "**A phase equalizer** is a linear two-port network with frequency-independent attenuation and input impedance, but with a frequency-dependent phase response.",
        },
        {
          type: "text",
          md: "Requirements: $Z_{in}(\\omega) = const$, $A_{eq}(\\omega) = const$, and the group delay $\\tau_{gd}(\\omega) = -d\\varphi/d\\omega$ is a function of frequency chosen so as to compensate the non-uniformity of the group delay of the real circuit up to a constant value.",
        },
        {
          type: "formula",
          tex: "Z_1 Z_2 = R_0^2, \\qquad \\text{bridge network of the phase equalizer}",
          caption: "$Z_1, Z_2$ are reactive one-port networks.",
        },
        {
          type: "text",
          md: "**First-order phase equalizer:** $Z_1 = j\\omega L$, $Z_2 = R_0^2/(j\\omega L)$.",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = \\frac{R_0 - j\\omega L}{R_0 + j\\omega L}, \\qquad |H| = 1",
        },
        {
          type: "formula",
          tex: "\\varphi(\\omega) = -2\\operatorname{arctg}(\\omega\\tau), \\qquad \\tau_{gd}(\\omega) = -\\frac{d\\varphi}{d\\omega} = \\frac{2\\tau}{1+(\\omega\\tau)^2}, \\quad \\tau = \\frac{L}{R_0}",
          caption: "The group delay is maximal at low frequencies (2τ) and decreases as the frequency grows.",
        },
        {
          type: "text",
          md: "The equalizer is designed so that its group delay complements the group delay of the circuit up to a constant value. As the order of the phase equalizer increases, its group delay approximates the required curve better and better.",
        },
        {
          type: "check",
          question: {
            id: "c2l09-check1",
            prompt: "How does a phase equalizer differ from an amplitude equalizer?",
            options: [
              { id: "a", text: "The phase equalizer does not change the magnitude response (|H| = const) but forms the required group delay; the amplitude equalizer equalizes the attenuation" },
              { id: "b", text: "The phase equalizer amplifies the signal" },
              { id: "c", text: "The amplitude equalizer changes the phase, the phase equalizer does not" },
              { id: "d", text: "Nothing, they are the same" },
            ],
            correct: "a",
            explanation: "The phase equalizer equalizes phase distortions (group delay) while keeping |H| and Z_in constant. The amplitude equalizer equalizes amplitude distortions (attenuation).",
          },
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "H(j\\omega) = Ke^{-j\\omega t_0}", name: "Undistorted transmission condition" },
    { tex: "\\tau_{gd} = -\\frac{d\\varphi}{d\\omega}", name: "Group delay time (GD)" },
    { tex: "A_{eq}(\\omega) = A - A_{circ}(\\omega)", name: "Required attenuation of the amplitude equalizer" },
    { tex: "Z_1Z_2 = R_0^2", name: "Constant input impedance" },
    { tex: "\\varphi_{PE} = -2\\operatorname{arctg}(\\omega\\tau)", name: "Phase of a first-order phase equalizer" },
    { tex: "\\tau_{gd} = \\frac{2\\tau}{1+(\\omega\\tau)^2}", name: "Group delay of a first-order phase equalizer" },
  ],
  quiz: [
    {
      id: "c2l09-q1",
      prompt: "Condition for undistorted signal transmission through a linear circuit:",
      options: [
        { id: "a", text: "$|H| = K = const$ and $\\varphi = -\\omega t_0$" },
        { id: "b", text: "$|H| = \\omega$ and $\\varphi = 0$" },
        { id: "c", text: "$\\varphi = \\omega^2$" },
        { id: "d", text: "$|H| = const$ and $\\varphi = const$" },
      ],
      correct: "a",
      explanation: "Constant magnitude response + linear phase response (constant group delay). Otherwise different frequencies are delayed differently and the signal shape is distorted.",
    },
    {
      id: "c2l09-q2",
      prompt: "The group delay time is defined as…",
      options: [
        { id: "a", text: "$d|H|/d\\omega$" },
        { id: "b", text: "$-d\\varphi/d\\omega$" },
        { id: "c", text: "$\\varphi/\\omega$" },
        { id: "d", text: "$dA/d\\omega$" },
      ],
      correct: "b",
      explanation: "Group delay time τ_gd = −dφ/dω. For a distortionless circuit it is constant and equal to t₀.",
    },
    {
      id: "c2l09-q3",
      prompt: "An amplitude equalizer is connected…",
      options: [
        { id: "a", text: "in cascade into the communication line, in a matched mode" },
        { id: "b", text: "in parallel with the load" },
        { id: "c", text: "instead of the source" },
        { id: "d", text: "only at the generator output" },
      ],
      correct: "a",
      explanation: "The amplitude equalizer operates in a matched mode with a constant characteristic impedance, in cascade with the distorting circuit, and its attenuation complements the attenuation of the circuit.",
    },
    {
      id: "c2l09-q4",
      prompt: "Condition for constant input impedance of a bridge equalizer:",
      options: [
        { id: "a", text: "$Z_1 = Z_2$" },
        { id: "b", text: "$Z_1Z_2 = R_0^2$" },
        { id: "c", text: "$Z_1 + Z_2 = R_0$" },
        { id: "d", text: "$Z_1/Z_2 = 1$" },
      ],
      correct: "b",
      explanation: "Dual arms with a product of R₀² give a constant input impedance R₀ at all frequencies.",
    },
    {
      id: "c2l09-q5",
      prompt: "Phase of a first-order phase equalizer:",
      options: [
        { id: "a", text: "$-2\\operatorname{arctg}(\\omega\\tau)$" },
        { id: "b", text: "$+\\omega\\tau$" },
        { id: "c", text: "$-\\omega^2\\tau$" },
        { id: "d", text: "$\\operatorname{arctg}(\\omega\\tau)$" },
      ],
      correct: "a",
      explanation: "φ(ω) = −2arctg(ωτ), τ = L/R₀. Then the group delay = 2τ/(1+(ωτ)²) > 0.",
    },
    {
      id: "c2l09-q6",
      prompt: "How do amplitude distortions differ from nonlinear ones?",
      options: [
        { id: "a", text: "amplitude distortions do not add new harmonics, while nonlinear ones do",
        },
        { id: "b", text: "amplitude distortions occur only in resistor circuits" },
        { id: "c", text: "nonlinear ones are always smaller" },
        { id: "d", text: "they do not differ" },
      ],
      correct: "a",
      explanation: "Linear distortions (amplitude/phase) change the amplitudes and phases of existing harmonics; nonlinear ones (due to nonlinear elements) create new harmonics.",
    },
  ],
  summary: [
    "Linear distortions: amplitude (magnitude response) and phase (phase response); nonlinear ones appear due to nonlinear elements.",
    "Undistorted transmission: |H| = K = const and φ = −ωt₀, i.e. group delay = const.",
    "The amplitude equalizer equalizes the attenuation: A_eq = A − A_circ, and has a constant Z_in (Z₁Z₂ = R₀²).",
    "The phase equalizer does not change |H| but forms the required group-delay dependence; for the first order φ = −2arctg(ωτ), group delay = 2τ/(1+(ωτ)²).",
    "Synthesis of the amplitude equalizer: required attenuation → circuit → interpolation → check of the equiripple accuracy.",
  ],
};
