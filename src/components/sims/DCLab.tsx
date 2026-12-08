import { useMemo, useState } from "react";
import { solveCircuit, type Circuit, type Solution } from "../../lib/mna";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Ground, NodeDot, Resistor, Source, Wire } from "./schematic";

const Y_TOP = 78;
const Y_BOT = 212;

export function DCLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [E, setE] = useState(12);
  const [r1, setR1] = useState(100);
  const [r2, setR2] = useState(200);
  const [r3, setR3] = useState(300);
  const [r4, setR4] = useState(150);
  const [r5, setR5] = useState(100);
  const [onR3, setOnR3] = useState(true);
  const [onR4, setOnR4] = useState(false);

  const circuit: Circuit = useMemo(() => {
    const elements: Circuit["elements"] = [
      { kind: "V", id: "E1", from: "gnd", to: "n1", value: E },
      { kind: "R", id: "R1", from: "n1", to: "n2", value: r1 },
      { kind: "R", id: "R2", from: "n2", to: "gnd", value: r2 },
    ];
    if (onR3) elements.push({ kind: "R", id: "R3", from: "n2", to: "gnd", value: r3 });
    if (onR4) {
      elements.push({ kind: "R", id: "R4", from: "n2", to: "n3", value: r4 });
      elements.push({ kind: "R", id: "R5", from: "n3", to: "gnd", value: r5 });
    }
    const nodes = [{ id: "gnd" }, { id: "n1" }, { id: "n2" }, ...(onR4 ? [{ id: "n3" }] : [])];
    return { nodes, ground: "gnd", elements };
  }, [E, r1, r2, r3, r4, r5, onR3, onR4]);

  const sol: Solution = useMemo(() => solveCircuit(circuit), [circuit]);
  const iTotal = Math.abs(sol.currents.E1 ?? 0);
  const pTotal = circuit.elements
    .filter((e) => e.kind === "R")
    .reduce((acc, e) => acc + Math.pow(sol.currents[e.id] ?? 0, 2) * (e as { value: number }).value, 0);

  const fmtR = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(2)} ${tr("кОм", "kΩ")}` : `${v.toFixed(0)} ${tr("Ом", "Ω")}`);
  const fmtI = (v: number) => `${(v * 1000).toFixed(2)} ${tr("мА", "mA")}`;
  const fmtU = (v: number) => `${v.toFixed(2)} ${tr("В", "V")}`;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="flask" /> {tr("Лаборатория цепей постоянного тока", "DC circuit lab")}</span>
        <span className="chip teal">{tr("MNA-решатель", "MNA solver")}</span>
      </div>
      <div className="sim-body">
        <svg viewBox="0 0 560 250" className="sim-svg">
          {/* нижняя шина */}
          <Wire d={`M55,${Y_BOT} H420`} />
          <Ground x={300} y={Y_BOT} />
          {/* источник */}
          <Wire d={`M55,${Y_BOT} V162`} />
          <Source x={55} y={147} label="E" value={`${E} ${tr("В", "V")}`} />
          <Wire d={`M55,132 V${Y_TOP}`} />
          <Wire d={`M55,${Y_TOP} H95`} />
          {/* R1 */}
          <Resistor x1={95} y1={Y_TOP} x2={155} y2={Y_TOP} label="R₁" value={fmtR(r1)} />
          <Wire d={`M155,${Y_TOP} H185`} />
          <NodeDot x={185} y={Y_TOP} label="a" />
          {/* R2 */}
          <Wire d={`M185,${Y_TOP} V105`} />
          <Resistor x1={185} y1={105} x2={185} y2={170} label="R₂" value={fmtR(r2)} />
          <Wire d={`M185,170 V${Y_BOT}`} />
          {/* R3 */}
          <Wire d={`M185,${Y_TOP} H265`} dim={!onR3} />
          <Resistor x1={265} y1={105} x2={265} y2={170} label="R₃" value={fmtR(r3)} dim={!onR3} />
          <Wire d={`M265,${Y_TOP} V105`} dim={!onR3} />
          <Wire d={`M265,170 V${Y_BOT}`} dim={!onR3} />
          {/* R4/R5 */}
          <Wire d={`M185,${Y_TOP} H330`} dim={!onR4} />
          <Resistor x1={330} y1={Y_TOP} x2={390} y2={Y_TOP} label="R₄" value={fmtR(r4)} dim={!onR4} />
          <Wire d={`M390,${Y_TOP} H420`} dim={!onR4} />
          <NodeDot x={420} y={Y_TOP} label="b" />
          <Resistor x1={420} y1={105} x2={420} y2={170} label="R₅" value={fmtR(r5)} dim={!onR4} />
          <Wire d={`M420,${Y_TOP} V105`} dim={!onR4} />
          <Wire d={`M420,170 V${Y_BOT}`} dim={!onR4} />
        </svg>

        <div className="readouts">
          <span className="readout">
            {tr("I источника", "Source current")}: <b>{fmtI(iTotal)}</b>
          </span>
          <span className="readout">
            {tr("R входа", "Input R")}: <b>{fmtR(E / Math.max(iTotal, 1e-12))}</b>
          </span>
          <span className="readout">
            P: <b>{(pTotal * 1000).toFixed(1)} {tr("мВт", "mW")}</b>
          </span>
          <span className="readout">
            U(a): <b>{fmtU(sol.potentials.n2 ?? 0)}</b>
          </span>
          {onR4 && (
            <span className="readout">
              U(b): <b>{fmtU(sol.potentials.n3 ?? 0)}</b>
            </span>
          )}
          <span className="readout">
            I(R₁): <b>{fmtI(Math.abs(sol.currents.R1 ?? 0))}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label={tr("ЭДС E", "EMF E")} value={E} min={1} max={24} step={1} unit={tr("В", "V")} onChange={setE} />
          <Slider label="R₁" value={r1} min={10} max={500} step={10} unit={tr("Ом", "Ω")} onChange={setR1} />
          <Slider label="R₂" value={r2} min={10} max={500} step={10} unit={tr("Ом", "Ω")} onChange={setR2} />
          <Slider label="R₃" value={r3} min={10} max={500} step={10} unit={tr("Ом", "Ω")} onChange={setR3} />
          <Slider label="R₄" value={r4} min={10} max={500} step={10} unit={tr("Ом", "Ω")} onChange={setR4} />
          <Slider label="R₅" value={r5} min={10} max={500} step={10} unit={tr("Ом", "Ω")} onChange={setR5} />
        </div>
        <div className="sim-controls" style={{ marginTop: 4 }}>
          <label className="chip" style={{ cursor: "pointer", gap: 7 }}>
            <input type="checkbox" checked={onR3} onChange={(e) => setOnR3(e.target.checked)} /> {tr("R₃ подключён", "R₃ connected")}
          </label>
          <label className="chip" style={{ cursor: "pointer", gap: 7 }}>
            <input type="checkbox" checked={onR4} onChange={(e) => setOnR4(e.target.checked)} /> {tr("ветвь R₄–R₅ подключена", "branch R₄–R₅ connected")}
          </label>
        </div>
        <p className="sim-note">
          {tr("Меняй параметры и смотри, как перераспределяются токи. Узлы", "Change the parameters and watch how the currents redistribute. Nodes")}{" "}
          <b>a</b> {tr("и", "and")} <b>b</b> {tr("отмечены на схеме: напряжение между ними считается по второму закону Кирхгофа.", "are marked on the diagram: the voltage between them follows from Kirchhoff's voltage law.")}
        </p>
      </div>
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  fmt,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
  fmt?: (v: number) => string;
}) {
  return (
    <div className="control">
      <label>
        <span>{label}</span>
        <b>
          {fmt ? fmt(value) : value} {unit}
        </b>
      </label>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
