import { useMemo, useState } from "react";
import { berg0, berg1, bergK, cutoffAngle } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

const S = 2e-3; // крутизна ВАХ, А/В
const UCUT = 0.5; // напряжение отсечки

export function NonlinearLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [tab, setTab] = useState<"vac" | "piecewise" | "poly">("vac");
  // ВАХ + нагрузочная прямая
  const [E, setE] = useState(6);
  const [R, setR] = useState(1000);
  // кусочно-линейная
  const [U0, setU0] = useState(1);
  const [Um, setUm] = useState(0.8);
  // полином
  const [P0, setP0] = useState(1);
  const [Pm, setPm] = useState(0.5);
  const [a1, setA1] = useState(0.004);
  const [a2, setA2] = useState(0.002);

  // рабочая точка нагрузочной прямой
  const Ip = (S * Math.max(0, E - UCUT)) / (1 + S * R);
  const Up = E - Ip * R;

  // кусочно-линейная аппроксимация
  const theta = cutoffAngle(U0, UCUT, Um);
  const Imax = Math.max(0, S * (Um * (1 - Math.cos(theta))));
  const I0 = Imax * berg0(theta);
  const I1 = Imax * berg1(theta);
  const I2 = Imax * bergK(theta, 2);

  const piecePlot = useMemo(() => {
    const out: [number, number][] = [];
    const inp: [number, number][] = [];
    for (let i = 0; i <= 240; i++) {
      const ph = (i / 240) * 2 * Math.PI;
      const u = U0 + Um * Math.cos(ph);
      const cur = Math.max(0, S * (u - UCUT));
      out.push([ph, cur * 1000]);
      inp.push([ph, u]);
    }
    return { out, inp };
  }, [U0, Um]);

  const polyPlot = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i <= 240; i++) {
      const ph = (i / 240) * 2 * Math.PI;
      const u = P0 + Pm * Math.cos(ph);
      out.push([ph, (a1 * u + a2 * u * u) * 1000]);
    }
    return out;
  }, [P0, Pm, a1, a2]);

  const polyDC = a1 * P0 + a2 * (P0 * P0 + (Pm * Pm) / 2);
  const poly1 = a1 * Pm + 2 * a2 * P0 * Pm;
  const poly2 = (a2 * Pm * Pm) / 2;

  const vacPts: [number, number][] = [];
  for (let u = 0; u <= 4; u += 0.02) vacPts.push([u, Math.max(0, S * (u - UCUT)) * 1000]);
  const loadPts: [number, number][] = [
    [0, (E / R) * 1000],
    [E, 0],
  ];

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="chart" /> {tr("Нелинейный элемент", "Nonlinear element")}</span>
        <span className="chip teal">{tr("ВАХ, аппроксимация, спектр", "V-I curve, approximation, spectrum")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${tab === "vac" ? "active" : ""}`} onClick={() => setTab("vac")}>
            {tr("ВАХ и рабочая точка", "V-I curve and operating point")}
          </button>
          <button className={`tab ${tab === "piecewise" ? "active" : ""}`} onClick={() => setTab("piecewise")}>
            {tr("Кусочно-линейная", "Piecewise-linear")}
          </button>
          <button className={`tab ${tab === "poly" ? "active" : ""}`} onClick={() => setTab("poly")}>
            {tr("Полиномиальная", "Polynomial")}
          </button>
        </div>

        {tab === "vac" && (
          <>
            <Plot
              width={560}
              height={300}
              xMax={4}
              yMax={6}
              series={[
                { points: vacPts, color: "var(--copper)", label: tr("ВАХ НЭ i(u)", "NE V-I curve i(u)") },
                { points: loadPts, color: "var(--teal)", label: tr("нагрузочная прямая", "load line"), dashed: true },
              ]}
              markers={[{ x: Up, y: Ip * 1000, label: tr("рабочая точка", "operating point") }]}
              xLabel={tr("u, В", "u, V")}
              yLabel={tr("i, мА", "i, mA")}
            />
            <div className="readouts">
              <span className="readout">
                U{tr("рт", "op")}: <b>{Up.toFixed(2)} {tr("В", "V")}</b>
              </span>
              <span className="readout">
                I{tr("рт", "op")}: <b>{(Ip * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                R{tr("ст", "static")} = U/I: <b>{(Up / Math.max(Ip, 1e-9)).toFixed(0)} {tr("Ом", "Ω")}</b>
              </span>
              <span className="readout">
                R{tr("диф", "diff")} = 1/S: <b>{(1 / S).toFixed(0)} {tr("Ом", "Ω")}</b>
              </span>
            </div>
            <div className="sim-controls">
              <Slider label={tr("ЭДС E", "EMF E")} value={E} min={1} max={10} step={0.5} unit={tr("В", "V")} onChange={setE} />
              <Slider label="R" value={R} min={100} max={5000} step={100} unit={tr("Ом", "Ω")} onChange={setR} />
            </div>
            <p className="sim-note">
              {tr("Рабочая точка — пересечение ВАХ и нагрузочной прямой. Статическое сопротивление Rст = U/I зависит от точки, а дифференциальное r = du/di = 1/S в этой модели постоянно.", "The operating point is the intersection of the V-I curve and the load line. The static resistance Rstatic = U/I depends on the point, while the differential resistance r = du/di = 1/S is constant in this model.")}
            </p>
          </>
        )}

        {tab === "piecewise" && (
          <>
            <Plot
              width={560}
              height={280}
              xMax={2 * Math.PI}
              series={[
                { points: piecePlot.inp, color: "var(--line-2)", label: tr("u(t) = U₀ + Um·cos", "u(t) = U₀ + Um·cos"), dashed: true },
                { points: piecePlot.out, color: "var(--copper)", label: tr("i(t), мА", "i(t), mA") },
              ]}
              xLabel={tr("ωt, рад", "ωt, rad")}
              yLabel={tr("u, В / i, мА", "u, V / i, mA")}
            />
            <div className="readouts">
              <span className="readout">
                θ: <b>{((theta * 180) / Math.PI).toFixed(0)}°</b>
              </span>
              <span className="readout">
                Imax: <b>{(Imax * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                γ₀: <b>{berg0(theta).toFixed(3)}</b>
              </span>
              <span className="readout">
                γ₁: <b>{berg1(theta).toFixed(3)}</b>
              </span>
              <span className="readout">
                γ₂: <b>{bergK(theta, 2).toFixed(3)}</b>
              </span>
              <span className="readout">
                I₀: <b>{(I0 * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                I₁: <b>{(I1 * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                I₂: <b>{(I2 * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
            </div>
            <div className="sim-controls">
              <Slider label={tr("Смещение U₀", "Bias U₀")} value={U0} min={0} max={3} step={0.05} unit={tr("В", "V")} onChange={setU0} />
              <Slider label={tr("Амплитуда Um", "Amplitude Um")} value={Um} min={0.1} max={2} step={0.05} unit={tr("В", "V")} onChange={setUm} />
            </div>
            <p className="sim-note">
              {tr("Чем меньше угол отсечки θ, тем «острее» импульс тока и тем богаче его спектр: медленнее убывают гармоники. При θ = 180° ток повторяет форму входного сигнала.", "The smaller the conduction angle θ, the “sharper” the current pulse and the richer its spectrum: the harmonics decay more slowly. At θ = 180° the current follows the shape of the input signal.")}
            </p>
          </>
        )}

        {tab === "poly" && (
          <>
            <Plot
              width={560}
              height={280}
              xMax={2 * Math.PI}
              series={[{ points: polyPlot, color: "var(--copper)", label: tr("i(t), мА", "i(t), mA") }]}
              xLabel={tr("ωt, рад", "ωt, rad")}
              yLabel={tr("i, мА", "i, mA")}
            />
            <div className="readouts">
              <span className="readout">
                I₀: <b>{(polyDC * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                I₁: <b>{(poly1 * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
              <span className="readout">
                I₂: <b>{(poly2 * 1000).toFixed(2)} {tr("мА", "mA")}</b>
              </span>
            </div>
            <div className="sim-controls">
              <Slider label={tr("Смещение U₀", "Bias U₀")} value={P0} min={0} max={3} step={0.05} unit={tr("В", "V")} onChange={setP0} />
              <Slider label={tr("Амплитуда Um", "Amplitude Um")} value={Pm} min={0.05} max={1.5} step={0.05} unit={tr("В", "V")} onChange={setPm} />
              <Slider label={tr("a₁, мА/В", "a₁, mA/V")} value={a1 * 1000} min={0} max={10} step={0.5} onChange={(v) => setA1(v / 1000)} />
              <Slider label={tr("a₂, мА/В²", "a₂, mA/V²")} value={a2 * 1000} min={0} max={10} step={0.5} onChange={(v) => setA2(v / 1000)} />
            </div>
            <p className="sim-note">
              {tr("Квадратичный член a₂u² создаёт вторую гармонику и постоянную составляющую: именно так нелинейность «обогащает» спектр. Нулевая гармоника:", "The quadratic term a₂u² produces the second harmonic and a DC component: that is exactly how nonlinearity “enriches” the spectrum. The zeroth harmonic:")} <b>I₀ = a₁U₀ + a₂(U₀² + Um²/2)</b>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
