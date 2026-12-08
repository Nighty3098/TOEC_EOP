import type { Course, Lecture } from "../content/types";
import { QuizRunner } from "../components/quiz/QuizRunner";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";

export function QuizPage({ course, lecture }: { course: Course; lecture: Lecture }) {
  const saveQuiz = useProgress((s) => s.saveQuiz);
  const { t } = useT();
  return (
    <QuizRunner
      quizId={`${lecture.id}-quiz`}
      questions={lecture.quiz}
      kicker={`${course.title} · ${t("app.lecture", { n: lecture.number })}`}
      title={`${t("lecture.quizLink")}: ${lecture.title}`}
      backHref={href.lecture(course.id, lecture.number)}
      backLabel={t("quiz.backToLecture")}
      onFinish={(score, total) => saveQuiz(`${lecture.id}-quiz`, score, total)}
    />
  );
}
