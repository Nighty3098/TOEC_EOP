import type { SchematicSpec } from "./types";
import { questionSchematicsCourse1 } from "./questionSchematics.c1";
import { questionSchematicsCourse2 } from "./questionSchematics.c2";
import { questionSchematicsEios } from "./questionSchematics.eios";

/** Схемы для вопросов тестов и EIOS, ключ — id вопроса.
 *  Хранятся отдельно от контента, потому что вопросов много и один id общий для RU/EN. */
export const questionSchematics: Record<string, SchematicSpec> = {
  ...questionSchematicsCourse1,
  ...questionSchematicsCourse2,
  ...questionSchematicsEios,
};
