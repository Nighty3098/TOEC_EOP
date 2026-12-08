import { useMemo } from "react";
import type { Lecture } from "../content/types";

export interface CourseMeta {
  id: 1 | 2;
  title: string;
  subtitle: string;
  examTitle: string;
  lectures: Lecture[];
}

export function countQuestions(lectures: Lecture[]): number {
  return lectures.reduce(
    (acc, l) =>
      acc +
      l.quiz.length +
      l.sections.reduce(
        (a, s) => a + s.blocks.filter((b) => b.type === "check").length,
        0,
      ),
    0,
  );
}

export function useLectureStats(lectures: Lecture[]) {
  return useMemo(() => countQuestions(lectures), [lectures]);
}
