import { useMemo, useState } from "react";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

/** Резонансные кривые последовательного/параллельного контура. */
export function ResonanceLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [Q, setQ] = useState(5);
  const [mode, setMode] = useState<"series" | "parallel">("series");

  const curves = useMemo(() => {
    const qs = [...new Set([1, 2, 5, 10, Q])].sort((a, b) => a - b);
    return qs
      .filter((q) => q <= 25)
      .map((q) => {
        const pts: [number, number][] = [];
        for (let xi = 0.2; xi <= 3.001; xi += 0.01) {
          const denom = Math.sqrt(1 + q * q * Math.pow(xi - 1 / xi, 2));
          pts.push([xi, 1 / denom]);
        }
        return { points: pts, color: q === Q ? "var(--copper)" : "var(--line-2)", label: `Q=${q}`, dashed: q !== Q };
      });
  }, [Q]);

  const bw = 1 / Q; // относительная полоса
  const x1 = Math.sqrt(1 + 1 / (4 * Q * Q)) - 1 / (2 * Q);
  const x2 = Math.sqrt(1 + 1 / (4 * Q * Q)) + 1 / (2 * Q);

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="wave" /> {tr("Резонансные кривые", "Resonance curves")}</span>
        <span className="chip teal">{tr("Q и полоса пропускания", "Q and bandwidth")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${mode === "series" ? "active" : ""}`} onClick={() => setMode("series")}>
            {tr("Последовательный контур (резонанс напряжений)", "Series circuit (voltage resonance)")}
          </button>
          <button className={`tab ${mode === "parallel" ? "active" : ""}`} onClick={() => setMode("parallel")}>
            {tr("Параллельный контур (резонанс токов)", "Parallel circuit (current resonance)")}
          </button>
        </div>
        <Plot
          width={560}
          height={300}
          xMin={0.2}
          xMax={3}
          yMin={0}
          yMax={1.05}
          series={curves}
          markers={[
            { x: x1, y: Math.SQRT1_2, label: "0.707", color: "var(--ink-3)" },
            { x: x2, y: Math.SQRT1_2, color: "var(--ink-3)" },
            { x: 1, y: 1, label: tr("резонанс", "resonance"), color: "var(--ink)" },
          ]}
          xLabel="ξ = f / f₀"
          yLabel={mode === "series" ? tr("I / I₀", "I / I₀") : tr("U / U₀", "U / U₀")}
        />
        <div className="readouts">
          <span className="readout">
            Q: <b>{Q}</b>
          </span>
          <span className="readout">
            Δξ = 1/Q: <b>{bw.toFixed(3)}</b>
          </span>
          <span className="readout">
            ξ₁: <b>{x1.toFixed(3)}</b>
          </span>
          <span className="readout">
            ξ₂: <b>{x2.toFixed(3)}</b>
          </span>
          <span className="readout">
            d = 1/Q: <b>{(1 / Q).toFixed(3)}</b>
          </span>
        </div>
        <div className="sim-controls">
          <Slider label={tr("Добротность Q", "Quality factor Q")} value={Q} min={0.5} max={20} step={0.5} onChange={setQ} />
        </div>
        <p className="sim-note">
          {tr("Полоса пропускания по уровню", "The bandwidth at the level")} <b>0.707</b> {tr("(уровень −3 дБ) тем уже, чем больше Q. Именно поэтому высокодобротный контур «избирателен»: он пропускает только узкий диапазон частот около f₀.", "(−3 dB) is narrower the larger Q is. That is why a high-Q circuit is “selective”: it passes only a narrow frequency range around f₀.")}
        </p>
      </div>
    </div>
  );
}
