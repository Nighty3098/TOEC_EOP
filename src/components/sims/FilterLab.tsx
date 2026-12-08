import { useMemo, useState } from "react";
import { cAbs, cArg, cDiv, cx, type Complex } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

type Kind = "rc" | "butter" | "cheb";

/** Полюсы ФНЧ-прототипа Баттерворта (левая полуплоскость). */
function butterPoles(n: number): Complex[] {
  const out: Complex[] = [];
  for (let k = 1; k <= n; k++) {
    const phi = (Math.PI * (2 * k + n - 1)) / (2 * n);
    out.push(cx(Math.cos(phi), Math.sin(phi)));
  }
  return out;
}

/** Полюсы ФНЧ-прототипа Чебышева. */
function chebPoles(n: number, eps: number): Complex[] {
  const a = Math.asinh(1 / eps) / n;
  const out: Complex[] = [];
  for (let k = 1; k <= n; k++) {
    const phi = (Math.PI * (2 * k - 1)) / (2 * n);
    out.push(cx(-Math.sinh(a) * Math.sin(phi), Math.cosh(a) * Math.cos(phi)));
  }
  return out;
}

function evalLp(p: Complex, kind: Kind, n: number, eps: number): Complex {
  if (kind === "rc") return cDiv(cx(1), { re: 1 + p.re, im: p.im });
  const poles = kind === "butter" ? butterPoles(n) : chebPoles(n, eps);
  let num: Complex = cx(1);
  let den: Complex = cx(1);
  for (const pk of poles) {
    num = { re: num.re * -pk.re - num.im * -pk.im, im: num.re * -pk.im + num.im * -pk.re };
    den = {
      re: den.re * (p.re - pk.re) - den.im * (p.im - pk.im),
      im: den.re * (p.im - pk.im) + den.im * (p.re - pk.re),
    };
  }
  if (kind === "cheb" && n % 2 === 0) {
    const h0 = 1 / Math.sqrt(1 + eps * eps);
    num = { re: num.re * h0, im: num.im * h0 };
  }
  return cDiv(num, den);
}

export function FilterLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [kind, setKind] = useState<Kind>("butter");
  const [highPass, setHighPass] = useState(false);
  const [fc, setFc] = useState(1000);
  const [n, setN] = useState(3);
  const [ripple, setRipple] = useState(0.5); // дБ
  const eps = Math.sqrt(Math.pow(10, ripple / 10) - 1);

  const mag = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 1; i <= 400; i++) {
      const Om = (i / 400) * 4;
      const p = highPass ? cDiv(cx(0, 1), cx(Math.max(Om, 0.002))) : cx(1, Om);
      const h = evalLp(p, kind, n, eps);
      const m = cAbs(h);
      out.push([Om, 20 * Math.log10(Math.max(m, 1e-6))]);
    }
    return out;
  }, [kind, highPass, n, eps]);

  const phase = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 1; i <= 400; i++) {
      const Om = (i / 400) * 4;
      const p = highPass ? cDiv(cx(0, 1), cx(Math.max(Om, 0.002))) : cx(1, Om);
      const h = evalLp(p, kind, n, eps);
      out.push([Om, (cArg(h) * 180) / Math.PI]);
    }
    return out;
  }, [kind, highPass, n, eps]);

  const H1 = evalLp(highPass ? cx(0, 1) : cx(1, 1), kind, n, eps);
  const H2 = evalLp(highPass ? cx(0, 0.5) : cx(1, 2), kind, n, eps);

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="sliders" /> {tr("Частотные характеристики фильтра", "Filter frequency response")}</span>
        <span className="chip teal">{tr("АЧХ в дБ и ФЧХ", "Magnitude in dB and phase")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${kind === "rc" ? "active" : ""}`} onClick={() => setKind("rc")}>
            {tr("RC 1-го порядка", "1st-order RC")}
          </button>
          <button className={`tab ${kind === "butter" ? "active" : ""}`} onClick={() => setKind("butter")}>
            {tr("Баттерворт", "Butterworth")}
          </button>
          <button className={`tab ${kind === "cheb" ? "active" : ""}`} onClick={() => setKind("cheb")}>
            {tr("Чебышев", "Chebyshev")}
          </button>
          <button className="tab" style={{ marginLeft: "auto" }} onClick={() => setHighPass((v) => !v)}>
            {highPass ? tr("→ ФВЧ", "→ HPF") : tr("→ ФНЧ", "→ LPF")}
          </button>
        </div>

        <Plot
          width={560}
          height={260}
          xMax={4}
          series={[{ points: mag, color: "var(--copper)", label: tr("|H|, дБ", "|H|, dB") }]}
          markers={[
            { x: 1, y: 20 * Math.log10(Math.max(cAbs(H1), 1e-6)), label: "Ω=1" },
            { x: 2, y: 20 * Math.log10(Math.max(cAbs(H2), 1e-6)), label: "Ω=2" },
          ]}
          xLabel={tr("Ω = f / fс", "Ω = f / fc")}
          yLabel={tr("|H|, дБ", "|H|, dB")}
        />
        <Plot
          width={560}
          height={190}
          xMax={4}
          yMin={-180}
          yMax={180}
          series={[{ points: phase, color: "var(--teal)", label: "φ(Ω), °" }]}
          xLabel={tr("Ω = f / fс", "Ω = f / fc")}
          yLabel="φ, °"
        />

        <div className="readouts">
          <span className="readout">
            {tr("fс", "fc")}: <b>{fc} {tr("Гц", "Hz")}</b>
          </span>
          <span className="readout">
            A(Ω=1): <b>{(20 * Math.log10(Math.max(cAbs(H1), 1e-6))).toFixed(2)} {tr("дБ", "dB")}</b>
          </span>
          <span className="readout">
            A(Ω=2): <b>{(20 * Math.log10(Math.max(cAbs(H2), 1e-6))).toFixed(2)} {tr("дБ", "dB")}</b>
          </span>
          <span className="readout">
            φ(Ω=1): <b>{((cArg(H1) * 180) / Math.PI).toFixed(1)}°</b>
          </span>
          <span className="readout">
            {tr("порядок", "order")}: <b>{kind === "rc" ? 1 : n}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label={tr("fс", "fc")} value={fc} min={100} max={5000} step={100} unit={tr("Гц", "Hz")} onChange={setFc} />
          {kind !== "rc" && <Slider label={tr("Порядок n", "Order n")} value={n} min={1} max={8} step={1} onChange={setN} />}
          {kind === "cheb" && <Slider label={tr("Неравномерность ε, дБ", "Ripple ε, dB")} value={ripple} min={0.1} max={3} step={0.1} unit={tr("дБ", "dB")} onChange={setRipple} />}
        </div>
        <p className="sim-note">
          {tr("У Баттерворта АЧХ максимально гладкая в полосе пропускания, у Чебышева — круче спад при том же порядке, но с пульсациями в полосе пропускания. ФВЧ получается из ФНЧ заменой Ω → 1/Ω.", "Butterworth has a maximally flat magnitude response in the passband; Chebyshev rolls off faster for the same order but with ripple in the passband. A high-pass filter is obtained from the low-pass one by substituting Ω → 1/Ω.")}
        </p>
      </div>
    </div>
  );
}
