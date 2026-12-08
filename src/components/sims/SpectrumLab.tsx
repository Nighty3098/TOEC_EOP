import { useMemo, useState } from "react";
import { pulseTrainHarmonic } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

/** Ряд Фурье периодической последовательности прямоугольных импульсов. */
export function SpectrumLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [duty, setDuty] = useState(25); // %
  const [N, setN] = useState(10);
  const [U, setU] = useState(1);
  const [tab, setTab] = useState<"wave" | "spectrum">("wave");

  const T = 1;
  const tau = duty / 100;
  const KMAX = 30;

  const wave = useMemo(() => {
    const pts: [number, number][] = [];
    const ideal: [number, number][] = [];
    for (let i = 0; i <= 400; i++) {
      const t = (i / 400) * 2; // два периода
      let v = pulseTrainHarmonic(0, U, tau, T);
      for (let k = 1; k <= N; k++) {
        const a = pulseTrainHarmonic(k, U, tau, T);
        v += a * Math.cos((2 * Math.PI * k * t) / T);
      }
      pts.push([t, v]);
      const phase = ((t % T) + T) % T;
      ideal.push([t, phase < tau ? U : 0]);
    }
    return { pts, ideal };
  }, [duty, N, U]);

  const bars = useMemo(() => {
    const out: { k: number; a: number }[] = [];
    for (let k = 0; k <= KMAX; k++) out.push({ k, a: pulseTrainHarmonic(k, U, tau, T) });
    return out;
  }, [duty, U]);

  const maxA = Math.max(...bars.map((b) => b.a), 1e-9);
  const q = T / tau;

  const BW = 560;
  const BH = 300;
  const pad = { l: 52, r: 16, t: 18, b: 36 };
  const plotW = BW - pad.l - pad.r;
  const plotH = BH - pad.t - pad.b;
  const barW = plotW / (KMAX + 1);

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="bars" /> {tr("Спектр периодической последовательности импульсов", "Spectrum of a periodic pulse train")}</span>
        <span className="chip teal">{tr("ряд Фурье", "Fourier series")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${tab === "wave" ? "active" : ""}`} onClick={() => setTab("wave")}>
            {tr("Временная форма", "Waveform")}
          </button>
          <button className={`tab ${tab === "spectrum" ? "active" : ""}`} onClick={() => setTab("spectrum")}>
            {tr("Спектр амплитуд", "Amplitude spectrum")}
          </button>
        </div>

        {tab === "wave" ? (
          <Plot
            width={560}
            height={300}
            xMax={2}
            series={[
              { points: wave.ideal, color: "var(--line-2)", label: tr("исходный сигнал", "original signal"), dashed: true },
              { points: wave.pts, color: "var(--copper)", label: tr(`сумма ${N} гармоник`, `sum of ${N} harmonics`) },
            ]}
            xLabel={tr("t, (в периодах T)", "t, (in periods T)")}
            yLabel={tr("u, В", "u, V")}
          />
        ) : (
          <svg viewBox={`0 0 ${BW} ${BH}`} className="sim-svg">
            {[0, 0.25, 0.5, 0.75, 1].map((fr) => (
              <g key={fr}>
                <line x1={pad.l} x2={BW - pad.r} y1={pad.t + plotH - fr * plotH} y2={pad.t + plotH - fr * plotH} stroke="var(--line)" strokeDasharray="2 4" />
                <text x={pad.l - 7} y={pad.t + plotH - fr * plotH + 4} textAnchor="end" fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
                  {(fr * maxA).toFixed(2)}
                </text>
              </g>
            ))}
            {bars.map((b) => {
              const h = (b.a / maxA) * plotH;
              return (
                <g key={b.k}>
                  <rect x={pad.l + b.k * barW + barW * 0.18} y={pad.t + plotH - h} width={barW * 0.64} height={h} rx={2.5} fill={b.k === 0 ? "var(--ink-3)" : b.a < 1e-9 ? "var(--line)" : "var(--copper)"} />
                  {(b.k % 2 === 0 || b.k <= 6) && (
                    <text x={pad.l + b.k * barW + barW / 2} y={BH - 14} textAnchor="middle" fontSize={9.5} fill="var(--ink-3)" fontFamily="var(--mono)">
                      {b.k}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={pad.l} x2={BW - pad.r} y1={pad.t + plotH} y2={pad.t + plotH} stroke="var(--ink-3)" />
            <text x={BW / 2} y={BH - 2} textAnchor="middle" fontSize={10} fill="var(--ink-3)" fontFamily="var(--mono)">
              {tr("номер гармоники k", "harmonic number k")}
            </text>
          </svg>
        )}

        <div className="readouts">
          <span className="readout">
            {tr("скважность q = T/τ", "duty factor q = T/τ")}: <b>{q.toFixed(1)}</b>
          </span>
          <span className="readout">
            {tr("постоянная составляющая", "DC component")}: <b>{(U * tau).toFixed(3)} {tr("В", "V")}</b>
          </span>
          <span className="readout">
            {tr("нули огибающей", "envelope zeros")}: k = <b>{q.toFixed(1)}·m</b>
          </span>
          <span className="readout">
            {tr("гармоник между нулями", "harmonics between zeros")}: <b>{Math.max(0, Math.round(q) - 1)}</b>
          </span>
          <span className="readout">
            A₁: <b>{pulseTrainHarmonic(1, U, tau, T).toFixed(3)} {tr("В", "V")}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label={tr("Длительность импульса τ/T", "Pulse duration τ/T")} value={duty} min={5} max={95} step={5} unit="%" onChange={setDuty} />
          <Slider label={tr("Число гармоник N", "Number of harmonics N")} value={N} min={1} max={50} step={1} onChange={setN} />
          <Slider label={tr("Амплитуда U", "Amplitude U")} value={U} min={0.5} max={5} step={0.5} unit={tr("В", "V")} onChange={setU} />
        </div>
        <p className="sim-note">
          {tr("Огибающая спектра подчиняется закону", "The spectrum envelope follows the")} <b>sinc</b>{tr(": чем короче импульс, тем шире его спектр. Нули стоят на гармониках, кратных скважности q.", " law: the shorter the pulse, the wider its spectrum. Zeros fall on harmonics that are multiples of the duty factor q.")}
        </p>
      </div>
    </div>
  );
}
