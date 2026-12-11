import { useMemo, useState } from "react";
import type { QuizQuestion } from "../../content/types";
import { Icon } from "../ui/Icon";
import { Md } from "../ui/Md";
import { useT } from "../../i18n/ui";
import { track } from "../../lib/telemetry";
import { QuestionSchematic } from "../../schematics/QuestionSchematic";

interface QuizRunnerProps {
  quizId: string;
  questions: QuizQuestion[];
  onFinish?: (score: number, total: number) => void;
  backHref: string;
  backLabel: string;
  kicker?: string;
  title?: string;
}

export function QuizRunner({ quizId, questions, onFinish, backHref, backLabel, kicker, title }: QuizRunnerProps) {
  const { lang, t } = useT();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const q = questions[index];
  const answered = q ? answers[q.id] : undefined;
  const score = useMemo(() => questions.filter((qq) => answers[qq.id] === qq.correct).length, [answers, questions]);

  const choose = (opt: string) => {
    if (answered) return;
    setAnswers((a) => ({ ...a, [q.id]: opt }));
    track("quiz_answer", {
      quiz: quizId,
      question: q.id,
      answer: opt,
      correct: opt === q.correct,
      index: index + 1,
      total: questions.length,
    });
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
      track("quiz_finish", {
        quiz: quizId,
        score,
        total: questions.length,
        percent: Math.round((score / questions.length) * 100),
        attempt: attempt + 1,
      });
      onFinish?.(score, questions.length);
    }
  };

  const restart = () => {
    track("quiz_restart", { quiz: quizId, attempt: attempt + 1 });
    setAnswers({});
    setIndex(0);
    setFinished(false);
    setAttempt((a) => a + 1);
  };

  if (questions.length === 0) {
    return (
      <div className="empty-note">
        {t("quiz.empty")}
        <div style={{ marginTop: 12 }}>
          <a className="btn" href={backHref}>
            {backLabel}
          </a>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const R = 62;
    const CIRC = 2 * Math.PI * R;
    return (
      <div className="quiz-shell">
        <div className="card quiz-result">
          <div className="score-ring">
            <svg viewBox="0 0 150 150">
              <circle className="ring-bg" cx={75} cy={75} r={R} />
              <circle className="ring-val" cx={75} cy={75} r={R} strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - score / questions.length)} />
            </svg>
            <div className="ring-label">{pct}%</div>
          </div>
          <h2 style={{ fontSize: 23 }}>{t("quiz.score", { score, total: questions.length })}</h2>
          <p className="muted" style={{ margin: "8px 0 20px" }}>
            {pct >= 90 ? t("quiz.perfect") : pct >= 70 ? t("quiz.good") : t("quiz.bad")}
          </p>
          <div style={{ display: "flex", gap: 9, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn copper" onClick={restart}>
              {t("quiz.tryAgain")}
            </button>
            <a className="btn" href={backHref}>
              {backLabel}
            </a>
          </div>
        </div>

        <div style={{ marginTop: 20 }} className="card pad">
          <h3 style={{ fontSize: 16, marginBottom: 12 }}>{t("quiz.review")}</h3>
          {questions.map((qq, i) => {
            const chosen = answers[qq.id];
            const ok = chosen === qq.correct;
            const correctOpt = qq.options.find((o) => o.id === qq.correct);
            return (
              <div key={qq.id} style={{ padding: "10px 0", borderBottom: "1px dashed var(--line)" }}>
                <div style={{ display: "flex", gap: 9, alignItems: "baseline" }}>
                  <span style={{ color: ok ? "var(--green)" : "var(--red)", fontWeight: 800 }}>
                    <Icon name={ok ? "check" : "xmark"} />
                  </span>
                  <span className="small muted" style={{ fontFamily: "var(--mono)" }}>
                    {i + 1}.
                  </span>
                  <div>
                    <div style={{ fontWeight: 600 }}>
                      <Md text={qq.prompt} />
                    </div>
                    <QuestionSchematic id={qq.id} spec={qq.schematic} />
                    {!ok && (
                      <div className="small" style={{ marginTop: 3 }}>
                        {t("quiz.rightAnswer")}
                        <b>{correctOpt && <Md text={correctOpt.text} />}</b>
                      </div>
                    )}
                    <div className="small muted" style={{ marginTop: 3 }}>
                      <Md text={qq.explanation} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-shell" key={attempt}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <a className="btn ghost sm" href={backHref}>
          <Icon name="arrowLeft" /> {backLabel}
        </a>
        <div style={{ flex: 1 }}>
          <div className="progress">
            <i style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
          </div>
        </div>
        <span className="chip">
          {index + 1} / {questions.length}
        </span>
      </div>
      {kicker && (
        <div className="muted small" style={{ fontFamily: "var(--mono)", marginBottom: 4 }}>
          {kicker}
        </div>
      )}
      {title && <h2 style={{ fontSize: 21, marginBottom: 12 }}>{title}</h2>}

      <div className="card quiz-q">
        <div className="q-index">{t("quiz.question", { n: index + 1 })}</div>
        <div className="q-prompt">
          <Md text={q.prompt} />
        </div>
        <QuestionSchematic id={q.id} spec={q.schematic} />
        <div className="check-opts">
          {q.options.map((opt, i) => {
            const cls = !answered
              ? "check-opt"
              : opt.id === q.correct
                ? "check-opt correct disabled"
                : opt.id === answered
                  ? "check-opt wrong disabled"
                  : "check-opt disabled";
            return (
              <button key={opt.id} className={cls} onClick={() => choose(opt.id)}>
                <span className="opt-marker">{(lang === "ru" ? "АБВГДЕ" : "ABCDEF")[i]}.</span>
                <span>
                  <Md text={opt.text} />
                </span>
              </button>
            );
          })}
        </div>
        {answered && (
          <div className="check-explain">
            <strong style={{ color: answered === q.correct ? "var(--green)" : "var(--red)" }}>
              {answered === q.correct ? t("quiz.correct") : t("quiz.wrong")}
            </strong>
            <Md text={q.explanation} />
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 9 }}>
        {answered && (
          <button className="btn copper" onClick={next}>
            {index + 1 < questions.length ? t("quiz.next") : t("quiz.showResult")} <Icon name="arrowRight" />
          </button>
        )}
      </div>
    </div>
  );
}
