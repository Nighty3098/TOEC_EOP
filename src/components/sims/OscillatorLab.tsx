import { useMemo, useState } from "react";
import { cAbs, cArg, cDiv, cx, type Complex } from "../../lib/physics";
import { Plot } from "./Plot";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

const TAU = Math.PI * 2;

/** Генератор на мосте Вина: условие баланса амплитуд и фаз. */
export function OscillatorLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [R1k, setR1] = useState(10); // кОм
  const [R2k, setR2] = useState(10);
  const [C1n, setC1] = useState(100); // нФ
  const [C2n, setC2] = useState(100);
  const [K, setK] = useState(3);

  const R1 = R1k * 1000;
  const R2 = R2k * 1000;
  const C1 = C1n * 1e-9;
  const C2 = C2n * 1e-9;
  const f0 = 1 / (TAU * Math.sqrt(R1 * R2 * C1 * C2));
  const w0 = TAU * f0;

  const beta = (w: number): Complex => {
    const Zs: Complex = cx(R1, -1 / (w * C1));
    const Zp: Complex = cDiv(cx(R2), cx(1, w * R2 * C2));
    return cDiv(Zp, { re: Zs.re + Zp.re, im: Zs.im + Zp.im });
  };

  const loop = (w: number): Complex => {
    const b = beta(w);
    return cx(b.re * K, b.im * K);
  };

  const magPts = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 1; i <= 400; i++) {
      const w = w0 * (0.2 + (i / 400) * 3);
      out.push([w / w0, cAbs(loop(w))]);
    }
    return out;
  }, [R1, R2, C1, C2, K]);

  const phasePts = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 1; i <= 400; i++) {
      const w = w0 * (0.2 + (i / 400) * 3);
      out.push([w / w0, (cArg(loop(w)) * 180) / Math.PI]);
    }
    return out;
  }, [R1, R2, C1, C2, K]);

  const b0 = beta(w0);
  const loop0 = loop(w0);
  const mag0 = cAbs(loop0);

  const status = mag0 > 1.02 ? tr("Амплитуда растёт (автоколебания возникнут)", "Amplitude grows (oscillations will build up)") : mag0 > 0.98 ? tr("Стационарный режим (баланс)", "Steady state (balance)") : tr("Колебания затухают", "Oscillations decay");

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="rotate" /> {tr("Автогенератор: мост Вина", "Oscillator: Wien bridge")}</span>
        <span className="chip teal">{tr("условие баланса фаз и амплитуд", "phase and amplitude balance condition")}</span>
      </div>
      <div className="sim-body">
        <Plot
          width={560}
          height={250}
          xMin={0.2}
          xMax={3.2}
          series={[{ points: magPts, color: "var(--copper)", label: tr("|K·β|", "|K·β|") }]}
          markers={[{ x: 1, y: mag0, label: mag0 > 1 ? "|Kβ| > 1" : "|Kβ| < 1" }]}
          xLabel="ω / ω₀"
          yLabel="|K·β|"
        />
        <Plot
          width={560}
          height={180}
          xMin={0.2}
          xMax={3.2}
          yMin={-90}
          yMax={90}
          series={[{ points: phasePts, color: "var(--teal)", label: tr("φ K·β, °", "φ K·β, °") }]}
          xLabel="ω / ω₀"
          yLabel={tr("φ, °", "φ, °")}
        />
        <div className="readouts">
          <span className="readout">
            f₀: <b>{f0.toFixed(1)} {tr("Гц", "Hz")}</b>
          </span>
          <span className="readout">
            β(ω₀): <b>{cAbs(b0).toFixed(3)}</b>
          </span>
          <span className="readout">
            φβ(ω₀): <b>{((cArg(b0) * 180) / Math.PI).toFixed(1)}°</b>
          </span>
          <span className="readout">
            K: <b>{K.toFixed(2)}</b>
          </span>
          <span className="readout">
            K·β: <b>{mag0.toFixed(3)}</b>
          </span>
          <span className="readout" style={{ background: mag0 > 1 ? "var(--green-soft)" : "var(--red-soft)" }}>
            {status}
          </span>
        </div>
        <div className="sim-controls">
          <Slider label="R₁" value={R1k} min={1} max={50} step={1} unit={tr("кОм", "kΩ")} onChange={setR1} />
          <Slider label="R₂" value={R2k} min={1} max={50} step={1} unit={tr("кОм", "kΩ")} onChange={setR2} />
          <Slider label="C₁" value={C1n} min={10} max={500} step={10} unit={tr("нФ", "nF")} onChange={setC1} />
          <Slider label="C₂" value={C2n} min={10} max={500} step={10} unit={tr("нФ", "nF")} onChange={setC2} />
          <Slider label={tr("Усиление K", "Gain K")} value={K} min={1} max={6} step={0.05} onChange={setK} />
        </div>
        <p className="sim-note">
          {tr("Для самовозбуждения нужно одновременно:", "For self-excitation both are needed at once:")} <b>φ(K·β) = 0</b> {tr("на частоте f₀ и", "at the frequency f₀ and")} <b>|K·β| ≥ 1</b>. {tr("При R₁=R₂, C₁=C₂ баланс фаз наступает на f₀ = 1/(2πRC), β = 1/3, значит усилитель должен давать K ≥ 3.", "With R₁=R₂, C₁=C₂ the phase balance occurs at f₀ = 1/(2πRC), β = 1/3, so the amplifier must provide K ≥ 3.")}
        </p>
      </div>
    </div>
  );
}
