import { useState } from "react";
import { characteristicGamma, characteristicZ4p, TsectionA } from "../../lib/physics";
import { Resistor, Wire, Ground, NodeDot } from "./schematic";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

export function TwoPortLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [R1, setR1] = useState(10);
  const [R2, setR2] = useState(20);
  const [R3, setR3] = useState(30);
  const [Rn, setRn] = useState(50);
  const [tab, setTab] = useState<"params" | "test">("params");

  const A = TsectionA(R1, R2, R3);
  const [[a11, a12], [a21, a22]] = A;
  const Zc1 = characteristicZ4p(A, 1);
  const Zc2 = characteristicZ4p(A, 2);
  const g = characteristicGamma(A);
  const Zin = (a11 * Rn + a12) / (a21 * Rn + a22);
  const U2U1 = Rn / (a11 * Rn + a12);
  const Zxx = a11 / a21;
  const Zkz = a12 / a22;

  const f = (v: number) => v.toFixed(2);

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="matrix" /> {tr("Четырёхполюсник: Т-звено", "Two-port: T-section")}</span>
        <span className="chip teal">{tr("A-параметры", "A-parameters")}</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${tab === "params" ? "active" : ""}`} onClick={() => setTab("params")}>
            {tr("Схема и параметры", "Circuit and parameters")}
          </button>
          <button className={`tab ${tab === "test" ? "active" : ""}`} onClick={() => setTab("test")}>
            {tr("ХХ и КЗ (опытным путём)", "Open and short circuit (measured)")}
          </button>
        </div>

        <svg viewBox="0 0 560 160" className="sim-svg">
          <Wire d="M40,60 H90" />
          <Resistor x1={90} y1={60} x2={150} y2={60} label="R₁" value={`${R1} ${tr("Ом", "Ω")}`} />
          <Wire d="M150,60 H210" />
          <NodeDot x={210} y={60} label="⋅" />
          <Resistor x1={210} y1={70} x2={210} y2={120} label="R₃" value={`${R3} ${tr("Ом", "Ω")}`} />
          <Wire d="M210,120 V140" />
          <Ground x={210} y={140} />
          <Wire d="M210,60 H270" />
          <Resistor x1={270} y1={60} x2={330} y2={60} label="R₂" value={`${R2} ${tr("Ом", "Ω")}`} />
          <Wire d="M330,60 H360" />
          <NodeDot x={360} y={60} />
          <Wire d="M360,60 V85" />
          <Resistor x1={360} y1={85} x2={360} y2={125} label="Rн" value={`${Rn} ${tr("Ом", "Ω")}`} />
          <Wire d="M360,125 V140" />
          <Ground x={360} y={140} />
          <Wire d="M40,60 V140 H210" />
          <text x={34} y={54} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
            1
          </text>
          <text x={366} y={54} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
            2
          </text>
        </svg>

        {tab === "params" ? (
          <div className="readouts">
            <span className="readout">
              A₁₁: <b>{f(a11)}</b>
            </span>
            <span className="readout">
              A₁₂: <b>{f(a12)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              A₂₁: <b>{f(a21)} {tr("См", "S")}</b>
            </span>
            <span className="readout">
              A₂₂: <b>{f(a22)}</b>
            </span>
            <span className="readout">
              Z{tr("вх", "in")}: <b>{f(Zin)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              U₂/U₁: <b>{f(U2U1)}</b>
            </span>
            <span className="readout">
              Zc₁: <b>{f(Zc1)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              Zc₂: <b>{f(Zc2)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              α: <b>{g.alpha.toFixed(3)} {tr("Нп", "Np")}</b>
            </span>
            <span className="readout">
              β: <b>{g.beta.toFixed(3)} {tr("рад", "rad")}</b>
            </span>
          </div>
        ) : (
          <div className="readouts">
            <span className="readout">
              Z{tr("хх", "oc")} = A₁₁/A₂₁: <b>{f(Zxx)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              Z{tr("кз", "sc")} = A₁₂/A₂₂: <b>{f(Zkz)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              √(Z{tr("хх", "oc")}·Z{tr("кз", "sc")}): <b>{f(Math.sqrt(Zxx * Zkz))} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              Zc₁: <b>{f(Zc1)} {tr("Ом", "Ω")}</b>
            </span>
            <span className="readout">
              det A: <b>{f(a11 * a22 - a12 * a21)}</b>
            </span>
          </div>
        )}

        <div className="sim-controls">
          <Slider label={tr("R₁ (продольное)", "R₁ (series)")} value={R1} min={1} max={100} step={1} unit={tr("Ом", "Ω")} onChange={setR1} />
          <Slider label={tr("R₂ (продольное)", "R₂ (series)")} value={R2} min={1} max={100} step={1} unit={tr("Ом", "Ω")} onChange={setR2} />
          <Slider label={tr("R₃ (поперечное)", "R₃ (shunt)")} value={R3} min={1} max={100} step={1} unit={tr("Ом", "Ω")} onChange={setR3} />
          <Slider label={tr("Rн (нагрузка)", "Rload")} value={Rn} min={1} max={200} step={1} unit={tr("Ом", "Ω")} onChange={setRn} />
        </div>
        <p className="sim-note">
          {tr("Обрати внимание:", "Note:")} <b>det A = 1</b> {tr("для любого пассивного обратимого четырёхполюсника, а Zc = √(Zхх·Zкз) — это проверяется опытами холостого хода и короткого замыкания.", "for any passive reciprocal two-port, and Zc = √(Zoc·Zsc) is verified by open-circuit and short-circuit tests.")}
        </p>
      </div>
    </div>
  );
}
