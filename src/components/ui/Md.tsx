import { Fragment, type ReactNode } from "react";
import { Math } from "./Math";

/**
 * Мини-Markdown для контента лекций.
 * Поддерживает: **жирный**, *курсив*, `код`, $формула$, $$блочная формула$$,
 * переносы строк, списки вида «- », нумерованные строки и таблицы не нужны.
 */
export function Md({ text }: { text: string }) {
  return <>{renderText(text)}</>;
}

function renderText(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const lines = text.split("\n");
  let key = 0;

  lines.forEach((line, i) => {
    const trimmed = line.trimStart();
    const indent = line.length - trimmed.length;

    if (trimmed.startsWith("- ")) {
      out.push(
        <div key={key++} className="md-li" style={{ paddingLeft: 8 + indent * 4 }}>
          <span className="md-bullet">•</span>
          <span>{renderInline(trimmed.slice(2), key)}</span>
        </div>,
      );
    } else {
      out.push(
        <span key={key++}>
          {renderInline(line, key)}
          {i < lines.length - 1 && <br />}
        </span>,
      );
    }
  });

  return out;
}

function renderInline(text: string, seed: number): ReactNode[] {
  // Сначала блочные и inline-формулы, затем жирный/курсив/код.
  const tokens: ReactNode[] = [];
  let rest = text;
  let k = seed * 1000;

  const pushPlain = (s: string) => {
    if (!s) return;
    // жирный, курсив, код
    const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/;
    let m: RegExpExecArray | null;
    let left = s;
    while ((m = re.exec(left))) {
      if (m.index > 0) tokens.push(left.slice(0, m.index));
      const t = m[0];
      if (t.startsWith("**")) tokens.push(<strong key={k++}>{t.slice(2, -2)}</strong>);
      else if (t.startsWith("`")) tokens.push(<code key={k++}>{t.slice(1, -1)}</code>);
      else tokens.push(<em key={k++}>{t.slice(1, -1)}</em>);
      left = left.slice(m.index + t.length);
    }
    if (left) tokens.push(left);
  };

  // Разбор $...$ и $$...$$
  let idx = 0;
  while (idx < rest.length) {
    const start = rest.indexOf("$", idx);
    if (start === -1) {
      pushPlain(rest.slice(idx));
      break;
    }
    const isDisplay = rest.startsWith("$$", start);
    const open = isDisplay ? "$$" : "$";
    const end = rest.indexOf(open, start + open.length);
    if (end === -1) {
      pushPlain(rest.slice(idx));
      break;
    }
    pushPlain(rest.slice(idx, start));
    const tex = rest.slice(start + open.length, end);
    tokens.push(<Math key={k++} tex={tex} display={isDisplay} />);
    idx = end + open.length;
  }

  return tokens.map((t, i) => <Fragment key={i}>{t}</Fragment>);
}
