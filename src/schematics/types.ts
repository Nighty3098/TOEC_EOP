/** Описание электрической схемы или графика как данных (без React).
 *  Один и тот же спек рисуется и в тренажёре, и в тестах, и в EIOS. */

export type SchItem =
  | { t: "wire"; d: string; dim?: boolean }
  | {
      t: "res";
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      label?: string;
      value?: string;
      dim?: boolean;
      selected?: boolean;
    }
  | { t: "ind"; x1: number; y1: number; x2: number; y2: number; label?: string; value?: string; dim?: boolean }
  | { t: "cap"; x1: number; y1: number; x2: number; y2: number; label?: string; value?: string; dim?: boolean }
  | { t: "src"; x: number; y: number; label?: string; value?: string; ac?: boolean; vertical?: boolean }
  | { t: "isrc"; x: number; y: number; label?: string; value?: string }
  | { t: "gnd"; x: number; y: number }
  | { t: "dot"; x: number; y: number; label?: string; dx?: number; dy?: number }
  | { t: "arrow"; x1: number; y1: number; x2: number; y2: number; label?: string; color?: string }
  | {
      t: "text";
      x: number;
      y: number;
      text: string;
      anchor?: "start" | "middle" | "end";
      size?: number;
      mono?: boolean;
      color?: string;
      bold?: boolean;
    }
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; dash?: boolean; dim?: boolean; color?: string }
  | { t: "poly"; points: Array<[number, number]>; color?: string; dash?: boolean; fill?: string; closed?: boolean }
  | {
      t: "rect";
      x: number;
      y: number;
      w: number;
      h: number;
      fill?: string;
      stroke?: string;
      dash?: boolean;
      opacity?: number;
    }
  | { t: "opamp"; x: number; y: number; label?: string }
  | { t: "diode"; x1: number; y1: number; x2: number; y2: number; label?: string; value?: string }
  | { t: "switch"; x1: number; y1: number; x2: number; y2: number; open?: boolean; label?: string }
  | { t: "core"; x1: number; y1: number; x2: number; y2: number }
  | { t: "dotmark"; x: number; y: number; filled?: boolean }
  | { t: "axis"; x1: number; y1: number; x2: number; y2: number; label?: string }
  | { t: "circle"; x: number; y: number; r: number; fill?: string; stroke?: string };

export interface SchematicSpec {
  width?: number;
  height?: number;
  /** Подпись для доступности. */
  label?: string;
  items: SchItem[];
}

/** Число без лишних нулей: 50, 2.5, 0.125. */
export function fmt(v: number, digits = 3): string {
  return String(Number(v.toFixed(digits)));
}
