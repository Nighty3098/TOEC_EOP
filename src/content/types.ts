/** Типы контента: лекции, блоки, тесты. */
import type { SchematicSpec } from "../schematics/types";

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
  /** Схема или график к вопросу (если нужен). */
  schematic?: SchematicSpec;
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

/* ===== Тесты EIOS (импорт из Moodle) ===== */

export interface EiosOption {
  id: string;
  /** HTML-фрагмент варианта (может содержать изображение или формулу). */
  html: string;
  /** Текст без разметки, если он нужен для выпадающих списков. */
  text?: string;
}

export interface EiosTextOption {
  id: string;
  text: string;
}

export interface EiosClozeBlank {
  id: string;
  correct: string;
  /** Собственные варианты пропуска (для gapselect). */
  options?: EiosTextOption[];
}

export interface EiosCloze {
  /** Общий банк слов для drag-and-drop пропусков. */
  bank?: EiosTextOption[];
  blanks: EiosClozeBlank[];
}

interface EiosQuestionBase {
  id: string;
  /** Номер вопроса в исходной попытке Moodle. */
  n: number;
  /** Ссылка на исходную попытку. */
  source: string;
  promptHtml: string;
}

export type EiosQuestion =
  | (EiosQuestionBase & {
      kind: "single";
      options: EiosOption[];
      correct: string;
    })
  | (EiosQuestionBase & {
      kind: "multi";
      options: EiosOption[];
      correctAll: string[];
    })
  | (EiosQuestionBase & {
      kind: "numeric";
      numeric: { answer: number; display: string; tolerance: number };
    })
  | (EiosQuestionBase & {
      kind: "match";
      match: {
        left: EiosOption[];
        right: EiosOption[];
        correct: Record<string, string>;
      };
    })
  | (EiosQuestionBase & {
      kind: "cloze";
      cloze: EiosCloze;
    })
  | (EiosQuestionBase & {
      kind: "order";
      order: { items: EiosOption[]; correct: string[] };
    });

export interface EiosTest {
  id: string;
  attempt: string;
  title: string;
  originalTitle: string;
  description: string;
  url: string;
  grade: number;
  maxGrade: number;
  /** Лекция местного курса, к которой относится тест. */
  lecture: { course: number; number: number };
  questions: EiosQuestion[];
}

export interface EiosBank {
  tests: EiosTest[];
}
