import type { ReactNode } from "react";

/** Примитивы для рисования электрических схем в SVG. */

const ink = "var(--ink-2)";
const copper = "var(--copper)";
const accent = "var(--teal)";

export function Wire({ d, dim = false }: { d: string; dim?: boolean }) {
  return <path d={d} fill="none" stroke={dim ? "var(--line-2)" : ink} strokeWidth={1.8} strokeLinecap="round" />;
}

export function NodeDot({ x, y, label, dx = 2, dy = -8 }: { x: number; y: number; label?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={3.2} fill={ink} />
      {label && (
        <text x={x + dx} y={y + dy} fontSize={11} fill="var(--ink-2)" fontFamily="var(--mono)" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Резистор между двумя точками (горизонтально или вертикально). */
export function Resistor({
  x1,
  y1,
  x2,
  y2,
  label,
  value,
  dim = false,
  selected = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  value?: string;
  dim?: boolean;
  selected?: boolean;
}) {
  const horiz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const len = horiz ? x2 - x1 : y2 - y1;
  const n = 6;
  const amp = 6;
  const seg = len / n;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i * seg;
    const off = i === 0 || i === n ? 0 : (i % 2 === 0 ? -amp : amp);
    pts.push(horiz ? `${x1 + t},${y1 + off}` : `${x1 + off},${y1 + t}`);
  }
  const color = dim ? "var(--line-2)" : selected ? copper : ink;
  const lx = horiz ? (x1 + x2) / 2 : x1;
  const ly = horiz ? y1 : (y1 + y2) / 2;
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      {(label || value) && (
        <text
          x={horiz ? lx : lx + 13}
          y={horiz ? ly - 11 : ly}
          textAnchor={horiz ? "middle" : "start"}
          fontSize={11}
          fill={dim ? "var(--ink-3)" : "var(--ink-2)"}
          fontFamily="var(--mono)"
          fontWeight={600}
        >
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

/** Катушка индуктивности: дуги. */
export function Inductor({
  x1,
  y1,
  x2,
  y2,
  label,
  value,
  dim = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  value?: string;
  dim?: boolean;
}) {
  const horiz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const len = horiz ? x2 - x1 : y2 - y1;
  const n = 3;
  const r = len / (2 * n);
  let d = "";
  for (let i = 0; i < n; i++) {
    if (horiz) {
      d += `M${x1 + i * 2 * r},${y1} A${r},${r} 0 0 1 ${x1 + (i + 1) * 2 * r},${y1} `;
    } else {
      d += `M${x1},${y1 + i * 2 * r} A${r},${r} 0 0 1 ${x1},${y1 + (i + 1) * 2 * r} `;
    }
  }
  const lx = horiz ? (x1 + x2) / 2 : x1;
  const ly = horiz ? y1 : (y1 + y2) / 2;
  return (
    <g>
      <path d={d} fill="none" stroke={dim ? "var(--line-2)" : ink} strokeWidth={1.8} />
      {(label || value) && (
        <text x={horiz ? lx : lx + 13} y={horiz ? ly - 11 : ly} textAnchor={horiz ? "middle" : "start"} fontSize={11} fill="var(--ink-2)" fontFamily="var(--mono)" fontWeight={600}>
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

/** Конденсатор. */
export function Capacitor({
  x1,
  y1,
  x2,
  y2,
  label,
  value,
  dim = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  value?: string;
  dim?: boolean;
}) {
  const horiz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const gap = 5;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  const color = dim ? "var(--line-2)" : ink;
  const plate = horiz ? (
    <>
      <line x1={cx - gap} y1={y1 - 9} x2={cx - gap} y2={y1 + 9} stroke={color} strokeWidth={2} />
      <line x1={cx + gap} y1={y1 - 9} x2={cx + gap} y2={y1 + 9} stroke={color} strokeWidth={2} />
      <line x1={x1} y1={y1} x2={cx - gap} y2={y1} stroke={color} strokeWidth={1.8} />
      <line x1={cx + gap} y1={y1} x2={x2} y2={y1} stroke={color} strokeWidth={1.8} />
    </>
  ) : (
    <>
      <line x1={x1 - 9} y1={cy - gap} x2={x1 + 9} y2={cy - gap} stroke={color} strokeWidth={2} />
      <line x1={x1 - 9} y1={cy + gap} x2={x1 + 9} y2={cy + gap} stroke={color} strokeWidth={2} />
      <line x1={x1} y1={y1} x2={x1} y2={cy - gap} stroke={color} strokeWidth={1.8} />
      <line x1={x1} y1={cy + gap} x2={x2} y2={y2} stroke={color} strokeWidth={1.8} />
    </>
  );
  return (
    <g>
      {plate}
      {(label || value) && (
        <text x={horiz ? cx : cx + 14} y={horiz ? cy - 13 : cy} textAnchor={horiz ? "middle" : "start"} fontSize={11} fill="var(--ink-2)" fontFamily="var(--mono)" fontWeight={600}>
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

/** Источник напряжения (круг с +/− или синусоидой). */
export function Source({
  x,
  y,
  label,
  value,
  ac = false,
  vertical = true,
}: {
  x: number;
  y: number;
  label?: string;
  value?: string;
  ac?: boolean;
  vertical?: boolean;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill="var(--card)" stroke={ink} strokeWidth={1.8} />
      {ac ? (
        <path d={`M${x - 6},${y} q3,-6 6,0 t6,0`} fill="none" stroke={ink} strokeWidth={1.5} />
      ) : (
        <>
          <line x1={x - 5} y1={y} x2={x + 5} y2={y} stroke={ink} strokeWidth={1.4} />
          <line x1={x} y1={y - 5} x2={x} y2={y + 5} stroke={ink} strokeWidth={1.4} />
        </>
      )}
      {label && (
        <text x={vertical ? x - 18 : x} y={vertical ? y - 3 : y - 20} textAnchor={vertical ? "end" : "middle"} fontSize={11} fill="var(--ink-2)" fontFamily="var(--mono)" fontWeight={600}>
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

/** Источник тока (круг со стрелкой). */
export function CurrentSource({ x, y, label, value }: { x: number; y: number; label?: string; value?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill="var(--card)" stroke={ink} strokeWidth={1.8} />
      <line x1={x} y1={y + 6} x2={x} y2={y - 6} stroke={ink} strokeWidth={1.5} />
      <path d={`M${x - 4},${y - 2} L${x},${y - 7} L${x + 4},${y - 2}`} fill="none" stroke={ink} strokeWidth={1.5} />
      {label && (
        <text x={x - 18} y={y - 3} textAnchor="end" fontSize={11} fill="var(--ink-2)" fontFamily="var(--mono)" fontWeight={600}>
          {label}
          {value ? ` ${value}` : ""}
        </text>
      )}
    </g>
  );
}

/** Земля (GND). */
export function Ground({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 6} stroke={ink} strokeWidth={1.6} />
      <line x1={x - 8} y1={y + 6} x2={x + 8} y2={y + 6} stroke={ink} strokeWidth={1.6} />
      <line x1={x - 5} y1={y + 10} x2={x + 5} y2={y + 10} stroke={ink} strokeWidth={1.6} />
      <line x1={x - 2} y1={y + 14} x2={x + 2} y2={y + 14} stroke={ink} strokeWidth={1.6} />
    </g>
  );
}

/** Стрелка тока с подписью. */
export function CurrentArrow({ x1, y1, x2, y2, label, color = accent }: { x1: number; y1: number; x2: number; y2: number; label?: string; color?: string }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 8;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} markerEnd="" />
      <path
        d={`M${x2},${y2} l${-len * Math.cos(angle - 0.42)},${-len * Math.sin(angle - 0.42)} M${x2},${y2} l${-len * Math.cos(angle + 0.42)},${-len * Math.sin(angle + 0.42)}`}
        stroke={color}
        strokeWidth={1.5}
        fill="none"
      />
      {label && (
        <text x={mx} y={my - 5} textAnchor="middle" fontSize={10.5} fill={color} fontFamily="var(--mono)" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

export function SvgFrame({ children, width = 560, height = 220 }: { children: ReactNode; width?: number; height?: number }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="sim-svg" role="img">
      {children}
    </svg>
  );
}
