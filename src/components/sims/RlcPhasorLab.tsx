import { useMemo, useState } from "react";
import { cAbs, cArg, seriesImpedance } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

const TAU = Math.PI * 2;

export function RlcPhasorLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [R, setR] = useState(20);
  const [LmH, setLmH] = useState(50);
  const [CuF, setCuF] = useState(20);
  const [f, setF] = useState(160);
  const [U, setU] = useState(10);
  const [tab, setTab] = useState<"phasor" | "curves">("phasor");

  const L = LmH / 1000;
  const C = CuF / 1e6;
  const w = TAU * f;
  const Z = seriesImpedance(R, L, C, w);
  const Zm = cAbs(Z);
  const phi = cArg(Z);
  const I = U / Zm;
  const XL = w * L;
  const XC = 1 / (w * C);
  const UR = I * R;
  const UL = I * XL;
  const UC = I * XC;
  const P = U * I * Math.cos(phi);
  const Q = U * I * Math.sin(phi);
  const S = U * I;

  // Векторная диаграмма
  const maxU = Math.max(U, UR, UL, UC, 1e-9);
  const SC = 150 / maxU;
  const ox = 250;
  const oy = 165;
  const vec = (x: number, y: number, color: string, label: string, val: number) => {
    const yy = -y;
    const len = Math.hypot(x, yy);
    if (len < 0.5) return null;
    const ex = ox + x * SC;
    const ey = oy + yy * SC;
    const ang = Math.atan2(yy, x);
    const ah = 9;
    return (
      <g key={label}>
        <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={color} strokeWidth={2.2} />
        <path
          d={`M${ex},${ey} l${-ah * Math.cos(ang - 0.42)},${-ah * Math.sin(ang - 0.42)} M${ex},${ey} l${-ah * Math.cos(ang + 0.42)},${-ah * Math.sin(ang + 0.42)}`}
          stroke={color}
          strokeWidth={2.2}
          fill="none"
        />
        <text x={ex + 7 * Math.cos(ang)} y={ey + 7 * Math.sin(ang) + 4} fontSize={11} fill={color} fontFamily="var(--mono)" fontWeight={600}>
          {label} = {val.toFixed(2)} {tr("В", "V")}
        </text>
      </g>
    );
  };

  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let ff = 10; ff <= 1000; ff += 4) {
      const z = cAbs(seriesImpedance(R, L, C, TAU * ff));
      pts.push([ff, U / z]);
    }
    return pts;
  }, [R, L, C, U]);

  const f0 = 1 / (TAU * Math.sqrt(L * C));
  const Qquality = Math.sqrt(L / C) / R;
  const phiDeg = (phi * 180) / Math.PI;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="bolt" /> {tr("Последовательный RLC-контур", "Series RLC circuit")}</span>
        <span className="chip teal">{tr("векторы + АЧХ", "phasors + response")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${tab === "phasor" ? "active" : ""}`} onClick={() => setTab("phasor")}>
            {tr("Векторная диаграмма", "Phasor diagram")}
          </button>
          <button className={`tab ${tab === "curves" ? "active" : ""}`} onClick={() => setTab("curves")}>
            {tr("АЧХ тока", "Current response")}
          </button>
        </div>

        {tab === "phasor" ? (
          <svg viewBox="0 0 560 330" className="sim-svg">
            <line x1={40} y1={oy} x2={520} y2={oy} stroke="var(--line-2)" strokeWidth={1} strokeDasharray="3 4" />
            <line x1={ox} y1={20} x2={ox} y2={315} stroke="var(--line-2)" strokeWidth={1} strokeDasharray="3 4" />
            <text x={505} y={oy - 8} fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
              +I
            </text>
            {vec(UR, 0, "var(--copper)", "U_R", UR)}
            {vec(0, UL, "var(--teal)", "U_L", UL)}
            {vec(0, -UC, "var(--violet)", "U_C", UC)}
            {vec(UR, UL - UC, "var(--ink)", "U", U)}
            <text x={ox - 6} y={oy + 16} fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)" textAnchor="middle">
              0
            </text>
            <text x={ox + 18} y={oy + 20} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
              I = {I.toFixed(3)} {tr("А", "A")}
            </text>
          </svg>
        ) : (
          <Plot
            width={560}
            height={300}
            xMin={0}
            xMax={1000}
            series={[{ points: curve, color: "var(--copper)", label: tr("I(f), А", "I(f), A") }]}
            markers={[{ x: f, y: I, label: `f = ${f} ${tr("Гц", "Hz")}` }]}
            xLabel={tr("f, Гц", "f, Hz")}
            yLabel={tr("I, А", "I, A")}
          />
        )}

        <div className="readouts">
          <span className="readout">
            Z: <b>{Zm.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            φ: <b>{phiDeg.toFixed(1)}°</b>
          </span>
          <span className="readout">
            X_L: <b>{XL.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            X_C: <b>{XC.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            I: <b>{I.toFixed(3)} {tr("А", "A")}</b>
          </span>
          <span className="readout">
            P: <b>{P.toFixed(2)} {tr("Вт", "W")}</b>
          </span>
          <span className="readout">
            Q: <b>{Q.toFixed(2)} {tr("ВАр", "var")}</b>
          </span>
          <span className="readout">
            S: <b>{S.toFixed(2)} {tr("ВА", "V·A")}</b>
          </span>
          <span className="readout">
            f₀: <b>{f0.toFixed(1)} {tr("Гц", "Hz")}</b>
          </span>
          <span className="readout">
            Q: <b>{Qquality.toFixed(2)}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label="R" value={R} min={1} max={100} step={1} unit={tr("Ом", "Ω")} onChange={setR} />
          <Slider label="L" value={LmH} min={1} max={100} step={1} unit={tr("мГн", "mH")} onChange={setLmH} />
          <Slider label="C" value={CuF} min={1} max={100} step={1} unit={tr("мкФ", "µF")} onChange={setCuF} />
          <Slider label="f" value={f} min={10} max={1000} step={1} unit={tr("Гц", "Hz")} onChange={setF} />
          <Slider label="U" value={U} min={1} max={20} step={1} unit={tr("В", "V")} onChange={setU} />
        </div>
        <p className="sim-note">
          {tr("Выставь", "Set")} <b>X_L = X_C</b> (f = f₀) {tr("и увидишь резонанс: U и I совпадают по фазе, Z = R минимально, а напряжения на L и C равны и в Q раз больше входного.", "and you will see resonance: U and I are in phase, Z = R is minimal, and the voltages across L and C are equal and Q times the input voltage.")}
        </p>
      </div>
    </div>
  );
}
