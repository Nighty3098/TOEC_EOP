import { useMemo, useState } from "react";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

/** Переходные процессы первого порядка: RC-заряд/разряд, RL. */
export function RcTransientLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [mode, setMode] = useState<"charge" | "discharge" | "rl">("charge");
  const [E, setE] = useState(10);
  const [R, setR] = useState(1000);
  const [C, setC] = useState(100); // мкФ
  const [L, setL] = useState(100); // мГн

  const Cv = C / 1e6;
  const Lv = L / 1000;
  const tau = mode === "rl" ? Lv / R : R * Cv;
  const tMax = 5 * tau;

  const data = useMemo(() => {
    const a: [number, number][] = [];
    const b: [number, number][] = [];
    const N = 200;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * tMax;
      const e = Math.exp(-t / tau);
      if (mode === "charge") {
        a.push([t, E * (1 - e)]); // uC
        b.push([t, E * e]); // uR
      } else if (mode === "discharge") {
        a.push([t, E * e]); // uC
        b.push([t, -E * e]); // uR
      } else {
        a.push([t, E * e]); // uL
        b.push([t, E * (1 - e)]); // uR = i·R
      }
    }
    return { a, b };
  }, [mode, E, tau, tMax]);

  const fmtTau = (v: number) =>
    v >= 1 ? `${v.toFixed(2)} ${tr("с", "s")}` : v >= 1e-3 ? `${(v * 1000).toFixed(2)} ${tr("мс", "ms")}` : `${(v * 1e6).toFixed(1)} ${tr("мкс", "µs")}`;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="stopwatch" /> {tr("Переходный процесс 1-го порядка", "First-order transient")}</span>
        <span className="chip teal">{tr("τ = RC или L/R", "τ = RC or L/R")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${mode === "charge" ? "active" : ""}`} onClick={() => setMode("charge")}>
            {tr("Заряд RC", "RC charge")}
          </button>
          <button className={`tab ${mode === "discharge" ? "active" : ""}`} onClick={() => setMode("discharge")}>
            {tr("Разряд RC", "RC discharge")}
          </button>
          <button className={`tab ${mode === "rl" ? "active" : ""}`} onClick={() => setMode("rl")}>
            {tr("Включение RL", "RL switching")}
          </button>
        </div>
        <Plot
          width={560}
          height={300}
          xMax={tMax}
          series={[
            {
              points: data.a,
              color: "var(--copper)",
              label: mode === "rl" ? "uL(t)" : "uC(t)",
            },
            {
              points: data.b,
              color: "var(--teal)",
              label: mode === "rl" ? tr("uR(t) = i·R", "uR(t) = i·R") : "uR(t)",
              dashed: true,
            },
          ]}
          markers={[{ x: tau, y: mode === "rl" ? E * Math.exp(-1) : E * (mode === "charge" ? 1 - Math.exp(-1) : Math.exp(-1)), label: tr("t = τ, 63% / 37%", "t = τ, 63% / 37%") }]}
          xLabel={tr("t, с", "t, s")}
          yLabel={tr("U, В", "U, V")}
        />
        <div className="readouts">
          <span className="readout">
            τ: <b>{fmtTau(tau)}</b>
          </span>
          <span className="readout">
            {tr("на τ осталось", "left after τ")}: <b>{(Math.exp(-1) * 100).toFixed(1)} %</b>
          </span>
          <span className="readout">
            3τ: <b>{(Math.exp(-3) * 100).toFixed(1)} %</b>
          </span>
          <span className="readout">
            5τ: <b>{(Math.exp(-5) * 100).toFixed(1)} %</b>
          </span>
        </div>
        <div className="sim-controls">
          <Slider label="E" value={E} min={1} max={20} step={1} unit={tr("В", "V")} onChange={setE} />
          <Slider label="R" value={R} min={100} max={5000} step={100} unit={tr("Ом", "Ω")} onChange={setR} />
          {mode === "rl" ? (
            <Slider label="L" value={L} min={10} max={500} step={10} unit={tr("мГн", "mH")} onChange={setL} />
          ) : (
            <Slider label="C" value={C} min={10} max={500} step={10} unit={tr("мкФ", "µF")} onChange={setC} />
          )}
        </div>
        <p className="sim-note">
          {tr("За τ величина изменяется в", "Over τ the value changes by a factor of")} <b>e</b>{tr(": при заряде достигает 63.2% от установившегося значения, при разряде остаётся 36.8%. Через 5τ переходный процесс практически завершается (остаётся 0.7%).", ": on charge it reaches 63.2% of the steady value, on discharge 36.8% remains. After 5τ the transient is essentially over (0.7% left).")}
        </p>
      </div>
    </div>
  );
}
