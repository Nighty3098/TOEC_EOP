import type { SchematicSpec } from "./types";
import { questionSchematics } from "./questionSchematics";
import { Schematic } from "./Schematic";
import { useT } from "../i18n/ui";

/** Схема к вопросу: явная из контента или из общего реестра по id. */
export function QuestionSchematic({ id, spec }: { id?: string; spec?: SchematicSpec }) {
  const { lang } = useT();
  const resolved = spec ?? (id ? questionSchematics[id] : undefined);
  if (!resolved) return null;
  return (
    <div className="q-schematic">
      <Schematic spec={resolved} lang={lang} />
    </div>
  );
}
