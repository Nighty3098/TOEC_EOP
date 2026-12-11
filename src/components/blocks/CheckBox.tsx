import { useState } from "react";
import type { QuizQuestion } from "../../content/types";
import { Md } from "../ui/Md";
import { Icon } from "../ui/Icon";
import { useT } from "../../i18n/ui";
import { useProgress } from "../../lib/progress";
import { track } from "../../lib/telemetry";
import { QuestionSchematic } from "../../schematics/QuestionSchematic";

/** Мини-проверка внутри лекции с мгновенной обратной связью. */
export function CheckBox({ question }: { question: QuizQuestion }) {
  const checks = useProgress((s) => s.checks);
  const saveCheck = useProgress((s) => s.saveCheck);
  const { lang, t } = useT();
  const answered = checks[question.id];
  const [showHint, setShowHint] = useState(false);

  const isCorrect = answered === question.correct;

  return (
    <div className="check-box">
      <div className="check-label">{t("check.label")}</div>
      <div className="q-prompt">
        <Md text={question.prompt} />
      </div>
      <QuestionSchematic id={question.id} spec={question.schematic} />
      <div className="check-opts">
        {question.options.map((opt, i) => {
          const cls = !answered
            ? "check-opt"
            : opt.id === question.correct
              ? "check-opt correct disabled"
              : opt.id === answered
                ? "check-opt wrong disabled"
                : "check-opt disabled";
          return (
            <button
              key={opt.id}
              className={cls}
              onClick={() => {
                if (answered) return;
                saveCheck(question.id, opt.id);
                track("check_answer", {
                  check: question.id,
                  answer: opt.id,
                  correct: opt.id === question.correct,
                });
              }}
            >
              <span className="opt-marker">{(lang === "ru" ? "АБВГДЕ" : "ABCDEF")[i]}.</span>
              <span>
                <Md text={opt.text} />
              </span>
            </button>
          );
        })}
      </div>
      {!answered && question.hint && (
        <div style={{ marginTop: 9 }}>
          {showHint ? (
            <div className="small muted">
              <Icon name="bulb" /> {question.hint}
            </div>
          ) : (
            <button
              className="btn ghost sm"
              onClick={() => {
                setShowHint(true);
                track("check_hint", { check: question.id });
              }}
            >
              {t("check.hint")}
            </button>
          )}
        </div>
      )}
      {answered && (
        <div className="check-explain">
          <strong style={{ color: isCorrect ? "var(--green)" : "var(--red)" }}>
            {isCorrect ? t("check.correct") : t("check.wrong")}
          </strong>
          <Md text={question.explanation} />
        </div>
      )}
    </div>
  );
}
