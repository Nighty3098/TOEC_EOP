import { useMemo, useState } from "react";
import { glossary } from "../content/glossary";
import { glossaryEn } from "../content/glossary.en";
import { Md } from "../components/ui/Md";
import { useT } from "../i18n/ui";

export function GlossaryPage() {
  const [q, setQ] = useState("");
  const { lang, t } = useT();
  const terms = lang === "ru" ? glossary : glossaryEn;
  const list = useMemo(() => {
    const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term, lang === "ru" ? "ru" : "en"));
    if (!q.trim()) return sorted;
    const s = q.toLowerCase();
    return sorted.filter((t) => t.term.toLowerCase().includes(s) || t.definition.toLowerCase().includes(s));
  }, [q, terms]);

  return (
    <div>
      <div className="page-head">
        <div className="chip copper" style={{ marginBottom: 10 }}>
          {t("glossary.chip")}
        </div>
        <h1>{t("glossary.title")}</h1>
        <p>{t("glossary.text")}</p>
        <input
          type="text"
          placeholder={t("glossary.search")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ marginTop: 14, width: "min(420px, 100%)" }}
        />
      </div>
      {list.map((t) => (
        <dl key={t.term} className="card term">
          <dt>
            {t.term} {t.notation && <span className="chip" style={{ marginLeft: 8 }}>{t.notation}</span>}
          </dt>
          <dd>
            <Md text={t.definition} />
          </dd>
        </dl>
      ))}
      {list.length === 0 && <div className="empty-note">{t("glossary.empty")}</div>}
    </div>
  );
}
