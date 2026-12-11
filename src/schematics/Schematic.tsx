import type { SchItem, SchematicSpec } from "./types";
import type { Lang } from "../lib/progress";
import { localizeSchText } from "./labels";
import {
  SvgFrame,
  Wire,
  NodeDot,
  Source,
  CurrentSource,
  Ground,
  CurrentArrow,
} from "../components/sims/schematic";

const ink = "var(--ink-2)";
const copper = "var(--copper)";
const teal = "var(--teal)";
const lineDim = "var(--line-2)";

/** Геометрия отрезка: единичный вектор, нормаль и длина. */
function geom(x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return { len, ux, uy, nx: uy, ny: -ux };
}

function ElementLabel({ x, y, label, value, color = ink }: { x: number; y: number; label?: string; value?: string; color?: string }) {
  if (!label && !value) return null;
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={11} fill={color} fontFamily="var(--mono)" fontWeight={600}>
      {label}
      {value ? ` ${value}` : ""}
    </text>
  );
}

/** Куда сместить подпись: над горизонтальным элементом, справа от вертикального. */
function labelDir(nx: number, ny: number): [number, number] {
  if (Math.abs(ny) > 0.9) return [0, -1];
  if (Math.abs(nx) > 0.9) return [1, 0];
  return ny > 0 ? [-nx, -ny] : [nx, ny];
}

/** Резистор под любым углом (зигзаг вдоль отрезка). */
function OrientedResistor({
  x1,
  y1,
  x2,
  y2,
  label,
  value,
  dim = false,
  selected = false,
}: Extract<SchItem, { t: "res" }>) {
  const { len, ux, uy, nx, ny } = geom(x1, y1, x2, y2);
  const n = 6;
  const amp = 6;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * len;
    const off = i === 0 || i === n ? 0 : i % 2 === 0 ? -amp : amp;
    pts.push(`${x1 + ux * t + nx * off},${y1 + uy * t + ny * off}`);
  }
  const mx = x1 + (x2 - x1) / 2;
  const my = y1 + (y2 - y1) / 2;
  const [lx, ly] = labelDir(nx, ny);
  const color = dim ? "var(--line-2)" : selected ? copper : ink;
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      <ElementLabel x={mx + lx * 13} y={my + ly * 13 + 4} label={label} value={value} color={dim ? "var(--ink-3)" : ink} />
    </g>
  );
}

/** Катушка индуктивности под любым углом. */
function OrientedInductor({ x1, y1, x2, y2, label, value, dim = false }: Extract<SchItem, { t: "ind" }>) {
  const { len, ux, uy, nx, ny } = geom(x1, y1, x2, y2);
  const n = 3;
  const r = len / (2 * n);
  let d = "";
  for (let i = 0; i < n; i++) {
    const ax = x1 + ux * i * 2 * r;
    const ay = y1 + uy * i * 2 * r;
    const bx = x1 + ux * (i + 1) * 2 * r;
    const by = y1 + uy * (i + 1) * 2 * r;
    d += `M${ax},${ay} A${r},${r} 0 0 1 ${bx},${by} `;
  }
  const mx = x1 + (x2 - x1) / 2;
  const my = y1 + (y2 - y1) / 2;
  const [lx, ly] = labelDir(nx, ny);
  return (
    <g>
      <path d={d} fill="none" stroke={dim ? "var(--line-2)" : ink} strokeWidth={1.8} />
      <ElementLabel x={mx + lx * 13} y={my + ly * 13 + 4} label={label} value={value} />
    </g>
  );
}

