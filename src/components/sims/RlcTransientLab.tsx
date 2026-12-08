import { useMemo, useState } from "react";
import { rlcDischarge, seriesRlcRoots } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

/** Переходный процесс 2-го порядка: разряд C на RL + карта полюсов. */
export function RlcTransientLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [R, setR] = useState(20);
  const [LmH, setLmH] = useState(50);
  const [CuF, setCuF] = useState(20);
  const [U0, setU0] = useState(10);
  const [tab, setTab] = useState<"time" | "poles">("time");

  const L = LmH / 1000;
  const C = CuF / 1e6;
  const roots = seriesRlcRoots(R, L, C);
  const { alpha, omega0, omegaD, regime } = roots;
  const Q = omega0 / (2 * alpha);
  const delta = alpha / omega0;

  const tMax = regime === "oscillatory" ? Math.min(8 / alpha, (10 * Math.PI) / Math.max(omegaD, 1e-9)) : 8 / Math.max(alpha, 1e-9);

  const pts = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i <= 300; i++) {
      const t = (i / 300) * tMax;
      out.push([t, rlcDischarge(t, U0, R, L, C)]);
    }
    return out;
  }, [R, L, C, U0, tMax]);

  const env = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * tMax;
      out.push([t, U0 * (omega0 / Math.max(omegaD, 1e-9)) * Math.exp(-alpha * t)]);
    }
    return out;
  }, [alpha, tMax, U0]);

  const regimeLabel = regime === "oscillatory" ? tr("колебательный", "oscillatory") : regime === "critical" ? tr("критический", "critical") : tr("апериодический", "aperiodic");

  // карта полюсов
  const scale = Math.max(Math.abs(alpha), omegaD, 1) * 1.35;
  const PX = 280;
  const PY = 170;
  const SC = 120 / scale;
  const mx = (re: number) => PX + re * SC;
  const my = (im: number) => PY - im * SC;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="chart" /> {tr("Переходный процесс 2-го порядка", "Second-order transient")}</span>
        <span className="chip teal">{regimeLabel} {tr("режим", "mode")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${tab === "time" ? "active" : ""}`} onClick={() => setTab("time")}>
            {tr("Кривая u_C(t)", "u_C(t) curve")}
          </button>
          <button className={`tab ${tab === "poles" ? "active" : ""}`} onClick={() => setTab("poles")}>
            {tr("Корни характеристического уравнения", "Roots of the characteristic equation")}
          </button>
        </div>

        {tab === "time" ? (
          <Plot
            width={560}
            height={300}
            xMax={tMax}
            series={[
              { points: pts, color: "var(--copper)", label: "uC(t)" },
              ...(regime === "oscillatory" ? [{ points: env, color: "var(--line-2)", label: tr("огибающая ±U₀·(ω₀/ωсв)·e^(−αt)", "envelope ±U₀·(ω₀/ωd)·e^(−αt)"), dashed: true }] : []),
            ]}
            xLabel={tr("t, с", "t, s")}
            yLabel={tr("uC, В", "uC, V")}
          />
        ) : (
          <svg viewBox="0 0 560 340" className="sim-svg">
            <rect x={PX - 120} y={PY - 130} width={120} height={260} fill="color-mix(in srgb, var(--green-soft) 40%, transparent)" />
            <line x1={20} y1={PY} x2={540} y2={PY} stroke="var(--ink-3)" strokeWidth={1.2} />
            <line x1={PX} y1={15} x2={PX} y2={325} stroke="var(--ink-3)" strokeWidth={1.2} />
            <text x={530} y={PY - 8} fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
              Re
            </text>
            <text x={PX + 8} y={22} fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
              Im
            </text>
            <text x={PX - 100} y={PY + 14} fontSize={9.5} fill="var(--green)" fontFamily="var(--mono)">
              {tr("устойчивая область", "stable region")}
            </text>
            <circle cx={mx(-alpha)} cy={my(omegaD)} r={5.5} fill="var(--copper)" />
            <circle cx={mx(-alpha)} cy={my(-omegaD)} r={5.5} fill="var(--copper)" />
            <text x={mx(-alpha) + 9} y={my(omegaD) - 8} fontSize={10.5} fill="var(--copper)" fontFamily="var(--mono)">
              p₁ = {(-alpha).toFixed(1)} {omegaD >= 0 ? "+ j" : "± j"}
              {omegaD.toFixed(1)}
            </text>
            <text x={mx(-alpha) + 9} y={my(-omegaD) + 16} fontSize={10.5} fill="var(--copper)" fontFamily="var(--mono)">
              p₂ = {(-alpha).toFixed(1)} − j{omegaD.toFixed(1)}
            </text>
            {regime !== "oscillatory" && (
              <circle cx={mx(roots.p1.re)} cy={PY} r={5.5} fill="var(--teal)" />
            )}
          </svg>
        )}

        <div className="readouts">
          <span className="readout">
            α = R/2L: <b>{alpha.toFixed(1)} {tr("с⁻¹", "s⁻¹")}</b>
          </span>
          <span className="readout">
            ω₀ = 1/√(LC): <b>{omega0.toFixed(1)} {tr("рад/с", "rad/s")}</b>
          </span>
          <span className="readout">
            {tr("ω_св", "ωd")}: <b>{omegaD.toFixed(1)} {tr("рад/с", "rad/s")}</b>
          </span>
          <span className="readout">
            Q = ω₀/2α: <b>{Q.toFixed(2)}</b>
          </span>
          <span className="readout">
            {tr("затухание", "damping")} δ: <b>{delta.toFixed(2)}</b>
          </span>
          <span className="readout">
            {tr("режим", "mode")}: <b>{regimeLabel}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label="R" value={R} min={1} max={400} step={1} unit={tr("Ом", "Ω")} onChange={setR} />
          <Slider label="L" value={LmH} min={10} max={200} step={5} unit={tr("мГн", "mH")} onChange={setLmH} />
          <Slider label="C" value={CuF} min={5} max={100} step={5} unit={tr("мкФ", "µF")} onChange={setCuF} />
          <Slider label="U₀" value={U0} min={1} max={20} step={1} unit={tr("В", "V")} onChange={setU0} />
        </div>
        <p className="sim-note">
          {tr("При увеличении R корни уходят влево и сближаются: колебательный режим (ω₀>α) переходит в критический (ω₀=α) и апериодический (ω₀<α). Пока Re p < 0, цепь устойчива.", "As R grows the roots move left and get closer: the oscillatory mode (ω₀>α) turns into the critical (ω₀=α) and aperiodic (ω₀<α) modes. As long as Re p < 0, the circuit is stable.")}
        </p>
      </div>
    </div>
  );
}
