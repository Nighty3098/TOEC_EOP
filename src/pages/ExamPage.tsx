import { useMemo } from "react";
import type { Course } from "../content/types";
import { QuizRunner } from "../components/quiz/QuizRunner";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";

/** Экзамен: случайная выборка вопросов из всех лекций курса. */
export function ExamPage({ course }: { course: Course }) {
  const saveQuiz = useProgress((s) => s.saveQuiz);
  const { t } = useT();
  const questions = useMemo(() => {
    const all = course.lectures.flatMap((l) => l.quiz);
    const shuffled = [...all].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(20, shuffled.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  return (
    <QuizRunner
      quizId={`course${course.id}-exam`}
      questions={questions}
      kicker={t("app.course", { n: course.id })}
      title={course.examTitle}
      backHref={href.course(course.id)}
      backLabel={t("quiz.backToCourse")}
      onFinish={(score, total) => saveQuiz(`course${course.id}-exam`, score, total)}
    />
  );
}
