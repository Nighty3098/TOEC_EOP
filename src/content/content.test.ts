import katex from "katex";
import { describe, expect, it } from "vitest";
import { coursesByLang } from "./index";
import { SIM_IDS } from "../components/sims/SimHost";
import type { Block, Course, Lecture, QuizQuestion } from "./types";
import type { Lang as UiLang } from "../lib/progress";

const langs: UiLang[] = ["ru", "en"];

/** Все TeX-строки лекции (включая формулы внутри markdown-текста). */
function collectTex(lecture: Lecture): { tex: string; where: string }[] {
  const out: { tex: string; where: string }[] = [];
  const fromMd = (md: string, where: string) => {
    // $$...$$ и $...$
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(md))) {
      out.push({ tex: m[1] ?? m[2], where });
    }
  };
  const fromQ = (q: QuizQuestion, where: string) => {
    fromMd(q.prompt, where);
    q.options.forEach((o) => fromMd(o.text, where));
    fromMd(q.explanation, where);
    if (q.hint) fromMd(q.hint, where);
  };
  const fromBlock = (b: Block, where: string) => {
    switch (b.type) {
      case "text":
      case "keyIdea":
      case "warning":
        fromMd(b.md, where);
        break;
      case "formula":
        out.push({ tex: b.tex, where });
        if (b.caption) fromMd(b.caption, where);
        break;
      case "table":
        b.head.forEach((h) => fromMd(h, where));
        b.rows.flat().forEach((c) => fromMd(c, where));
        break;
      case "example":
        fromMd(b.title, where);
        fromMd(b.md, where);
        if (b.solution) fromMd(b.solution, where);
        break;
      case "check":
        fromQ(b.question, where);
        break;
      default:
        break;
    }
  };
  lecture.sections.forEach((s) => {
    s.blocks.forEach((b, i) => fromBlock(b, `${lecture.id}/${s.id}/block${i}`));
  });
  lecture.keyFormulas.forEach((f, i) => out.push({ tex: f.tex, where: `${lecture.id}/formula${i}` }));
  lecture.quiz.forEach((q) => fromQ(q, `${lecture.id}/quiz/${q.id}`));
  return out;
}

function allQuestions(l: Lecture): QuizQuestion[] {
  return [
    ...l.quiz,
    ...l.sections.flatMap((s) =>
      s.blocks.filter((b) => b.type === "check").map((b) => (b as Extract<Block, { type: "check" }>).question),
    ),
  ];
}