/** Конденсатор под любым углом. */
function OrientedCapacitor({ x1, y1, x2, y2, label, value, dim = false }: Extract<SchItem, { t: "cap" }>) {
  const { ux, uy, nx, ny } = geom(x1, y1, x2, y2);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  const gap = 5;
  const plate = 9;
  const color = dim ? "var(--line-2)" : ink;
  const p1x = cx - ux * gap;
  const p1y = cy - uy * gap;
  const p2x = cx + ux * gap;
  const p2y = cy + uy * gap;
  const [lx, ly] = labelDir(nx, ny);
  return (
    <g>
      <line x1={p1x - nx * plate} y1={p1y - ny * plate} x2={p1x + nx * plate} y2={p1y + ny * plate} stroke={color} strokeWidth={2} />
      <line x1={p2x - nx * plate} y1={p2y - ny * plate} x2={p2x + nx * plate} y2={p2y + ny * plate} stroke={color} strokeWidth={2} />
      <line x1={x1} y1={y1} x2={p1x} y2={p1y} stroke={color} strokeWidth={1.8} />
      <line x1={p2x} y1={p2y} x2={x2} y2={y2} stroke={color} strokeWidth={1.8} />
      <ElementLabel x={cx + lx * 14} y={cy + ly * 14 + 4} label={label} value={value} />
    </g>
  );
}

function Text({
  x,
  y,
  text,
  anchor = "start",
  size = 11,
  mono = true,
  color = ink,
  bold = true,
}: Extract<SchItem, { t: "text" }>) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fill={color}
      fontFamily={mono ? "var(--mono)" : "inherit"}
      fontWeight={bold ? 600 : 400}
    >
      {text}
    </text>
  );
}

