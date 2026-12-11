import { useEffect, useMemo, useState } from "react";
import { Md } from "../components/ui/Md";
import { Icon } from "../components/ui/Icon";
import { useT } from "../i18n/ui";
import { generateTask, TOPICS, topicLabel, type Task, type TopicId } from "../trainer/tasks";
import { track } from "../lib/telemetry";
import { Schematic } from "../schematics/Schematic";

export function TrainerPage() {
  const { lang, t } = useT();
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [task, setTask] = useState<Task>(() => generateTask(TOPICS[0].id, lang));
  const [input, setInput] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");
  const [showSolution, setShowSolution] = useState(false);
  const [streak, setStreak] = useState(0);
  const [solved, setSolved] = useState(0);

  // при смене языка перегенерируем текущую задачу на новом языке
  useEffect(() => {
    setTask((cur) => generateTask(cur.topic, lang));
    setInput("");
    setState("idle");
    setShowSolution(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const next = (t?: TopicId) => {
    const chosen = t ?? (topic === "all" ? TOPICS[Math.floor(Math.random() * TOPICS.length)].id : topic);
    track("trainer_next", { topic: chosen });
    setTask(generateTask(chosen, lang));
    setInput("");
    setState("idle");
    setShowSolution(false);
  };

  const chooseTopic = (t: TopicId | "all") => {
    setTopic(t);
    next(t === "all" ? undefined : t);
  };

  const check = () => {
    const v = Number(input.replace(",", ".").replace(/\s/g, ""));
    if (!isFinite(v) || input.trim() === "") {
      setState("bad");
      track("trainer_answer", { topic: task.topic, task: task.title, valid: false, correct: false });
      return;
    }
    const ok = Math.abs(v - task.answer) <= Math.abs(task.answer) * task.tolerance + 1e-9;
    setState(ok ? "ok" : "bad");
    track("trainer_answer", {
      topic: task.topic,
      task: task.title,
      answer: input,
      expected: task.answer,
      correct: ok,
      streak: ok ? streak + 1 : 0,
    });
    if (ok) {
      setStreak((s) => s + 1);
      setSolved((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const label = useMemo(() => topicLabel(task.topic, lang), [task.topic, lang]);

  return (
    <div>
      <div className="page-head">
        <div className="chip copper" style={{ marginBottom: 10 }}>
          {t("trainer.chip")}
        </div>
        <h1>{t("trainer.title")}</h1>
        <p>{t("trainer.text")}</p>
      </div>

      <div className="trainer-filters">
        <button className={`filter-pill ${topic === "all" ? "active" : ""}`} onClick={() => chooseTopic("all")}>
          {t("trainer.allTopics")}
        </button>
        {TOPICS.map((tp) => (
          <button key={tp.id} className={`filter-pill ${topic === tp.id ? "active" : ""}`} onClick={() => chooseTopic(tp.id)}>
            {tp[lang]}
          </button>
        ))}
      </div>

      <div className="card task-card">
        <div className="task-head">
          <span className="chip copper">{label}</span>
          <span className="task-title">{task.title}</span>
          <span className="task-stats">
            <span className="chip">
              <Icon name="fire" /> {t("trainer.streak", { n: streak })}
            </span>
            <span className="chip">
              <Icon name="check" /> {t("trainer.solved", { n: solved })}
            </span>
          </span>
        </div>
        <div className="task-statement prose">
          <Md text={task.statement} />
        </div>
        {task.schematic && (
          <div className="task-schematic">
            <Schematic spec={task.schematic} lang={lang} />
          </div>
        )}
        <div className="task-input-row">
          <input
            type="text"
            inputMode="decimal"
            placeholder={t("trainer.answer")}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setState("idle");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") check();
            }}
          />
          <span className="muted small">{task.unit}</span>
          <button className="btn copper" onClick={check}>
            {t("trainer.check")}
          </button>
          <button
            className="btn"
            onClick={() => {
              setShowSolution((v) => !v);
              track("trainer_solution", { topic: task.topic, task: task.title, shown: !showSolution });
            }}
          >
            {showSolution ? t("trainer.hideSolution") : t("trainer.solution")}
          </button>
          <button className="btn ghost" onClick={() => next()}>
            {t("trainer.next")} <Icon name="arrowRight" />
          </button>
        </div>

        {state === "ok" && (
          <div className="task-feedback ok">
            <Icon name="check" /> {t("trainer.correct")}
            <b>{task.answer.toPrecision(4).replace(".", lang === "ru" ? "," : ".")}</b> {task.unit}
          </div>
        )}
        {state === "bad" && (
          <div className="task-feedback bad">
            <Icon name="xmark" /> {t("trainer.wrong")}
          </div>
        )}
        {showSolution && (
          <div className="task-solution prose">
            <div className="small muted" style={{ marginBottom: 5, fontFamily: "var(--mono)" }}>
              {t("trainer.solutionTitle")}
            </div>
            <Md text={task.solution} />
            <div style={{ marginTop: 6 }}>
              {t("trainer.answerLabel")} <b>{task.answer.toPrecision(4).replace(".", lang === "ru" ? "," : ".")}</b> {task.unit}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
