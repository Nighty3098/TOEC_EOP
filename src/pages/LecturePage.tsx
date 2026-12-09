import { useEffect, useRef } from "react";
import type { Lecture } from "../content/types";
import { eiosTestForLecture } from "../content/eios";
import { Icon } from "../components/ui/Icon";
import { useT } from "../i18n/ui";
import { useProgress } from "../lib/progress";
import { href } from "../lib/router";
import { trackOnce } from "../lib/telemetry";
import { BlockRenderer } from "../components/blocks/BlockRenderer";

export function LecturePage({ lecture, course }: { lecture: Lecture; course: { id: number; title: string } }) {
  const sectionsDone = useProgress((s) => s.sections[lecture.id]) ?? [];
  const markSection = useProgress((s) => s.markSection);
  const quizAttempt = useProgress((s) => s.quiz[`${lecture.id}-quiz`]);
  const eiosTest = eiosTestForLecture(course.id, lecture.number);
  const eiosAttempt = useProgress((s) => (eiosTest ? s.quiz[eiosTest.id] : undefined));
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const { t } = useT();

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = (e.target as HTMLElement).dataset.section;
            if (id) {
              markSection(lecture.id, id);
              trackOnce(`section:${lecture.id}:${id}`, "section_read", {
                course: course.id,
                lecture: lecture.number,
                lectureId: lecture.id,
                section: id,
              });
            }
          }
        }
      },
      { threshold: 0.35 },
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [lecture.id, lecture.number, course.id, markSection]);

  const progress = Math.min(1, sectionsDone.length / lecture.sections.length);

  return (
    <article>
      <header className="lecture-hero">
        <div className="kicker">{t("lecture.kicker", { course: course.title, n: String(lecture.number).padStart(2, "0") })}</div>
        <h1>{lecture.title}</h1>
        <div className="sub">{lecture.subtitle}</div>
        <div className="chips">
          <span className="chip">
            <Icon name="clock" /> {t("lecture.minutes", { n: lecture.minutes })}
          </span>
          <span className="chip">
            <Icon name="question" /> {t("lecture.questions", { n: lecture.quiz.length })}
          </span>
          <span className="chip copper">{t("lecture.read", { pct: Math.round(progress * 100) })}</span>
        </div>
        <div style={{ marginTop: 14 }} className="progress">
          <i style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      <div className="card toc">
        <h4>{t("lecture.toc")}</h4>
        {lecture.sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => {
              e.preventDefault();
              refs.current[s.id]?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <span className="toc-num">{String(i + 1).padStart(2, "0")}</span>
            <span>{s.title}</span>
            {sectionsDone.includes(s.id) && (
              <span className="toc-done">
                <Icon name="check" />
              </span>
            )}
          </a>
        ))}
        <a href={href.quiz(course.id, lecture.number)}>
          <span className="toc-num">
            <Icon name="target" />
          </span>
          <span>{t("lecture.quizLink")}</span>
          {quizAttempt && (
            <span className="toc-done">
              {quizAttempt.score}/{quizAttempt.total}
            </span>
          )}
        </a>
        {eiosTest && (
          <a href={href.eiosQuiz(eiosTest.id)}>
            <span className="toc-num">
              <Icon name="exam" />
            </span>
            <span>{t("lecture.eiosLink")}</span>
            {eiosAttempt && (
              <span className="toc-done">
                {eiosAttempt.score}/{eiosAttempt.total}
              </span>
            )}
          </a>
        )}
      </div>

      <div className="card pad" style={{ marginBottom: 22, background: "color-mix(in srgb, var(--teal-soft) 30%, var(--card))" }}>
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--teal)",
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          {t("lecture.goals")}
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75 }}>
          {lecture.goals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      {lecture.sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className="section"
          data-section={s.id}
          ref={(el) => {
            refs.current[s.id] = el;
          }}
        >
          <div className="section-head">
            <span className="section-num">{String(i + 1).padStart(2, "0")}</span>
            <h2>{s.title}</h2>
          </div>
          <div className="blocks">
            {s.blocks.map((b, j) => (
              <BlockRenderer key={j} block={b} />
            ))}
          </div>
        </section>
      ))}

      <div className="card pad" style={{ marginTop: 30 }}>
        <h3 style={{ fontSize: 17, marginBottom: 10 }}>{t("lecture.summary")}</h3>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75 }}>
          {lecture.summary.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 9, marginTop: 18, flexWrap: "wrap" }}>
          <a className="btn copper" href={href.quiz(course.id, lecture.number)}>
            <Icon name="target" /> {t("lecture.takeQuiz")}
          </a>
          {eiosTest && (
            <a className="btn" href={href.eiosQuiz(eiosTest.id)}>
              <Icon name="exam" /> {t("lecture.eiosLink")}
            </a>
          )}
          <a className="btn" href={href.lecture(course.id, lecture.number + 1)}>
            {t("lecture.next")} <Icon name="arrowRight" />
          </a>
        </div>
      </div>
    </article>
  );
}
