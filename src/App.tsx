import { useEffect, useState } from "react";
import { IdentityModal } from "./components/IdentityModal";
import { Sidebar } from "./components/layout/Sidebar";
import { Icon } from "./components/ui/Icon";
import { findCourse, findLecture } from "./content";
import { findEiosTest } from "./content/eios";
import { useT } from "./i18n/ui";
import { useProgress } from "./lib/progress";
import { href, useRoute } from "./lib/router";
import { countPage, track, trackOnce } from "./lib/telemetry";
import { CoursePage } from "./pages/CoursePage";
import { Dashboard } from "./pages/Dashboard";
import { EiosPage } from "./pages/EiosPage";
import { EiosQuizPage } from "./pages/EiosQuizPage";
import { ExamPage } from "./pages/ExamPage";
import { FormulasPage } from "./pages/FormulasPage";
import { GlossaryPage } from "./pages/GlossaryPage";
import { LecturePage } from "./pages/LecturePage";
import { QuizPage } from "./pages/QuizPage";
import { TrainerPage } from "./pages/TrainerPage";

export default function App() {
  const route = useRoute();
  const theme = useProgress((s) => s.theme);
  const lang = useProgress((s) => s.lang);
  const setLang = useProgress((s) => s.setLang);
  const toggleTheme = useProgress((s) => s.toggleTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useT();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t("app.title");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    const path = window.location.hash || "#/";
    countPage();
    track("page_view", { route: route.name, path });
    switch (route.name) {
      case "lecture":
        trackOnce(`lecture:${route.course}:${route.lecture}`, "lecture_open", {
          course: route.course,
          lecture: route.lecture,
          section: route.section ?? null,
        });
        break;
      case "quiz":
        trackOnce(`quiz:${route.course}:${route.lecture}`, "quiz_start", {
          course: route.course,
          lecture: route.lecture,
        });
        break;
      case "exam":
        trackOnce(`exam:${route.course}`, "exam_start", { course: route.course });
        break;
      case "trainer":
        trackOnce("trainer", "trainer_open");
        break;
      case "eios":
        trackOnce("eios", "eios_open");
        break;
      case "eiosQuiz":
        trackOnce(`eios:${route.test}`, "eios_quiz_start", { test: route.test });
        break;
    }
  }, [route]);

  const crumbs: { label: string; href?: string }[] = [{ label: t("app.brandMark"), href: href.dashboard }];
  let page: React.ReactNode;

  switch (route.name) {
    case "dashboard":
      crumbs.push({ label: t("app.overview") });
      page = <Dashboard />;
      break;
    case "course": {
      const course = findCourse(lang, route.course);
      crumbs.push({ label: t("app.course", { n: route.course }) });
      page = course ? <CoursePage course={course} /> : <NotFound />;
      break;
    }
    case "lecture": {
      const course = findCourse(lang, route.course);
      const lecture = findLecture(lang, route.course, route.lecture);
      crumbs.push({ label: t("app.course", { n: route.course }), href: href.course(route.course) });
      crumbs.push({ label: lecture ? `${t("app.lecture", { n: lecture.number })}` : t("app.lecture", { n: route.lecture }) });
      page = course && lecture ? <LecturePage lecture={lecture} course={course} /> : <NotFound />;
      break;
    }
    case "quiz": {
      const course = findCourse(lang, route.course);
      const lecture = findLecture(lang, route.course, route.lecture);
      crumbs.push({ label: t("app.course", { n: route.course }), href: href.course(route.course) });
      crumbs.push({ label: t("app.lecture", { n: route.lecture }), href: href.lecture(route.course, route.lecture) });
      crumbs.push({ label: t("app.quiz") });
      page = course && lecture ? <QuizPage course={course} lecture={lecture} /> : <NotFound />;
      break;
    }
    case "exam": {
      const course = findCourse(lang, route.course);
      crumbs.push({ label: t("app.course", { n: route.course }), href: href.course(route.course) });
      crumbs.push({ label: t("app.exam") });
      page = course ? <ExamPage course={course} /> : <NotFound />;
      break;
    }
    case "trainer":
      crumbs.push({ label: t("app.trainer") });
      page = <TrainerPage />;
      break;
    case "formulas":
      crumbs.push({ label: t("app.formulas") });
      page = <FormulasPage />;
      break;
    case "glossary":
      crumbs.push({ label: t("app.glossary") });
      page = <GlossaryPage />;
      break;
    case "eios":
      crumbs.push({ label: t("eios.title") });
      page = <EiosPage />;
      break;
    case "eiosQuiz": {
      const test = findEiosTest(route.test);
      crumbs.push({ label: t("eios.title"), href: href.eios });
      crumbs.push({ label: test ? test.title : t("app.notFound") });
      page = test ? <EiosQuizPage test={test} /> : <NotFound />;
      break;
    }
  }

  return (
    <div className="app">
      <IdentityModal />
      {menuOpen && <div className="sidebar-scrim" onClick={() => setMenuOpen(false)} />}
      <Sidebar route={route} open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      <div className="main">
        <header className="topbar">
          <button className="icon-btn sidebar-toggle" onClick={() => setMenuOpen((v) => !v)} aria-label={t("app.menu")}>
            <Icon name="menu" />
          </button>
          <nav className="crumbs">
            {crumbs.map((c, i) => (
              <span key={i} className="crumb">
                {i > 0 && <span className="sep">/</span>}
                {c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          <div className="topbar-spacer" />
          <div className="lang-switch" role="group" aria-label={t("app.language")}>
            <Icon name="globe" className="lang-globe" />
            <button className={lang === "ru" ? "active" : ""} onClick={() => setLang("ru")}>
              RU
            </button>
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
          <button className="icon-btn" onClick={toggleTheme} title={t("app.theme")}>
            <Icon name={theme === "light" ? "moon" : "sun"} />
          </button>
        </header>
        <div className="page">{page}</div>
      </div>
    </div>
  );
}

function NotFound() {
  const { t } = useT();
  return (
    <div className="empty-note">
      {t("app.notFound")} <a href={href.dashboard}>{t("app.toMain")}</a>
    </div>
  );
}
