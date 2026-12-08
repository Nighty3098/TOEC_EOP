import { useMemo, useState } from "react";
import { getCourses } from "../content";
import { Math } from "../components/ui/Math";
import { Md } from "../components/ui/Md";
import { useT } from "../i18n/ui";
import { href } from "../lib/router";

export function FormulasPage() {
  const [q, setQ] = useState("");
  const { lang, t } = useT();
  const groups = useMemo(
    () =>
      getCourses(lang).flatMap((c) =>
        c.lectures.filter((l) => l.keyFormulas.length > 0).map((l) => ({ course: c, lecture: l })),
      ),
    [lang],
  );

  const filtered = q.trim()
    ? groups.filter(
        ({ lecture }) =>
          lecture.title.toLowerCase().includes(q.toLowerCase()) ||
          lecture.keyFormulas.some((f) => f.name.toLowerCase().includes(q.toLowerCase())),
      )
    : groups;

  return (
    <div>
      <div className="page-head">
        <div className="chip copper" style={{ marginBottom: 10 }}>
          {t("formulas.chip")}
        </div>
        <h1>{t("formulas.title")}</h1>
        <p>{t("formulas.text")}</p>
        <input
          type="text"
          placeholder={t("formulas.search")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ marginTop: 14, width: "min(420px, 100%)" }}
        />
      </div>

      {filtered.map(({ course, lecture }) => (
        <div key={lecture.id} className="formula-group">
          <h3>
            <span className="chip">{t("app.course", { n: course.id })}</span>
            <a href={href.lecture(course.id, lecture.number)} style={{ color: "inherit" }}>
              {lecture.number}. {lecture.title}
            </a>
          </h3>
          <div className="card">
            {lecture.keyFormulas.map((f, i) => (
              <div key={i} className="formula-item">
                <div>
                  <div className="fi-name">{f.name}</div>
                  {f.where && (
                    <div className="fi-where">
                      <Md text={f.where} />
                    </div>
                  )}
                </div>
                <div className="fi-tex">
                  <Math tex={f.tex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {filtered.length === 0 && <div className="empty-note">{t("formulas.empty")}</div>}
    </div>
  );
}
