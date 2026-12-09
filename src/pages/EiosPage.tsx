import { eiosQuestionCount, eiosTests } from "../content/eios";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";
import { Icon } from "../components/ui/Icon";

export function EiosPage() {
  const { t } = useT();
  const results = useProgress((s) => s.quiz);

  return (
    <div>
      <header className="page-head eios-page-head">
        <h1>{t("eios.title")}</h1>
        <p>{t("eios.lead")}</p>
        <div className="chips" style={{ marginTop: 12 }}>
          <span className="chip copper">
            {t("eios.count", { tests: eiosTests.length, questions: eiosQuestionCount })}
          </span>
        </div>
      </header>

      <div className="eios-list">
        {eiosTests.map((test, i) => {
          const best = results[test.id];
          const pct = best ? Math.round((best.score / best.total) * 100) : 0;
          return (
            <article className="card eios-card" key={test.id}>
              <div className="eios-card-num">{String(i + 1).padStart(2, "0")}</div>
              <div className="eios-card-body">
                <div className="eios-card-title">{test.title}</div>
                <div className="eios-card-desc">{test.description}</div>
                <div className="eios-card-meta">
                  <a className="chip" href={href.lecture(test.lecture.course, test.lecture.number)}>
                    <Icon name="book" /> {t("eios.lecture", { n: test.lecture.number })}
                  </a>
                  <span className="chip">
                    <Icon name="question" /> {t("eios.questions", { n: test.questions.length })}
                  </span>
                  <span className={`chip ${best ? "teal" : ""}`}>
                    {best ? t("eios.best", { score: best.score, total: best.total }) : t("eios.notPassed")}
                  </span>
                </div>
                {best && (
                  <div className="eios-card-progress">
                    <div className="progress teal">
                      <i style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}
              </div>
              <div className="eios-card-actions">
                <a className="btn copper sm" href={href.eiosQuiz(test.id)}>
                  {t("eios.start")} <Icon name="arrowRight" />
                </a>
                <a className="chip" href={test.url} target="_blank" rel="noreferrer">
                  {t("eios.original")}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
