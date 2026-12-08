import type { GlossaryTerm } from "./glossary";

/** English translation of the glossary, faithful to the Russian original. */
export const glossaryEn: GlossaryTerm[] = [
  {
    term: "Electric circuit",
    definition: "A set of devices intended for the flow of electric current, considered as a single whole.",
  },
  { term: "Branch", definition: "A section of a circuit between two nodes, through which the same current flows." },
  { term: "Node", definition: "A point where three or more branches of a circuit meet." },
  { term: "Loop", definition: "A closed path along branches of a circuit. An independent loop contains at least one branch that is not part of the other loops." },
  {
    term: "EMF source (ideal voltage source)",
    notation: "E",
    definition: "An ideal two-terminal element whose terminal voltage does not depend on the current through it. A real EMF source has a series internal resistance $R_g$ ($R_g$).",
  },
  {
    term: "Current source",
    notation: "J",
    definition: "An ideal two-terminal element whose current does not depend on the voltage across its terminals. A real current source has a parallel internal resistance.",
  },
  {
    term: "Voltage–current characteristic",
    notation: "V-I curve",
    definition: "The dependence of the current through an element on the applied voltage, $i = F(u)$. For a linear resistor it is a straight line given by Ohm's law.",
  },
  {
    term: "Resistance",
    notation: "R",
    definition: "A parameter of a resistive element describing the irreversible conversion of electrical energy into heat and other forms: $R = u/i$, measured in ohms (Ω = V/A).",
  },
  {
    term: "Conductance",
    notation: "G",
    definition: "The reciprocal of resistance: $G = 1/R$, measured in siemens (S).",
  },
  {
    term: "Inductance",
    notation: "L",
    definition: "An idealized element that stores magnetic-field energy: $\\Psi = Li$, $u_L = L\\,di/dt$. Measured in henries (H).",
  },
  {
    term: "Capacitance",
    notation: "C",
    definition: "An idealized element that stores electric-field energy: $q = Cu$, $i = C\\,du/dt$. Measured in farads (F).",
  },
  {
    term: "EMF",
    notation: "E",
    definition: "Electromotive force: the work done by external forces to move a unit positive charge inside a source, measured in volts.",
  },
  {
    term: "RMS value",
    notation: "I, U",
    definition: "The root-mean-square value over a period: the direct current that releases the same amount of heat across a resistance. For a sinusoid $I = I_m/\\sqrt{2} \\approx 0{,}707 I_m$. This is what instruments read.",
  },
  {
    term: "Amplitude",
    notation: "I_m, U_m",
    definition: "The maximum instantaneous value of a harmonic signal.",
  },
  {
    term: "Initial phase",
    notation: "ψ",
    definition: "The phase of a harmonic signal at $t = 0$: $u(t) = U_m\\sin(\\omega t + \\psi_u)$. Measured in radians or degrees.",
  },
  {
    term: "Complex impedance",
    notation: "Z",
    definition: "The ratio of the complex amplitudes of voltage and current: $Z = R + jX$, where $X = X_L - X_C$ is the reactance; $|Z| = \\sqrt{R^2 + X^2}$.",
  },
  {
    term: "Reactance",
    notation: "X",
    definition: "$X = X_L - X_C$, where $X_L = \\omega L$ (inductive) and $X_C = 1/(\\omega C)$ (capacitive). For X > 0 the circuit is inductive, for X < 0 capacitive.",
  },
  {
    term: "Series resonance (voltage resonance)",
    definition: "A mode of a series RLC circuit in which $X_L = X_C$: the current is in phase with the voltage, the input impedance is minimal and equal to R, and the voltages across L and C are Q times the input voltage.",
  },
  {
    term: "Parallel resonance (current resonance)",
    definition: "A mode of a parallel circuit in which the currents through L and C are equal in magnitude and opposite in phase, and the total current is minimal (resonance in a parallel circuit).",
  },
  {
    term: "Characteristic impedance",
    notation: "ρ",
    definition: "The surge impedance of a resonant circuit: $\\rho = \\sqrt{L/C}$, measured in ohms.",
  },
  {
    term: "Quality factor",
    notation: "Q",
    definition: "For a series circuit $Q = \\rho/R$, for a parallel circuit $Q = R/\\rho$. It shows how many times the voltage (current) across the reactive elements at resonance exceeds the input value, and how many times narrower the bandwidth is.",
  },
  {
    term: "Bandwidth",
    notation: "Δω, Δf",
    definition: "The frequency range within which the amplitude drops by no more than a factor of √2 (the −3 dB level): $\\Delta f = f_0/Q$.",
  },
  {
    term: "Transient process",
    definition: "An operating mode of a circuit that arises during the transition from one steady state to another after switching.",
  },
  {
    term: "Switching (commutation)",
    definition: "Any change in circuit parameters (closing, opening, changeover) that causes a transient process.",
  },
  {
    term: "Switching laws",
    definition: "1) The current through an inductance cannot change abruptly: $i_L(0_-) = i_L(0_+)$ (for finite voltage). 2) The voltage across a capacitance cannot change abruptly: $u_C(0_-) = u_C(0_+)$ (for finite current).",
  },
  {
    term: "Forced and free components",
    definition: "The solution of a transient: $x(t) = x_{forced}(t) + x_{free}(t)$; the forced part is determined by the external excitation in steady state, the free part by the circuit's own processes (it decays in a stable circuit).",
  },
  {
    term: "Laplace transform",
    definition: "The integral transform $F(p) = \\int_0^\\infty f(t)e^{-pt}dt$, which turns differential equations into algebraic ones. Used in the operational method of transient analysis.",
  },
  {
    term: "Operational method",
    definition: "Transient analysis via the Laplace transform: an equivalent circuit in operator form, the image of the response, and the return to the original (tables, expansion theorem).",
  },
  {
    term: "Transfer function",
    notation: "H(p)",
    definition: "The ratio of the image of the response to the image of the excitation under zero initial conditions.",
  },
  {
    term: "Complex transfer function",
    definition: "$H(j\\omega)$: the ratio of the complex amplitudes of the response and the excitation. Its magnitude is the amplitude response, its argument the phase response.",
  },
  {
    term: "Amplitude response",
    definition: "Amplitude–frequency characteristic: the dependence of the magnitude of the transfer coefficient on frequency $|H(j\\omega)|$.",
  },
  {
    term: "Phase response",
    definition: "Phase–frequency characteristic: the dependence of the argument of the transfer coefficient on frequency $\\varphi(\\omega) = \\arg H(j\\omega)$.",
  },
  {
    term: "Hodograph",
    definition: "The curve traced by the tip of the vector $H(j\\omega)$ in the complex plane as the frequency varies from 0 to ∞.",
  },
  {
    term: "Step response",
    notation: "g(t)",
    definition: "The response of a circuit to a unit step 1(t) under zero initial conditions.",
  },
  {
    term: "Impulse response",
    notation: "h(t)",
    definition: "The response of a circuit to a δ-impulse under zero initial conditions. Related to the step response: $h(t) = g'(t)$ (if g(0) = 0).",
  },
  {
    term: "Duhamel integral",
    definition: "A way to find the response of a circuit to an arbitrary signal $u(t)$ using the step response: $u_2(t) = u_1(0)g(t) + \\int_0^t g(t-\\tau)\\,u_1'(\\tau)\\,d\\tau$ (one of the forms).",
  },
  {
    term: "Superposition (convolution) integral",
    definition: "The response of a circuit as the convolution of the input signal with the impulse response: $u_2(t) = \\int_0^t h(t-\\tau)\\,u_1(\\tau)\\,d\\tau$.",
  },
  {
    term: "Spectrum",
    definition: "The set of amplitudes (and phases) of the harmonic components of a signal. The spectrum of a periodic signal is discrete, that of a non-periodic signal continuous.",
  },
  {
    term: "Spectral density",
    notation: "F(jω)",
    definition: "The Fourier transform of a non-periodic signal: $F(j\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}dt$. Its magnitude is the amplitude spectrum, its argument the phase spectrum.",
  },
  {
    term: "Parseval's theorem",
    definition: "The energy of a signal is the same in the time and frequency domains: $\\int |f(t)|^2 dt = \\frac{1}{2\\pi}\\int |F(j\\omega)|^2 d\\omega$.",
  },
  {
    term: "One-port network",
    notation: "1P",
    definition: "An electric circuit of any complexity with two terminals for connection to a source or another circuit. The main characteristic of a reactive one-port is its input impedance $Z(j\\omega)$.",
  },
  {
    term: "Two-port network",
    notation: "2P",
    definition: "A circuit with two pairs of terminals (input and output) through which pairwise equal currents flow. Described by matrices of A, Z, Y, H, F parameters.",
  },
  {
    term: "A-parameters",
    definition: "Basic two-port parameters in the transmission equations: $U_1 = A_{11}U_2 + A_{12}I_2$, $I_1 = A_{21}U_2 + A_{22}I_2$. For a reciprocal two-port $\\det A = 1$.",
  },
  {
    term: "Characteristic impedance of a two-port",
    notation: "Zc",
    definition: "The impedance at which the two-port operates in the matched mode: $Z_{c1} = \\sqrt{Z_{oc1} Z_{sc1}}$, $Z_{c2} = \\sqrt{Z_{oc2} Z_{sc2}}$.",
  },
  {
    term: "Operating attenuation",
    notation: "Ar",
    definition: "The reduction of the total power at the output of a two-port relative to the maximum power the source could deliver to a matched load: $A_{op} = 10\\lg(P_{max}/P_2)$, dB.",
  },
  {
    term: "Nonlinear element",
    notation: "NE",
    definition: "An element whose parameters depend on current or voltage (diodes, transistors, vacuum tubes, thyristors and other semiconductor devices). Ohm's law and superposition do not hold for an NE.",
  },
  {
    term: "Static resistance",
    definition: "The DC resistance of an NE at an operating point: $R_{static} = U_0/I_0$.",
  },
  {
    term: "Differential resistance",
    definition: "The resistance of an NE to a small-amplitude AC signal: $r_{diff} = \\Delta u/\\Delta i = du/di$ at the operating point.",
  },
  {
    term: "Approximation of the V-I characteristic",
    definition: "Representing the characteristic of an NE by an analytic function: a polynomial, a piecewise-linear function, an exponential, a hyperbolic tangent.",
  },
  {
    term: "Conduction angle",
    notation: "θ",
    definition: "The part of a half-cycle (in degrees/radians) during which current flows in the NE: $\\cos\\theta = (U_0 - U_{cut})/U_m$.",
  },
  {
    term: "Berg coefficients",
    notation: "γ₀, γ₁, …",
    definition: "Normalized DC component and harmonic amplitudes of the NE current pulse: $I_k = I_{max}\\,\\gamma_k(\\theta)$.",
  },
  {
    term: "Operational amplifier",
    notation: "Op-amp",
    definition: "An amplifier with very high gain, a differential input and low output resistance. Ideal op-amp: $K\\to\\infty$, $R_{in}\\to\\infty$, $R_{out}\\to 0$.",
  },
  {
    term: "Feedback",
    notation: "FB",
    definition: "Feeding part of the output signal back to the input of a circuit. Negative feedback (NFB) reduces the amplified signal and stabilizes parameters; positive feedback (PFB) leads to amplitude growth and self-oscillation.",
  },
  {
    term: "Oscillator (autogenerator)",
    notation: "AG",
    definition: "A circuit with a dependent source and positive feedback in which sustained oscillations arise without an external periodic drive. Conditions: phase balance φ_amp + φ_fb = 2πk and amplitude balance |K_amp·K_fb| = 1.",
  },
  {
    term: "Electric filter",
    definition: "A two-port that passes spectral components in a given frequency band and suppresses them outside it. By band position: low-pass, high-pass, band-pass, band-stop.",
  },
  {
    term: "Butterworth filter",
    definition: "A filter with a maximally flat magnitude response in the passband: $|H|^2 = 1/(1+\\Omega^{2n})$, where n is the order.",
  },
  {
    term: "Chebyshev filter",
    definition: "A filter with equal-ripple passband behaviour and the steepest roll-off for a given order: $|H|^2 = 1/(1+\\varepsilon^2 T_n^2(\\Omega))$.",
  },
  {
    term: "Group delay",
    notation: "τgr",
    definition: "Group delay time: $\\tau_{gd} = -d\\varphi/d\\omega$. For distortion-free transmission it must be constant over the whole frequency band of the signal.",
  },
  {
    term: "Equalizer (correcting network)",
    definition: "A two-port that compensates the linear (amplitude or phase) distortions introduced by a communication line. An amplitude equalizer flattens attenuation, a phase equalizer corrects the group delay.",
  },
];