describe("Контент лекций", () => {
  for (const lang of langs) {
    const courses = coursesByLang[lang];

    it(`[${lang}] два курса, все лекции пронумерованы подряд`, () => {
      expect(courses).toHaveLength(2);
      for (const c of courses) {
        expect(c.lectures.length).toBeGreaterThan(0);
        c.lectures.forEach((l, i) => {
          expect(l.number).toBe(i + 1);
          expect(l.course).toBe(c.id);
        });
      }
    });

    it(`[${lang}] все лекции содержательны`, () => {
      for (const c of courses) {
        for (const l of c.lectures) {
          expect(l.sections.length, l.id).toBeGreaterThanOrEqual(3);
          expect(l.quiz.length, l.id).toBeGreaterThanOrEqual(5);
          expect(l.keyFormulas.length, l.id).toBeGreaterThanOrEqual(3);
          expect(l.summary.length, l.id).toBeGreaterThanOrEqual(2);
          expect(l.goals.length, l.id).toBeGreaterThanOrEqual(2);
        }
      }
    });

    it(`[${lang}] id лекций и вопросов уникальны`, () => {
      const ids = new Set<string>();
      const qids = new Set<string>();
      for (const c of courses) {
        for (const l of c.lectures) {
          expect(ids.has(l.id), `дубликат лекции ${l.id}`).toBe(false);
          ids.add(l.id);
          for (const q of allQuestions(l)) {
            expect(qids.has(q.id), `дубликат вопроса ${q.id}`).toBe(false);
            qids.add(q.id);
          }
        }
      }
    });

    it(`[${lang}] у каждого вопроса правильный вариант есть среди вариантов`, () => {
      for (const c of courses) {
        for (const l of c.lectures) {
          for (const q of allQuestions(l)) {
            expect(q.options.length, q.id).toBeGreaterThanOrEqual(2);
            expect(q.options.map((o) => o.id), q.id).toContain(q.correct);
            expect(q.explanation.length, q.id).toBeGreaterThan(10);
            const optIds = q.options.map((o) => o.id);
            expect(new Set(optIds).size, q.id).toBe(optIds.length);
          }
        }
      }
    });

    it(`[${lang}] все симуляции из контента существуют`, () => {
      for (const c of courses) {
        for (const l of c.lectures) {
          for (const sec of l.sections) {
            for (const b of sec.blocks) {
              if (b.type === "sim") {
                expect(SIM_IDS, `${l.id}/${sec.id}: ${b.id}`).toContain(b.id);
              }
            }
          }
        }
      }
    });

    it(`[${lang}] все формулы корректны для KaTeX`, () => {
      const errors: string[] = [];
      for (const c of courses) {
        for (const l of c.lectures) {
          for (const { tex, where } of collectTex(l)) {
            try {
              katex.renderToString(tex, { throwOnError: true, strict: false, displayMode: false });
            } catch (e) {
              errors.push(`${where}: ${tex} → ${(e as Error).message}`);
            }
          }
        }
      }
      expect(errors).toEqual([]);
    });
  }

  it("английская версия структурно совпадает с русской", () => {
    const ru = coursesByLang.ru;
    const en = coursesByLang.en;
    expect(en).toHaveLength(ru.length);
    for (let ci = 0; ci < ru.length; ci++) {
      const rc: Course = ru[ci];
      const ec: Course = en[ci];
      expect(ec.lectures, `course ${rc.id}`).toHaveLength(rc.lectures.length);
      for (let li = 0; li < rc.lectures.length; li++) {
        const rl = rc.lectures[li];
        const el = ec.lectures[li];
        expect(el.id, `lecture ${li}`).toBe(rl.id);
        expect(el.number).toBe(rl.number);
        expect(el.goals.length, rl.id).toBe(rl.goals.length);
        expect(el.summary.length, rl.id).toBe(rl.summary.length);
        expect(el.keyFormulas.length, rl.id).toBe(rl.keyFormulas.length);
        expect(el.sections.length, rl.id).toBe(rl.sections.length);
        for (let si = 0; si < rl.sections.length; si++) {
          const rs = rl.sections[si];
          const es = el.sections[si];
          expect(es.id).toBe(rs.id);
          expect(es.title.length, `${rl.id}/${rs.id}`).toBeGreaterThan(0);
          expect(es.blocks.length, `${rl.id}/${rs.id}`).toBe(rs.blocks.length);
          for (let bi = 0; bi < rs.blocks.length; bi++) {
            const rb = rs.blocks[bi];
            const eb = es.blocks[bi];
            expect(eb.type, `${rl.id}/${rs.id}/block${bi}`).toBe(rb.type);
            if (rb.type === "check" && eb.type === "check") {
              expect(eb.question.id).toBe(rb.question.id);
              expect(eb.question.correct).toBe(rb.question.correct);
              expect(eb.question.options.map((o) => o.id)).toEqual(rb.question.options.map((o) => o.id));
            }
          }
        }
        expect(el.quiz.length, rl.id).toBe(rl.quiz.length);
        for (let qi = 0; qi < rl.quiz.length; qi++) {
          const rq = rl.quiz[qi];
          const eq = el.quiz[qi];
          expect(eq.id).toBe(rq.id);
          expect(eq.correct).toBe(rq.correct);
          expect(eq.options.map((o) => o.id)).toEqual(rq.options.map((o) => o.id));
        }
      }
    }
  });
});
