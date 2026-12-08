/** Типы контента: лекции, блоки, тесты. */

export type SimId =
  | "dc-lab"
  | "ohm-lab"
  | "ac-phasor"
  | "rlc-series"
  | "resonance"
  | "transient-rc"
  | "transient-rlc"
  | "spectrum"
  | "fourier-square"
  | "filter-response"
  | "butterworth-chebyshev"
  | "two-port"
  | "opamp"
  | "nonlinear"
  | "mutual-inductance"
  | "laplace-poles"
  | "oscillator";

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  /** Варианты ответа. Текст может содержать $...$ формулы. */
  options: QuizOption[];
  /** id правильного варианта. */
  correct: string;
  /** Объяснение, показывается после ответа. */
  explanation: string;
  /** Короткая подсказка. */
  hint?: string;
}

export type Block =
  | { type: "text"; md: string }
  | { type: "formula"; tex: string; caption?: string }
  | { type: "keyIdea"; title?: string; md: string }
  | { type: "warning"; title?: string; md: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "example"; title: string; md: string; solution?: string }
  | { type: "sim"; id: SimId; title?: string }
  | { type: "check"; question: QuizQuestion }
  | { type: "figure"; title: string; caption?: string; svg: string };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface FormulaRef {
  tex: string;
  name: string;
  where?: string;
}

export interface Lecture {
  id: string;
  course: 1 | 2;
  number: number;
  title: string;
  subtitle: string;
  /** Исходный файл с материалом. */
  source: string;
  /** Часы на изучение (оценка). */
  minutes: number;
  goals: string[];
  sections: Section[];
  keyFormulas: FormulaRef[];
  quiz: QuizQuestion[];
  summary: string[];
}

export interface Course {
  id: 1 | 2;
  title: string;
  subtitle: string;
  examTitle: string;
  lectures: Lecture[];
}
