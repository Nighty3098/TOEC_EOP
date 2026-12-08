import type { Lecture } from "../../types";

export const lecture02: Lecture = {
  id: "c2-l02",
  course: 2,
  number: 2,
  title: "Spectral method of electric circuit analysis",
  subtitle: "Complex transfer function and frequency characteristics, operational transfer function, Fourier series and transforms, theorems on spectra, distortionless transmission",
  source: "2 курс/Лекции 2-3.pdf · 89 слайдов",
  minutes: 60,
  goals: [
    "Construct the amplitude response, phase response and hodograph from a known complex transfer function",
    "Distinguish the spectra of periodic and non-periodic signals",
    "Use the main theorems on spectra",
    "Pass a signal through a circuit using the spectral method",
    "Understand the conditions for distortionless transmission and group delay",
  ],
  sections: [
    {
      id: "s1",
      title: "Frequency characteristics and complex transfer functions",
      blocks: [
        {
          type: "text",
          md: "**Frequency characteristic** is the dependence of some quantity on frequency. **Complex transfer function (CTF)** is the ratio of the complex amplitude of the response to the complex amplitude of the action:",
        },
        {
          type: "formula",
          tex: "H_u(j\\omega) = \\frac{\\dot U_{m2}}{\\dot U_{m1}}, \\qquad H_i(j\\omega) = \\frac{\\dot I_{m2}}{\\dot I_{m1}}, \\qquad H_Z = \\frac{\\dot U_{m2}}{\\dot I_{m1}}\\ [\\text{Ω}], \\qquad H_Y = \\frac{\\dot I_{m2}}{\\dot U_{m1}}\\ [\\text{S}]",
          caption: "Types of CTF: voltage transfer, current transfer, transfer impedance, transfer admittance.",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = |H(j\\omega)|\\,e^{j\\varphi(\\omega)}",
          caption: "Amplitude response: H(ω) = |H(jω)|; phase response: φ(ω) = arg H(jω).",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = \\frac{A+jB}{C+jD} \\;\\Rightarrow\\; |H| = \\frac{\\sqrt{A^2+B^2}}{\\sqrt{C^2+D^2}}, \\quad \\varphi = \\operatorname{arctg}\\frac{B}{A} - \\operatorname{arctg}\\frac{D}{C}",
        },
        {
          type: "text",
          md: "The **hodograph** of the CTF is the curve traced by the tip of the vector $H(j\\omega)$ in the complex plane as the frequency varies from 0 to ∞.",
        },
        {
          type: "text",
          md: "When $|H|$ varies over huge ranges, one plots the logarithmic amplitude response and the attenuation:",
        },
        {
          type: "formula",
          tex: "K = 20\\lg|H|\\ [\\text{dB}], \\qquad A = 20\\lg\\frac{1}{|H|}\\ [\\text{dB}] = \\ln\\frac{1}{|H|}\\ [\\text{Np}]",
          caption: "1 Np = 8.686 dB; 1 dB = 0.115 Np.",
        },
        {
          type: "text",
          md: "Qualitative construction of the amplitude response from characteristic points: the number of characteristic points = the number of reactive elements + 1. For each point (ω = 0, intermediate ω, ω → ∞) one draws the circuit: as ω → 0, L → short circuit, C → open circuit; as ω → ∞, the opposite; and calculates the CTF for this circuit.",
        },
      ],
    },
    {
      id: "s2",
      title: "Operational transfer function",
      blocks: [
        {
          type: "formula",
          tex: "H(p) = \\frac{U_2(p)}{U_1(p)}",
          caption: "The ratio of the Laplace images of the response and the action under zero initial conditions.",
        },
        {
          type: "text",
          md: "Forms of writing: fractional-rational $H(p) = \\frac{a_m p^m + \\dots + a_0}{b_n p^n + \\dots + b_0}$ or in terms of zeros and poles $H(p) = H_0\\frac{\\prod(p - p_{0i})}{\\prod(p - p_k)}$, where $p_{0i}$ are zeros and $p_k$ are poles.",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = H(p)\\Big|_{p=j\\omega}",
          caption: "The complex transfer function is obtained from the operational one by the formal substitution of p by jω.",
        },
        {
          type: "text",
          md: "Impulse response: $h(t)$ is the inverse Laplace transform of $H(p)$.",
        },
      ],
    },
    {
      id: "s3",
      title: "Spectra of periodic signals",
      blocks: [
        {
          type: "text",
          md: "A periodic signal $f(t) = f(t + kT)$ is expanded in a Fourier series. Trigonometric form:",
        },
        {
          type: "formula",
          tex: "f(t) = \\frac{A_0}{2} + \\sum_{n=1}^{\\infty} A_n\\cos(n\\omega_1 t + \\varphi_n), \\qquad \\omega_1 = \\frac{2\\pi}{T}",
        },
        {
          type: "formula",
          tex: "A_n = \\sqrt{a_n^2 + b_n^2}, \\qquad a_n = \\frac{2}{T}\\int_{-T/2}^{T/2} f(t)\\cos(n\\omega_1 t)\\,dt, \\quad b_n = \\frac{2}{T}\\int_{-T/2}^{T/2} f(t)\\sin(n\\omega_1 t)\\,dt",
        },
        {
          type: "text",
          md: "Complex form of the Fourier series:",
        },
        {
          type: "formula",
          tex: "f(t) = \\sum_{n=-\\infty}^{\\infty} \\dot A_n e^{jn\\omega_1 t}, \\qquad \\dot A_n = \\frac{1}{T}\\int_0^T f(t)e^{-jn\\omega_1 t}\\,dt",
        },
        {
          type: "text",
          md: "The set of amplitudes $A_n$ is the **amplitude spectrum** (V), the set of initial phases $\\varphi_n$ is the **phase spectrum** (rad/deg). The spectrum of a periodic signal is discrete: the spacing between harmonics is $\\omega_1 = 2\\pi/T$.",
        },
        {
          type: "text",
          md: "Simplest example: $f(t) = A\\cos(\\omega_0 t + \\varphi)$ in complex form contains two lines $\\pm\\omega_0$ with amplitudes $A/2$.",
        },
        {
          type: "sim",
          id: "fourier-square",
        },
      ],
    },
    {
      id: "s4",
      title: "Spectrum of a rectangular pulse train",
      blocks: [
        {
          type: "text",
          md: "A periodic pulse train of amplitude $U$, duration $\\tau$, period $T$. Duty factor $q = T/\\tau$.",
        },
        {
          type: "formula",
          tex: "A_n = \\frac{2U\\tau}{T}\\left|\\frac{\\sin(n\\pi\\tau/T)}{n\\pi\\tau/T}\\right|, \\qquad A_0 = \\frac{U\\tau}{T}",
          caption: "The envelope of the spectrum varies as sinc(x) = sin x / x.",
        },
        {
          type: "text",
          md: "Zeros of the envelope: $n\\pi\\tau/T = k\\pi$, that is $n = kq$ ($k = 1, 2, \\dots$) — the harmonics that are multiples of the duty factor are zero. Between two zeros there are $q-1$ harmonics. The shorter the pulse duration (the larger q), the wider the spectrum.",
        },
        {
          type: "check",
          question: {
            id: "c2l02-check1",
            prompt: "The duty factor of a pulse train is $q = 4$. At which harmonics does the spectrum envelope vanish?",
            options: [
              { id: "a", text: "at all even harmonics" },
              { id: "b", text: "at multiples of 4: 4, 8, 12…" },
              { id: "c", text: "only at the 1st" },
              { id: "d", text: "at multiples of π" },
            ],
            correct: "b",
            explanation: "Zeros at n = k·q = 4, 8, 12… Between them there are q−1 = 3 harmonics each. For a square wave (q=2) the even harmonics are precisely absent.",
          },
        },
      ],
    },
    {
      id: "s5",
      title: "Spectra of non-periodic signals",
      blocks: [
        {
          type: "text",
          md: "Increasing the period T makes the spectral lines denser and their amplitudes smaller. As $T \\to \\infty$ the periodic train becomes a single pulse, and the Fourier series becomes the Fourier integral: the spectrum becomes continuous.",
        },
        {
          type: "formula",
          tex: "F(j\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}\\,dt \\qquad \\text{(direct Fourier transform)}",
          caption: "Spectral density of the signal [V·s].",
        },
        {
          type: "formula",
          tex: "f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(j\\omega)e^{j\\omega t}\\,d\\omega \\qquad \\text{(inverse)}",
        },
        {
          type: "formula",
          tex: "F(j\\omega) = |F(j\\omega)|e^{j\\varphi(\\omega)}",
          caption: "Amplitude spectrum (an even function) and phase spectrum (odd).",
        },
        {
          type: "text",
          md: "Main properties: $F(0) = \\int f(t)dt$ (the area of the signal); for an even signal the spectrum is real and even; for an odd one it is imaginary.",
        },
        {
          type: "formula",
          tex: "F(j\\omega) = U\\tau\\,\\frac{\\sin(\\omega\\tau/2)}{\\omega\\tau/2}e^{-j\\omega\\tau/2}",
          caption: "Spectrum of a rectangular pulse: magnitude Uτ|sinc|, zeros at ω = 2πk/τ.",
        },
        {
          type: "text",
          md: "Relation to the Laplace transform: $p = c + j\\omega$; for $c = 0$, $p = j\\omega$ and $F(j\\omega) = F(p)|_{p=j\\omega}$ (if the signal satisfies the conditions).",
        },
        {
          type: "sim",
          id: "filter-response",
        },
      ],
    },
    {
      id: "s6",
      title: "Theorems on spectra",
      blocks: [
        {
          type: "table",
          head: ["Theorem", "Formula", "Meaning"],
          rows: [
            ["Linearity", "$\\sum A_k f_k(t) \\leftrightarrow \\sum A_k F_k(j\\omega)$", "spectrum of a sum = sum of spectra"],
            ["Time delay", "$f(t-t_0) \\leftrightarrow F(j\\omega)e^{-j\\omega t_0}$", "the amplitude spectrum does not change, the phase shifts"],
            ["Differentiation", "$f'(t) \\leftrightarrow j\\omega F(j\\omega) - f(0)$", "amplifies high frequencies"],
            ["Integration", "$\\int_0^t f\\,dt \\leftrightarrow \\frac{F(j\\omega)}{j\\omega} + \\frac{f^{(-1)}(0)}{j\\omega}$", "attenuates high frequencies"],
            ["Frequency shift", "$f(t)e^{j\\omega_0 t} \\leftrightarrow F(j(\\omega-\\omega_0))$", "spectrum shift (modulation)"],
            ["Scaling", "$f(at) \\leftrightarrow \\frac{1}{a}F\\left(j\\frac{\\omega}{a}\\right)$", "shorter pulse → wider spectrum"],
            ["Convolution", "$\\int f_1(\\tau)f_2(t-\\tau)d\\tau \\leftrightarrow F_1(j\\omega)F_2(j\\omega)$", "convolution ↔ product"],
            ["Parseval", "$\\int f^2(t)\\,dt = \\frac{1}{2\\pi}\\int |F(j\\omega)|^2\\,d\\omega$", "energy is conserved"],
          ],
        },
        {
          type: "text",
          md: "The quantity $|F(j\\omega)|^2$ is called the **energy spectral density** (energy spectrum): it shows what fraction of the energy falls on the band $d\\omega$ around the frequency $\\omega$. The passband of a communication channel is chosen using Parseval's equality: for example, to transmit 90% of the energy of a rectangular pulse it is sufficient to have its main lobe $0 \\dots 2\\pi/\\tau$.",
        },
        {
          type: "keyIdea",
          title: "Scaling: the main consequence",
          md: "The shorter a signal is in time, the wider its spectrum, and vice versa. One cannot obtain both a short pulse and a narrow spectrum at the same time — this is a fundamental limitation.",
        },
      ],
    },
    {
      id: "s7",
      title: "Spectral method of circuit analysis",
      blocks: [
        {
          type: "text",
          md: "Algorithm:\n- Determine the spectral density of the input signal $F_1(j\\omega)$.\n- Determine the CTF of the circuit $H(j\\omega)$ (by representing the circuit through complex impedances).\n- Find the output spectrum: $F_2(j\\omega) = F_1(j\\omega)H(j\\omega)$.\n- Obtain $f_2(t)$ by the inverse Fourier transform.\n- Plot the graphs.",
        },
        {
          type: "formula",
          tex: "F_2(j\\omega) = F_1(j\\omega)\\,H(j\\omega)",
          caption: "Output spectrum = input spectrum × transfer function.",
        },
        {
          type: "example",
          title: "Example of a spectral calculation",
          md: "A rectangular pulse is applied to the input of an RC circuit. Find the spectrum of the output voltage.",
          solution:
            "$F_1(j\\omega) = U\\tau\\,\\frac{\\sin(\\omega\\tau/2)}{\\omega\\tau/2}e^{-j\\omega\\tau/2}$; $H(j\\omega) = \\frac{1}{1+j\\omega RC}$; $F_2 = F_1 H = \\frac{U\\tau}{1+j\\omega RC}\\cdot\\frac{\\sin(\\omega\\tau/2)}{\\omega\\tau/2}e^{-j\\omega\\tau/2}$. Next comes the inverse transform from tables or via the integral.",
        },
      ],
    },
    {
      id: "s8",
      title: "Conditions for distortionless signal transmission",
      blocks: [
        {
          type: "text",
          md: "In order for the signal at the output of a two-port network to be a copy of the input (with a scale factor and a delay), one needs $u_2(t) = K\\,u_1(t - t_0)$.",
        },
        {
          type: "formula",
          tex: "H(j\\omega) = K e^{-j\\omega t_0}",
          caption: "Constant amplitude response and linear phase response are the condition for distortionless transmission.",
        },
        {
          type: "formula",
          tex: "|H(j\\omega)| = K = const, \\qquad \\varphi(\\omega) = -\\omega t_0, \\qquad \\tau_{gd} = -\\frac{d\\varphi}{d\\omega} = t_0 = const",
          caption: "The group delay time (GD) must be constant.",
        },
        {
          type: "text",
          md: "In circuits with reactive elements these conditions can be met only in a limited frequency range $(\\omega_1, \\omega_2)$. If the spectrum of the signal is wider than this range, linear frequency distortions arise (amplitude and phase). It is precisely to compensate for them that equalizers (correcting networks) are used (Lecture 9).",
        },
      ],
    },
  ],
  keyFormulas: [
    { tex: "H(j\\omega) = |H|e^{j\\varphi}", name: "CTF, amplitude and phase responses" },
    { tex: "A = 20\\lg\\frac{1}{|H|}\\ \\text{dB} = \\ln\\frac{1}{|H|}\\ \\text{Np}", name: "Attenuation" },
    { tex: "f(t) = \\sum \\dot A_n e^{jn\\omega_1 t}, \\quad \\omega_1 = \\frac{2\\pi}{T}", name: "Fourier series (complex form)" },
    { tex: "F(j\\omega) = \\int f(t)e^{-j\\omega t}dt", name: "Fourier transform" },
    { tex: "f(at) \\leftrightarrow \\frac{1}{a}F\\left(j\\frac{\\omega}{a}\\right)", name: "Scaling theorem" },
    { tex: "F_2 = F_1 \\cdot H", name: "Spectral method of analysis" },
    { tex: "|H| = K = const, \\quad \\varphi = -\\omega t_0", name: "Condition for distortionless transmission" },
  ],
  quiz: [
    {
      id: "c2l02-q1",
      prompt: "The amplitude response of a circuit is…",
      options: [
        { id: "a", text: "the argument of the CTF" },
        { id: "b", text: "the magnitude of the CTF" },
        { id: "c", text: "the real part of the CTF" },
        { id: "d", text: "the reciprocal of the CTF" },
      ],
      correct: "b",
      explanation: "Amplitude response = |H(jω)|, phase response = arg H(jω). Separately they are often plotted on a logarithmic scale.",
    },
    {
      id: "c2l02-q2",
      prompt: "What is the spacing between adjacent harmonics of a periodic signal with period $T$?",
      options: [
        { id: "a", text: "$2\\pi T$" },
        { id: "b", text: "$2\\pi/T$" },
        { id: "c", text: "$T/2\\pi$" },
        { id: "d", text: "$1$" },
      ],
      correct: "b",
      explanation: "The spectrum of a periodic signal is discrete with a frequency step ω₁ = 2π/T (in hertz f₁ = 1/T).",
    },
    {
      id: "c2l02-q3",
      prompt: "How does the amplitude spectrum change when the signal is delayed by $t_0$?",
      options: [
        { id: "a", text: "it increases by a factor of $t_0$" },
        { id: "b", text: "it does not change; only the phase spectrum changes" },
        { id: "c", text: "it halves" },
        { id: "d", text: "it shifts in frequency" },
      ],
      correct: "b",
      explanation: "Time-delay theorem: F(jω)e^(−jωt₀). The magnitude does not change; the phase acquires a linear increment −ωt₀.",
    },
    {
      id: "c2l02-q4",
      prompt: "The spectral density at zero frequency $F(0)$ is equal to…",
      options: [
        { id: "a", text: "the peak value of the signal" },
        { id: "b", text: "the area under the signal $\\int f(t)dt$" },
        { id: "c", text: "the energy of the signal" },
        { id: "d", text: "the duration of the signal" },
      ],
      correct: "b",
      explanation: "F(0) = ∫ f(t)e⁰dt = ∫ f(t)dt. Therefore the DC component of the spectrum is related to the area of the signal.",
    },
    {
      id: "c2l02-q5",
      prompt: "Which condition is the condition for distortionless transmission?",
      options: [
        { id: "a", text: "$|H| = const$ and $\\varphi = -\\omega t_0$" },
        { id: "b", text: "$|H| = \\omega$ and $\\varphi = 0$" },
        { id: "c", text: "$H = 1$ at one frequency" },
        { id: "d", text: "$\\tau_{gd} \\ne const$" },
      ],
      correct: "a",
      explanation: "A constant amplitude response (all frequencies are transmitted equally) and a linear phase response (the same delay for all frequencies) are needed — then the waveform is not distorted.",
    },
    {
      id: "c2l02-q6",
      prompt: "1 Np is approximately equal to…",
      options: [
        { id: "a", text: "8.686 dB" },
        { id: "b", text: "0.115 dB" },
        { id: "c", text: "3 dB" },
        { id: "d", text: "20 dB" },
      ],
      correct: "a",
      explanation: "1 Np = ln(10)/2 Np? More precisely: 1 Np = 8.686 dB, and 1 dB = 0.115 Np. The decibel is based on lg, the neper on ln.",
    },
    {
      id: "c2l02-q7",
      prompt: "How does the spectrum of a pulse change if its duration is halved (keeping the amplitude)?",
      options: [
        { id: "a", text: "the spectrum narrows by half" },
        { id: "b", text: "the spectrum doubles in width" },
        { id: "c", text: "it does not change" },
        { id: "d", text: "it shifts in frequency" },
      ],
      correct: "b",
      explanation: "By the scaling theorem: f(2t) ↔ F(jω/2)/2, that is, the zeros of the envelope spread apart by a factor of 2. Shorter pulse → wider spectrum.",
    },
  ],
  summary: [
    "CTF H(jω) = |H|e^{jφ}: the magnitude is the amplitude response, the argument is the phase response; the hodograph is the trajectory of H(jω) as ω goes from 0 to ∞.",
    "A = 20lg(1/|H|) dB = ln(1/|H|) Np; 1 Np ≈ 8.69 dB.",
    "Periodic signal → discrete Fourier series with step ω₁ = 2π/T; non-periodic → continuous spectrum F(jω).",
    "The envelope of the spectrum of a pulse train is sinc; the zeros are multiples of the duty factor.",
    "Theorems: delay changes only the phase, scaling relates the duration and the width of the spectrum, Parseval conserves energy.",
    "Output by the spectral method: F₂ = F₁·H.",
    "Distortionless transmission: constant amplitude response and linear phase response (constant group delay).",
  ],
};
