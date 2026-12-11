import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import type { EiosQuestion, EiosTest } from "../../content/types";
import { useT } from "../../i18n/ui";
import { track } from "../../lib/telemetry";
import { Icon } from "../ui/Icon";
import { QuestionSchematic } from "../../schematics/QuestionSchematic";

type EiosAnswer =
  | { kind: "single"; value: string }
  | { kind: "multi"; values: string[] }
  | { kind: "numeric"; value: string }
  | { kind: "match"; values: Record<string, string> }
  | { kind: "cloze"; values: Record<string, string> }
  | { kind: "order"; values: string[] };

interface AnswerLine {
  label?: string;
  html: string;
}

interface EiosRunnerProps {
  test: EiosTest;
  onFinish?: (score: number, total: number) => void;
  backHref: string;
  backLabel: string;
  lectureHref: string;
  lectureLabel: string;
}

const LETTERS_RU = "АБВГДЕЖЗИКЛМНОПРСТУФ";
const LETTERS_EN = "ABCDEFGHIJKLMNOPQRST";

function normalizeNumeric(value: string): number | null {
  const cleaned = value.trim().replace(/\s|\u00a0/g, "").replace(",", ".");
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function sameSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

function isCorrect(q: EiosQuestion, answer: EiosAnswer | undefined): boolean {
  if (!answer || answer.kind !== q.kind) return false;
  switch (q.kind) {
    case "single":
      return answer.kind === "single" && answer.value === q.correct;
    case "multi":
      return answer.kind === "multi" && sameSet(answer.values, q.correctAll);
    case "numeric": {
      if (answer.kind !== "numeric") return false;
      const n = normalizeNumeric(answer.value);
      return n !== null && Math.abs(n - q.numeric.answer) <= q.numeric.tolerance + 1e-9;
    }
    case "match":
      return (
        answer.kind === "match" &&
        q.match.left.every((l) => answer.values[l.id] !== undefined && answer.values[l.id] === q.match.correct[l.id])
      );
    case "cloze":
      return (
        answer.kind === "cloze" &&
        q.cloze.blanks.every((b) => answer.values[b.id] !== undefined && answer.values[b.id] === b.correct)
      );
    case "order":
      return (
        answer.kind === "order" &&
        answer.values.length === q.order.correct.length &&
        answer.values.every((v, i) => v === q.order.correct[i])
      );
  }
}

function hasFullAnswer(q: EiosQuestion, answer: EiosAnswer | undefined): boolean {
  if (!answer || answer.kind !== q.kind) return false;
  switch (q.kind) {
    case "single":
      return true;
    case "multi":
      return answer.kind === "multi" && answer.values.length > 0;
    case "numeric":
      return answer.kind === "numeric" && answer.value.trim() !== "";
    case "match":
      return answer.kind === "match" && q.match.left.every((l) => (answer.values[l.id] ?? "") !== "");
    case "cloze":
      return answer.kind === "cloze" && q.cloze.blanks.every((b) => (answer.values[b.id] ?? "") !== "");
    case "order":
      return answer.kind === "order" && answer.values.length === q.order.items.length;
  }
}

function clozeOptionText(q: EiosQuestion & { kind: "cloze" }, blankId: string, optionId: string): string {
  const blank = q.cloze.blanks.find((b) => b.id === blankId);
  const options = q.cloze.bank ?? blank?.options ?? [];
  return options.find((o) => o.id === optionId)?.text ?? optionId;
}

function correctLines(q: EiosQuestion): AnswerLine[] {
  switch (q.kind) {
    case "single":
      return [{ html: q.options.find((o) => o.id === q.correct)?.html ?? q.correct }];
    case "multi":
      return q.correctAll.map((id) => ({ html: q.options.find((o) => o.id === id)?.html ?? id }));
    case "numeric":
      return [{ html: q.numeric.display }];
    case "match":
      return q.match.left.map((l) => {
        const right = q.match.right.find((r) => r.id === q.match.correct[l.id]);
        return { label: l.text, html: `${l.html} → ${right?.html ?? "?"}` };
      });
    case "cloze":
      return q.cloze.blanks.map((b, i) => ({
        label: `${i + 1}.`,
        html: clozeOptionText(q, b.id, b.correct),
      }));
    case "order":
      return q.order.correct.map((id, i) => {
        const item = q.order.items.find((it) => it.id === id);
        return { label: `${i + 1}.`, html: item?.html ?? id };
      });
  }
}

function chosenLines(q: EiosQuestion, answer: EiosAnswer | undefined): AnswerLine[] {
  if (!answer || answer.kind !== q.kind) return [{ html: "—" }];
  switch (q.kind) {
    case "single":
      return answer.kind === "single"
        ? [{ html: q.options.find((o) => o.id === answer.value)?.html ?? answer.value }]
        : [];
    case "multi":
      return answer.kind === "multi"
        ? answer.values.map((id) => ({ html: q.options.find((o) => o.id === id)?.html ?? id }))
        : [];
    case "numeric":
      return answer.kind === "numeric" ? [{ html: answer.value || "—" }] : [];
    case "match":
      return answer.kind === "match"
        ? q.match.left.map((l) => {
            const rid = answer.values[l.id];
            const right = q.match.right.find((r) => r.id === rid);
            return { label: l.text, html: `${l.html} → ${right?.html ?? "—"}` };
          })
        : [];
    case "cloze":
      return answer.kind === "cloze"
        ? q.cloze.blanks.map((b, i) => ({
            label: `${i + 1}.`,
            html: answer.values[b.id] ? clozeOptionText(q, b.id, answer.values[b.id]) : "—",
          }))
        : [];
    case "order":
      return answer.kind === "order"
        ? answer.values.map((id, i) => {
            const item = q.order.items.find((it) => it.id === id);
            return { label: `${i + 1}.`, html: item?.html ?? id };
          })
        : [];
  }
}

function Html({ html, className }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function AnswerLines({ lines }: { lines: AnswerLine[] }) {
  return (
    <div className="eios-answer-lines">
      {lines.map((line, i) => (
        <div className="eios-answer-line" key={i}>
          {line.label && <span className="eios-answer-label">{line.label}</span>}
          <Html html={line.html} />
        </div>
      ))}
    </div>
  );
}

function EiosQuestionCard({
  q,
  answer,
  checked,
  onAnswer,
  onCheck,
}: {
  q: EiosQuestion;
  answer: EiosAnswer | undefined;
  checked: boolean;
  onAnswer: (answer: EiosAnswer) => void;
  onCheck: (answer?: EiosAnswer) => void;
}) {
  const { lang, t } = useT();
  const promptRef = useRef<HTMLDivElement>(null);
  const letters = lang === "ru" ? LETTERS_RU : LETTERS_EN;
  const ok = checked && isCorrect(q, answer);

  // Заполняем выпадающие списки внутри HTML-текста пропусков.
  useEffect(() => {
    if (q.kind !== "cloze") return;
    const root = promptRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLSelectElement>("select[data-blank]").forEach((sel) => {
      const blankId = sel.dataset.blank ?? "";
      const blank = q.cloze.blanks.find((b) => b.id === blankId);
      const options = q.cloze.bank ?? blank?.options ?? [];
      sel.innerHTML = "";
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "—";
      sel.appendChild(placeholder);
      options.forEach((o) => {
        const opt = document.createElement("option");
        opt.value = o.id;
        opt.textContent = o.text;
        sel.appendChild(opt);
      });
    });
  }, [q]);

  // Синхронизируем значения и состояние после ответа.
  useEffect(() => {
    if (q.kind !== "cloze") return;
    const root = promptRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLSelectElement>("select[data-blank]").forEach((sel) => {
      const blankId = sel.dataset.blank ?? "";
      const value = answer?.kind === "cloze" ? answer.values[blankId] ?? "" : "";
      if (sel.value !== value) sel.value = value;
      sel.disabled = checked;
      const blank = q.cloze.blanks.find((b) => b.id === blankId);
      sel.classList.toggle("ok", checked && !!blank && value === blank.correct);
      sel.classList.toggle("bad", checked && !!blank && value !== blank.correct);
    });
  }, [q, answer, checked]);

  const handleCloze = (event: ChangeEvent<HTMLDivElement>) => {
    const sel = (event.target as HTMLElement).closest("select[data-blank]") as HTMLSelectElement | null;
    if (!sel || checked) return;
    const blankId = sel.dataset.blank ?? "";
    const prev = answer?.kind === "cloze" ? answer.values : {};
    onAnswer({ kind: "cloze", values: { ...prev, [blankId]: sel.value } });
  };

  if (q.kind === "single" || q.kind === "multi") {
    const selected =
      answer?.kind === "single" ? [answer.value] : answer?.kind === "multi" ? answer.values : [];
    const correctIds = q.kind === "single" ? [q.correct] : q.correctAll;
    const toggle = (id: string) => {
      if (checked) return;
      if (q.kind === "single") {
        onAnswer({ kind: "single", value: id });
        onCheck({ kind: "single", value: id });
        return;
      }
      const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
      onAnswer({ kind: "multi", values: next });
    };
    return (
      <>
        <div className="eios-prompt" dangerouslySetInnerHTML={{ __html: q.promptHtml }} />
        <QuestionSchematic id={q.id} />
        <div className="check-opts eios-options">
          {q.options.map((opt, i) => {
            let cls = "check-opt";
            if (checked) {
              if (correctIds.includes(opt.id)) cls += " correct disabled";
              else if (selected.includes(opt.id)) cls += " wrong disabled";
              else cls += " disabled";
            } else if (selected.includes(opt.id)) {
              cls += " selected";
            }
            return (
              <button key={opt.id} type="button" className={cls} onClick={() => toggle(opt.id)}>
                <span className="opt-marker">{(letters[i] ?? String(i + 1)) + "."}</span>
                <Html html={opt.html} />
              </button>
            );
          })}
        </div>
      </>
    );
  }

  if (q.kind === "numeric") {
    const value = answer?.kind === "numeric" ? answer.value : "";
    return (
      <>
        <div className="eios-prompt" dangerouslySetInnerHTML={{ __html: q.promptHtml }} />
        <QuestionSchematic id={q.id} />
        <div className="eios-numeric-row">
          <input
            className={`eios-numeric-input ${checked ? (ok ? "ok" : "bad") : ""}`}
            type="text"
            inputMode="decimal"
            value={value}
            disabled={checked}
            placeholder={t("eios.enterAnswer")}
            onChange={(e) => onAnswer({ kind: "numeric", value: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !checked && hasFullAnswer(q, answer)) onCheck();
            }}
          />
        </div>
      </>
    );
  }

  if (q.kind === "match") {
    const values = answer?.kind === "match" ? answer.values : {};
    return (
      <>
        <div className="eios-prompt" dangerouslySetInnerHTML={{ __html: q.promptHtml }} />
        <QuestionSchematic id={q.id} />
        <div className="eios-hint">{t("eios.matchHint")}</div>
        <div className="eios-match">
          {q.match.left.map((l) => {
            const chosen = values[l.id] ?? "";
            const rowOk = checked && chosen === q.match.correct[l.id];
            return (
              <div className="eios-match-row" key={l.id}>
                <div className="eios-match-left">
                  <Html html={l.html} />
                </div>
                <select
                  className={`eios-match-select ${checked ? (rowOk ? "ok" : "bad") : ""}`}
                  value={chosen}
                  disabled={checked}
                  onChange={(e) => onAnswer({ kind: "match", values: { ...values, [l.id]: e.target.value } })}
                >
                  <option value="">—</option>
                  {q.match.right.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.text ?? r.id}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  if (q.kind === "cloze") {
    return (
      <>
        <div className="eios-hint">{t("eios.clozeHint")}</div>
        <div
          ref={promptRef}
          className="eios-prompt eios-cloze"
          onChange={handleCloze}
          dangerouslySetInnerHTML={{ __html: q.promptHtml }}
        />
        <QuestionSchematic id={q.id} />
      </>
    );
  }

  // order
  const orderValues =
    answer?.kind === "order" && answer.values.length === q.order.items.length
      ? answer.values
      : q.order.items.map((it) => it.id);
  const move = (index: number, delta: number) => {
    if (checked) return;
    const next = [...orderValues];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onAnswer({ kind: "order", values: next });
  };
  return (
    <>
      <div className="eios-prompt" dangerouslySetInnerHTML={{ __html: q.promptHtml }} />
      <QuestionSchematic id={q.id} />
      <div className="eios-hint">{t("eios.orderHint")}</div>
      <div className="eios-order">
        {orderValues.map((id, i) => {
          const item = q.order.items.find((it) => it.id === id);
          const itemOk = checked && q.order.correct[i] === id;
          return (
            <div className={`eios-order-row ${checked ? (itemOk ? "ok" : "bad") : ""}`} key={id}>
              <span className="eios-order-num">{i + 1}</span>
              <div className="eios-order-text">
                <Html html={item?.html ?? id} />
              </div>
              {!checked && (
                <div className="eios-order-actions">
                  <button type="button" className="btn ghost sm" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Выше">
                    ↑
                  </button>
                  <button
                    type="button"
                    className="btn ghost sm"
                    disabled={i === orderValues.length - 1}
                    onClick={() => move(i, 1)}
                    aria-label="Ниже"
                  >
                    ↓
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export function EiosRunner({ test, onFinish, backHref, backLabel, lectureHref, lectureLabel }: EiosRunnerProps) {
  const { t } = useT();
  const questions = test.questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, EiosAnswer>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const q = questions[index];
  const answer = q ? answers[q.id] : undefined;
  const isChecked = q ? !!checked[q.id] : false;
  const score = useMemo(
    () => questions.filter((question) => isCorrect(question, answers[question.id])).length,
    [answers, questions],
  );

  if (questions.length === 0) {
    return (
      <div className="empty-note">
        {t("eios.empty")}
        <div style={{ marginTop: 12 }}>
          <a className="btn" href={backHref}>
            {backLabel}
          </a>
        </div>
      </div>
    );
  }

  const setAnswer = (value: EiosAnswer) => {
    if (!q || isChecked) return;
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  };

  const check = (override?: EiosAnswer) => {
    if (!q || isChecked) return;
    const effective = override ?? answer;
    setChecked((prev) => ({ ...prev, [q.id]: true }));
    track("eios_answer", {
      test: test.id,
      question: q.id,
      correct: isCorrect(q, effective),
      index: index + 1,
      total: questions.length,
    });
  };

  const next = () => {
    if (!q) return;
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setFinished(true);
      track("eios_finish", {
        test: test.id,
        score,
        total: questions.length,
        attempt: attempt + 1,
      });
      onFinish?.(score, questions.length);
    }
  };

  const restart = () => {
    track("eios_restart", { test: test.id, attempt: attempt + 1 });
    setAnswers({});
    setChecked({});
    setIndex(0);
    setFinished(false);
    setAttempt((a) => a + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const R = 62;
    const CIRC = 2 * Math.PI * R;
    const hint =
      pct >= 90 ? t("quiz.perfect") : pct >= 70 ? t("quiz.good") : t("quiz.bad");
    return (
      <div className="quiz-shell eios-shell">
        <div className="card quiz-result">
          <div className="score-ring">
            <svg viewBox="0 0 150 150">
              <circle className="ring-bg" cx={75} cy={75} r={R} />
              <circle
                className="ring-val"
                cx={75}
                cy={75}
                r={R}
                strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - score / questions.length)}
              />
            </svg>
            <div className="ring-label">{pct}%</div>
          </div>
          <h2 style={{ fontSize: 23 }}>{t("eios.score", { score, total: questions.length })}</h2>
          <p className="muted" style={{ margin: "8px 0 20px" }}>
            {hint}
          </p>
          <div style={{ display: "flex", gap: 9, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn copper" onClick={restart}>
              {t("eios.tryAgain")}
            </button>
            <a className="btn" href={lectureHref}>
              {lectureLabel}
            </a>
            <a className="btn" href={backHref}>
              {backLabel}
            </a>
          </div>
        </div>

        <div style={{ marginTop: 20 }} className="card pad">
          <h3 style={{ fontSize: 16, marginBottom: 12 }}>{t("eios.review")}</h3>
          {questions.map((question, i) => {
            const ok = isCorrect(question, answers[question.id]);
            return (
              <div className="eios-review-item" key={question.id}>
                <div className="eios-review-head">
                  <span className={ok ? "ok" : "bad"}>
                    <Icon name={ok ? "check" : "xmark"} />
                  </span>
                  <span className="eios-review-num">{i + 1}.</span>
                  <div className="eios-review-prompt" dangerouslySetInnerHTML={{ __html: question.promptHtml }} />
                  <QuestionSchematic id={question.id} />
                </div>
                <div className="eios-review-answers">
                  <div>
                    <span className="muted">{t("eios.yourAnswer")}</span>
                    <AnswerLines lines={chosenLines(question, answers[question.id])} />
                  </div>
                  {!ok && (
                    <div>
                      <span className="muted">{t("eios.rightAnswer")}</span>
                      <AnswerLines lines={correctLines(question)} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const canCheck = !!q && hasFullAnswer(q, answer);

  return (
    <div className="quiz-shell eios-shell" key={attempt}>
      <div className="eios-topline">
        <a className="btn ghost sm" href={backHref}>
          <Icon name="arrowLeft" /> {backLabel}
        </a>
        <div className="eios-progress">
          <div className="progress">
            <i style={{ width: `${((index + (isChecked ? 1 : 0)) / questions.length) * 100}%` }} />
          </div>
        </div>
        <span className="chip">
          {index + 1} / {questions.length}
        </span>
      </div>

      <div className="eios-test-head">
        <div className="muted small eios-kicker">{t("eios.kicker", { course: test.lecture.course, n: test.lecture.number })}</div>
        <h2>{test.title}</h2>
        <div className="eios-links">
          <a className="chip" href={lectureHref}>
            {lectureLabel}
          </a>
          <a className="chip" href={test.url} target="_blank" rel="noreferrer">
            {t("eios.source")}
          </a>
          <span className="chip">
            {t("eios.gradeNote", { score: test.grade, max: test.maxGrade })}
          </span>
        </div>
      </div>

      <div className="card quiz-q eios-question">
        <div className="q-index">{t("quiz.question", { n: index + 1 })}</div>
        <EiosQuestionCard
          key={q.id}
          q={q}
          answer={answer}
          checked={isChecked}
          onAnswer={setAnswer}
          onCheck={check}
        />
        {isChecked && (
          <div className={`check-explain eios-feedback ${isCorrect(q, answer) ? "ok" : "bad"}`}>
            <strong>{isCorrect(q, answer) ? t("eios.correct") : t("eios.wrong")}</strong>
            {!isCorrect(q, answer) && (
              <div className="eios-feedback-answer">
                <span className="muted">{t("eios.rightAnswer")}</span>
                <AnswerLines lines={correctLines(q)} />
              </div>
            )}
          </div>
        )}
      </div>

      <div className="eios-actions">
        {!isChecked && q.kind !== "single" && (
          <button className="btn copper" onClick={() => check()} disabled={!canCheck}>
            <Icon name="check" /> {canCheck ? t("eios.check") : t("eios.checkAll")}
          </button>
        )}
        {isChecked && (
          <button className="btn copper" onClick={next}>
            {index + 1 < questions.length ? t("eios.next") : t("eios.finish")} <Icon name="arrowRight" />
          </button>
        )}
      </div>
    </div>
  );
}
