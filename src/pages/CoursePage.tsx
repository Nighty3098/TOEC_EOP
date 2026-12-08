import type { Course } from "../content/types";
import { Icon } from "../components/ui/Icon";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";

export function CoursePage({ course }: { course: Course }) {
  const sections = useProgress((s) => s.sections);
  const quiz = useProgress((s) => s.quiz);
  const { t } = useT();

  const read = course.lectures.filter((l) => (sections[l.id]?.length ?? 0) >= l.sections.length).length;

  return (
    <div>
      <div className="page-head">
        <div className="chip copper" style={{ marginBottom: 10 }}>
          {t("course.chip", { n: course.id })}
        </div>
        <h1>{course.title}</h1>
        <p>{course.subtitle}</p>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 16, flexWrap: "wrap" }}>
          <div className="progress" style={{ flex: "1 1 220px", maxWidth: 340 }}>
            <i style={{ width: `${course.lectures.length ? (read / course.lectures.length) * 100 : 0}%` }} />
          </div>
          <span className="chip">{t("course.progress", { read, total: course.lectures.length })}</span>
          <a className="btn sm copper" href={href.exam(course.id)}>
            <Icon name="exam" /> {t("course.exam")}
          </a>
        </div>
      </div>

      <div className="lecture-list">
        {course.lectures.map((l) => {
          const done = (sections[l.id]?.length ?? 0) >= l.sections.length;
          const p = l.sections.length ? (sections[l.id]?.length ?? 0) / l.sections.length : 0;
          const q = quiz[`${l.id}-quiz`];
          return (
            <a key={l.id} className={`lecture-row ${done ? "done" : ""}`} href={href.lecture(course.id, l.number)}>
              <div className="lr-num">{done ? <Icon name="check" /> : String(l.number).padStart(2, "0")}</div>
              <div className="lr-body">
                <div className="lr-title">{l.title}</div>
                <div className="lr-meta">
                  {l.subtitle} · {t("course.minutes", { n: l.minutes })}
                  {q ? ` · ${t("course.quizScore", { s: q.score, t: q.total })}` : ""}
                </div>
              </div>
              <div className="lr-progress">
                <div className="progress">
                  <i style={{ width: `${p * 100}%` }} />
                </div>
              </div>
              <div className="lr-arrow">
                <Icon name="arrowRight" />
              </div>
            </a>
          );
        })}
        {course.lectures.length === 0 && <div className="empty-note">{t("course.empty")}</div>}
      </div>
    </div>
  );
}
