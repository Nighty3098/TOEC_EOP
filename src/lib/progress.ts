import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "ru" | "en";

export interface QuizAttempt {
  score: number;
  total: number;
  at: number;
}

interface ProgressState {
  /** id лекции -> прочитанные секции */
  sections: Record<string, string[]>;
  /** id теста -> лучший результат */
  quiz: Record<string, QuizAttempt>;
  /** id вопроса-проверки -> выбранный вариант */
  checks: Record<string, string>;
  theme: "light" | "dark";
  lang: Lang;
  lastVisited?: string;
  markSection: (lectureId: string, sectionId: string) => void;
  saveQuiz: (quizId: string, score: number, total: number) => void;
  saveCheck: (checkId: string, optionId: string) => void;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
  reset: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      sections: {},
      quiz: {},
      checks: {},
      theme: "light",
      lang: "ru",
      markSection: (lectureId, sectionId) =>
        set((s) => {
          const cur = s.sections[lectureId] ?? [];
          if (cur.includes(sectionId)) return s;
          return {
            ...s,
            lastVisited: lectureId,
            sections: { ...s.sections, [lectureId]: [...cur, sectionId] },
          };
        }),
      saveQuiz: (quizId, score, total) =>
        set((s) => {
          const prev = s.quiz[quizId];
          const best = !prev || score / total > prev.score / prev.total ? { score, total, at: Date.now() } : prev;
          return { ...s, quiz: { ...s.quiz, [quizId]: best } };
        }),
      saveCheck: (checkId, optionId) =>
        set((s) => ({ ...s, checks: { ...s.checks, [checkId]: optionId } })),
      toggleTheme: () =>
        set((s) => {
          const theme = s.theme === "light" ? "dark" : "light";
          return { ...s, theme };
        }),
      setLang: (lang) => set((s) => ({ ...s, lang })),
      reset: () => set({ sections: {}, quiz: {}, checks: {} }),
    }),
    { name: "toec-progress-v1" },
  ),
);

export function lectureProgress(
  sections: Record<string, string[]>,
  lectureId: string,
  total: number,
): number {
  const done = sections[lectureId]?.length ?? 0;
  if (total === 0) return 0;
  return Math.min(1, done / total);
}
