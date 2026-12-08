import type { ReactNode } from "react";
import { useT } from "../../i18n/ui";
import type { Lang } from "../../lib/progress";

export interface Series {
  points: [number, number][];
  color: string;
  label?: string;
  dashed?: boolean;
  width?: number;
}

interface PlotProps {
  width?: number;
  height?: number;
  xMin?: number;
  xMax: number;
  yMin?: number;
  yMax?: number;
  series: Series[];
  xLabel?: string;
  yLabel?: string;
  /** Дополнительная разметка поверх графика (точки, линии). */
  overlay?: ReactNode;
  markers?: { x: number; y: number; label?: string; color?: string }[];
  yTicks?: number[];
  grid?: boolean;
}

const PAD = { l: 52, r: 18, t: 16, b: 34 };

export function Plot({
  width = 560,
  height = 260,
  xMin = 0,
  xMax,
  yMin,
  yMax,
  series,
  xLabel,
  yLabel,
  overlay,
  markers,
  yTicks,
  grid = true,
}: PlotProps) {
  const { lang } = useT();
  const allY = series.flatMap((s) => s.points.map((p) => p[1]));
  const lo = yMin ?? Math.min(0, ...allY);
  const hi = yMax ?? Math.max(...allY, 0.001);
  const spanY = hi - lo || 1;
  const innerW = width - PAD.l - PAD.r;
  const innerH = height - PAD.t - PAD.b;
  const sx = (x: number) => PAD.l + ((x - xMin) / (xMax - xMin)) * innerW;
  const sy = (y: number) => PAD.t + innerH - ((y - lo) / spanY) * innerH;

  const yTickList = yTicks ?? niceTicks(lo, hi, 5);
  const xTickList = niceTicks(xMin, xMax, 6);

  const pathOf = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="sim-svg" role="img">
      {grid && (
        <g>
          {xTickList.map((t) => (
            <line key={`gx${t}`} x1={sx(t)} x2={sx(t)} y1={PAD.t} y2={PAD.t + innerH} stroke="var(--line)" strokeDasharray="2 4" strokeWidth={1} opacity={0.7} />
          ))}
          {yTickList.map((t) => (
            <line key={`gy${t}`} x1={PAD.l} x2={PAD.l + innerW} y1={sy(t)} y2={sy(t)} stroke="var(--line)" strokeDasharray="2 4" strokeWidth={1} opacity={0.7} />
          ))}
        </g>
      )}
      {/* оси */}
      <line x1={PAD.l} x2={PAD.l + innerW} y1={sy(Math.max(lo, Math.min(hi, 0)))} y2={sy(Math.max(lo, Math.min(hi, 0)))} stroke="var(--ink-3)" strokeWidth={1.2} />
      <line x1={sx(Math.max(xMin, 0))} x2={sx(Math.max(xMin, 0))} y1={PAD.t} y2={PAD.t + innerH} stroke="var(--ink-3)" strokeWidth={1.2} />
      {xTickList.map((t) => (
        <text key={`tx${t}`} x={sx(t)} y={height - 12} textAnchor="middle" fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
          {fmt(t, lang)}
        </text>
      ))}
      {yTickList.map((t) => (
        <text key={`ty${t}`} x={PAD.l - 7} y={sy(t) + 3.5} textAnchor="end" fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
          {fmt(t, lang)}
        </text>
      ))}
      {xLabel && (
        <text x={PAD.l + innerW / 2} y={height - 1} textAnchor="middle" fontSize={10.5} fill="var(--ink-3)" fontFamily="var(--mono)">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={12} y={PAD.t + innerH / 2} textAnchor="middle" fontSize={10.5} fill="var(--ink-3)" fontFamily="var(--mono)" transform={`rotate(-90 12 ${PAD.t + innerH / 2})`}>
          {yLabel}
        </text>
      )}
      {series.map((s, i) => (
        <path
          key={i}
          d={pathOf(s.points)}
          fill="none"
          stroke={s.color}
          strokeWidth={s.width ?? 2}
          strokeDasharray={s.dashed ? "5 4" : undefined}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
      {markers?.map((m, i) => (
        <g key={i}>
          <circle cx={sx(m.x)} cy={sy(m.y)} r={3.5} fill={m.color ?? "var(--copper)"} stroke="var(--card)" strokeWidth={1.4} />
          {m.label && (
            <text x={sx(m.x) + 6} y={sy(m.y) - 6} fontSize={10} fill={m.color ?? "var(--copper)"} fontFamily="var(--mono)">
              {m.label}
            </text>
          )}
        </g>
      ))}
      {overlay}
      {/* легенда */}
      {series.some((s) => s.label) && (
        <g>
          {series
            .filter((s) => s.label)
            .map((s, i) => (
              <g key={i} transform={`translate(${PAD.l + 8}, ${PAD.t + 10 + i * 15})`}>
                <rect width={9} height={9} y={-7.5} rx={2} fill={s.color} />
                <text x={14} fontSize={10.5} fill="var(--ink-2)" fontFamily="var(--mono)">
                  {s.label}
                </text>
              </g>
            ))}
        </g>
      )}
    </svg>
  );
}

function niceTicks(lo: number, hi: number, count: number): number[] {
  if (hi === lo) return [lo];
  const span = hi - lo;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const start = Math.ceil(lo / step) * step;
  const out: number[] = [];
  for (let v = start; v <= hi + step * 0.001; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

export function fmt(v: number, lang: Lang = "ru"): string {
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= 1e6) return (v / 1e6).toFixed(a >= 1e7 ? 0 : 1) + "M";
  if (a >= 1e3) return (v / 1e3).toFixed(a >= 1e4 ? 0 : 1) + "k";
  if (a >= 1) return Number(v.toFixed(2)).toString();
  if (a >= 1e-3) return Number((v * 1e3).toFixed(2)) + (lang === "ru" ? "м" : "m");
  if (a >= 1e-6) return Number((v * 1e6).toFixed(2)) + (lang === "ru" ? "мк" : "µ");
  return v.toExponential(1);
}
