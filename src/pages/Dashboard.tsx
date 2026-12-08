import { getCourses } from "../content";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";
import { countQuestions } from "../lib/stats";
import { Icon } from "../components/ui/Icon";

export function Dashboard() {
  const sections = useProgress((s) => s.sections);
  const quiz = useProgress((s) => s.quiz);
  const { lang, t } = useT();
  const courses = getCourses(lang);

  const totalLectures = courses.reduce((a, c) => a + c.lectures.length, 0);
  const readLectures = courses.reduce(
    (a, c) => a + c.lectures.filter((l) => (sections[l.id]?.length ?? 0) >= l.sections.length).length,
    0,
  );
  const quizAttempts = Object.values(quiz);
  const avg = quizAttempts.length
    ? Math.round((quizAttempts.reduce((a, q) => a + q.score / q.total, 0) / quizAttempts.length) * 100)
    : 0;
  const totalQuestions = courses.reduce((a, c) => a + countQuestions(c.lectures), 0);

  const quickCards = [
    { icon: "gear" as const, title: t("dash.trainerTitle"), text: t("dash.trainerText"), href: href.trainer },
    { icon: "formulas" as const, title: t("dash.formulasTitle"), text: t("dash.formulasText"), href: href.formulas },
    { icon: "book" as const, title: t("dash.glossaryTitle"), text: t("dash.glossaryText"), href: href.glossary },
  ];

  return (
    <div>
      <div className="hero">
        <div className="hero-grid-lines" />
        <h1>{t("dash.heroTitle")}</h1>
        <p>{t("dash.heroText")}</p>
        <div className="chips">
          <span className="chip">{t("dash.chipCourse1")}</span>
          <span className="chip">{t("dash.chipCourse2")}</span>
          <span className="chip">{t("dash.chipQuestions", { n: totalQuestions })}</span>
          <span className="chip">{t("dash.chipPhysics")}</span>
        </div>
      </div>

      <div className="stat-strip" style={{ marginBottom: 26 }}>
        <div className="stat">
          <b>
            {readLectures}/{totalLectures}
          </b>
          <span>{t("dash.statRead")}</span>
        </div>
        <div className="stat">
          <b>{quizAttempts.length}</b>
          <span>{t("dash.statQuizzes")}</span>
        </div>
        <div className="stat">
          <b>{avg}%</b>
          <span>{t("dash.statAvg")}</span>
        </div>
        <div className="stat">
          <b>{totalQuestions}</b>
          <span>{t("dash.statQuestions")}</span>
        </div>
      </div>

      <h2 style={{ fontSize: 19, margin: "6px 0 12px" }}>{t("dash.courses")}</h2>
      <div className="grid-2" style={{ marginBottom: 26 }}>
        {courses.map((course) => {
          const read = course.lectures.filter((l) => (sections[l.id]?.length ?? 0) >= l.sections.length).length;
          const p = course.lectures.length ? read / course.lectures.length : 0;
          return (
            <a key={course.id} className="card course-card" href={href.course(course.id)} style={{ color: "inherit" }}>
              <div className="cc-head">
                <div className="cc-num">{course.id}</div>
                <div>
                  <div className="cc-title">{course.title}</div>
                  <div className="cc-sub">{course.subtitle}</div>
                </div>
              </div>
              <div className="cc-foot">
                <div className="progress" style={{ flex: 1 }}>
                  <i style={{ width: `${p * 100}%` }} />
                </div>
                <span className="chip">
                  {read}/{course.lectures.length}
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <h2 style={{ fontSize: 19, margin: "6px 0 12px" }}>{t("dash.quick")}</h2>
      <div className="grid-3">
        {quickCards.map((c) => (
          <a key={c.href} className="card pad" href={c.href} style={{ color: "inherit" }}>
            <div style={{ fontSize: 22, marginBottom: 10, color: "var(--copper)" }}>
              <Icon name={c.icon} />
            </div>
            <div style={{ fontWeight: 750, marginBottom: 4 }}>{c.title}</div>
            <div className="small muted">{c.text}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