function OpAmp({ x, y, label }: Extract<SchItem, { t: "opamp" }>) {
  const h = 24;
  const w = 42;
  return (
    <g>
      <path d={`M${x},${y - h} L${x},${y + h} L${x + w},${y} Z`} fill="var(--card)" stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
      <text x={x + 7} y={y - 9} fontSize={12} fill={ink} fontFamily="var(--mono)" fontWeight={700}>
        +
      </text>
      <text x={x + 7} y={y + 13} fontSize={14} fill={ink} fontFamily="var(--mono)" fontWeight={700}>
        −
      </text>
      {label && (
        <text x={x + w / 2} y={y + h + 14} textAnchor="middle" fontSize={11} fill={ink} fontFamily="var(--mono)" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

function Diode({ x1, y1, x2, y2, label, value }: Extract<SchItem, { t: "diode" }>) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const s = 8;
  const px = -uy;
  const py = ux;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth={1.8} />
      <polygon
        points={`${mx - ux * s},${my - uy * s} ${mx + px * s},${my + py * s} ${mx - px * s},${my - py * s}`}
        fill="var(--card)"
        stroke={ink}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <line x1={mx + ux * s} y1={my + uy * s - px * s} x2={mx + ux * s} y2={my + uy * s + px * s} stroke={ink} strokeWidth={2} />
      {(label || value) && (
        <text
          x={mx - px * 14}
          y={my - py * 14 + 4}
          textAnchor="middle"
          fontSize={11}
          fill={ink}
          fontFamily="var(--mono)"
          fontWeight={600}
          transform={`rotate(${(ang * 180) / Math.PI} ${mx} ${my})`}
        >
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

function Switch({ x1, y1, x2, y2, open = true, label }: Extract<SchItem, { t: "switch" }>) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const endX = open ? x1 + ux * len * 0.82 + px * 13 : x2;
  const endY = open ? y1 + uy * len * 0.82 + py * 13 : y2;
  return (
    <g>
      <circle cx={x1} cy={y1} r={2.6} fill={ink} />
      <circle cx={x2} cy={y2} r={2.6} fill={ink} />
      <line x1={x1} y1={y1} x2={endX} y2={endY} stroke={ink} strokeWidth={1.8} strokeLinecap="round" />
      {label && (
        <text x={(x1 + x2) / 2} y={Math.min(y1, y2) - 9} textAnchor="middle" fontSize={11} fill={ink} fontFamily="var(--mono)" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

function Axis({ x1, y1, x2, y2, label }: Extract<SchItem, { t: "axis" }>) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const s = 7;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth={1.5} />
      <path
        d={`M${x2},${y2} l${-s * Math.cos(ang - 0.4)},${-s * Math.sin(ang - 0.4)} M${x2},${y2} l${-s * Math.cos(ang + 0.4)},${-s * Math.sin(ang + 0.4)}`}
        stroke={ink}
        strokeWidth={1.5}
        fill="none"
      />
      {label && (
        <text x={x2} y={y2 + 15} textAnchor="middle" fontSize={11} fill={ink} fontFamily="var(--mono)" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

function Item({ it, lang }: { it: SchItem; lang: Lang }) {
  const tr = (s?: string) => (s ? localizeSchText(s, lang) : s);
  switch (it.t) {
    case "wire":
      return <Wire d={it.d} dim={it.dim} />;
    case "res":
      return <OrientedResistor {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "ind":
      return <OrientedInductor {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "cap":
      return <OrientedCapacitor {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "src":
      return <Source {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "isrc":
      return <CurrentSource {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "gnd":
      return <Ground {...it} />;
    case "dot":
      return <NodeDot {...it} label={tr(it.label)} />;
    case "arrow":
      return <CurrentArrow {...it} label={tr(it.label)} />;
    case "text":
      return <Text {...it} text={tr(it.text) ?? it.text} />;
    case "line":
      return (
        <line
          x1={it.x1}
          y1={it.y1}
          x2={it.x2}
          y2={it.y2}
          stroke={it.color ?? (it.dim ? lineDim : ink)}
          strokeWidth={1.5}
          strokeDasharray={it.dash ? "5 5" : undefined}
          strokeLinecap="round"
        />
      );
    case "poly": {
      const points = it.points.map((p) => p.join(",")).join(" ");
      const common = {
        points,
        fill: it.fill ?? "none",
        stroke: it.color ?? ink,
        strokeWidth: 1.8,
        strokeDasharray: it.dash ? "6 5" : undefined,
      };
      return it.closed ? <polygon {...common} /> : <polyline {...common} strokeLinejoin="round" strokeLinecap="round" />;
    }
    case "rect":
      return (
        <rect
          x={it.x}
          y={it.y}
          width={it.w}
          height={it.h}
          fill={it.fill ?? "none"}
          stroke={it.stroke ?? "none"}
          strokeWidth={1.3}
          strokeDasharray={it.dash ? "5 5" : undefined}
          opacity={it.opacity ?? 1}
        />
      );
    case "opamp":
      return <OpAmp {...it} label={tr(it.label)} />;
    case "diode":
      return <Diode {...it} label={tr(it.label)} value={tr(it.value)} />;
    case "switch":
      return <Switch {...it} label={tr(it.label)} />;
    case "core":
      return (
        <g>
          <line x1={it.x1} y1={it.y1} x2={it.x2} y2={it.y2} stroke={ink} strokeWidth={1.6} />
          <line x1={it.x1 + 5} y1={it.y1} x2={it.x2 + 5} y2={it.y2} stroke={ink} strokeWidth={1.6} />
        </g>
      );
    case "dotmark":
      return <circle cx={it.x} cy={it.y} r={3.4} fill={it.filled === false ? "var(--card)" : copper} stroke={copper} strokeWidth={1.6} />;
    case "axis":
      return <Axis {...it} label={tr(it.label)} />;
    case "circle":
      return <circle cx={it.x} cy={it.y} r={it.r} fill={it.fill ?? "none"} stroke={it.stroke ?? ink} strokeWidth={1.6} />;
    default:
      return null;
  }
}

export function Schematic({ spec, lang = "ru" }: { spec: SchematicSpec; lang?: Lang }) {
  const width = spec.width ?? 560;
  const height = spec.height ?? 200;
  return (
    <SvgFrame width={width} height={height}>
      <title>{localizeSchText(spec.label ?? "Электрическая схема", lang)}</title>
      {spec.items.map((it, i) => (
        <Item it={it} lang={lang} key={i} />
      ))}
    </SvgFrame>
  );
}

export { copper, teal, ink };
