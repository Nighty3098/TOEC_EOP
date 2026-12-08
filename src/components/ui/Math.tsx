import katex from "katex";
import { useMemo } from "react";

interface MathProps {
  tex: string;
  display?: boolean;
}

/** Формула KaTeX. Бросает ошибку в консоль вместо падения интерфейса. */
export function Math({ tex, display = false }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: "html",
      });
    } catch (e) {
      console.error("KaTeX error", tex, e);
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={display ? "math-display" : "math-inline"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
