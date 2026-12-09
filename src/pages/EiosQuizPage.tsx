import type { EiosTest } from "../content/types";
import { EiosRunner } from "../components/eios/EiosRunner";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";

export function EiosQuizPage({ test }: { test: EiosTest }) {
  const saveQuiz = useProgress((s) => s.saveQuiz);
  const { t } = useT();
  return (
    <EiosRunner
      test={test}
      backHref={href.eios}
      backLabel={t("eios.back")}
      lectureHref={href.lecture(test.lecture.course, test.lecture.number)}
      lectureLabel={t("eios.lecture", { n: test.lecture.number })}
      onFinish={(score, total) => saveQuiz(test.id, score, total)}
    />
  );
}
