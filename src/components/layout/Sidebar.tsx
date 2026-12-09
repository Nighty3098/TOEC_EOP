import { getCourses } from "../../content";
import { findEiosTest } from "../../content/eios";
import { useT } from "../../i18n/ui";
import { useProgress } from "../../lib/progress";
import { href, type Route } from "../../lib/router";
import { countQuestions } from "../../lib/stats";
import { Icon, type IconName } from "../ui/Icon";

export function Sidebar({ route, open, onNavigate }: { route: Route; open: boolean; onNavigate: () => void }) {
  const sections = useProgress((s) => s.sections);
  const quiz = useProgress((s) => s.quiz);
  const { lang, t } = useT();
  const courses = getCourses(lang);

  const eiosTest = route.name === "eiosQuiz" ? findEiosTest(route.test) : undefined;
  const activeLecture =
    route.name === "lecture" || route.name === "quiz"
      ? courses.find((c) => c.id === route.course)?.lectures.find((l) => l.number === route.lecture)?.id
      : eiosTest
        ? courses
            .find((c) => c.id === eiosTest.lecture.course)
            ?.lectures.find((l) => l.number === eiosTest.lecture.number)?.id
        : undefined;

  const navItem = (icon: IconName, label: string, path: string, active: boolean) => (
    <a className={`nav-link ${active ? "active" : ""}`} href={path} onClick={onNavigate}>
      <span className="nav-ico">
        <Icon name={icon} />
      </span>{" "}
      {label}
    </a>
  );

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <a className="brand" href={href.dashboard} onClick={onNavigate} style={{ color: "inherit" }}>
        <div className="brand-mark">{t("app.brandMark")}</div>
        <div>
          <div className="brand-title">{t("app.brand")}</div>
          <div className="brand-sub">{t("app.brandSub")}</div>
        </div>
      </a>

      <nav className="nav-link-group">
        {navItem("home", t("nav.overview"), href.dashboard, route.name === "dashboard")}
        {navItem("gear", t("nav.trainer"), href.trainer, route.name === "trainer")}
        {navItem("formulas", t("nav.formulas"), href.formulas, route.name === "formulas")}
        {navItem("book", t("nav.glossary"), href.glossary, route.name === "glossary")}
        {navItem("question", t("nav.eios"), href.eios, route.name === "eios" || route.name === "eiosQuiz")}
      </nav>

      {courses.map((course) => {
        const readCount = course.lectures.filter((l) => (sections[l.id]?.length ?? 0) >= l.sections.length).length;
        return (
          <div key={course.id}>
            <div className="nav-section-label">{t("nav.courseLabel", { n: course.id, read: readCount, total: course.lectures.length })}</div>
            <div className="lecture-nav-group">
              {course.lectures.map((l) => {
                const done = (sections[l.id]?.length ?? 0) >= l.sections.length;
                const started = (sections[l.id]?.length ?? 0) > 0;
                const q = quiz[`${l.id}-quiz`];
                return (
                  <a
                    key={l.id}
                    className={`lecture-nav-item ${activeLecture === l.id ? "active" : ""}`}
                    href={href.lecture(course.id, l.number)}
                    onClick={onNavigate}
                    title={l.title}
                  >
                    <span className="lecture-num">{String(l.number).padStart(2, "0")}</span>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.title}</span>
                    <span className={`nav-progress-dot ${done && q ? "done" : started || q ? "partial" : ""}`} />
                  </a>
                );
              })}
              <a className={`lecture-nav-item ${route.name === "exam" && route.course === course.id ? "active" : ""}`} href={href.exam(course.id)} onClick={onNavigate}>
                <span className="lecture-num">
                  <Icon name="exam" />
                </span>
                <span>{t("nav.exam")}</span>
              </a>
            </div>
          </div>
        );
      })}

      <div style={{ flex: 1 }} />
      <div className="small muted" style={{ padding: "0 6px" }}>
        {t("nav.footer", {
          q: courses.reduce((a, c) => a + countQuestions(c.lectures), 0),
          l: courses.reduce((a, c) => a + c.lectures.length, 0),
        })}
      </div>
    </aside>
  );
}
