import { useState } from "react";
import { Inductor, Wire } from "./schematic";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

const TAU = Math.PI * 2;

/** Воздушный трансформатор: взаимная индукция, вносимое сопротивление. */
export function TransformerLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [L1mH, setL1] = useState(100);
  const [L2mH, setL2] = useState(400);
  const [k, setK] = useState(0.8);
  const [Rn, setRn] = useState(50);
  const [f, setF] = useState(50);

  const L1 = L1mH / 1000;
  const L2 = L2mH / 1000;
  const w = TAU * f;
  const M = k * Math.sqrt(L1 * L2);
  const n = Math.sqrt(L2 / L1);
  const Zin = { re: 0, im: w * L1 + (w * w * M * M * Rn) / (Rn * Rn + Math.pow(w * L2, 2)) };
  Zin.re = (w * w * M * M * Rn) / (Rn * Rn + Math.pow(w * L2, 2));
  Zin.im = w * L1 - (w * w * M * M * w * L2) / (Rn * Rn + Math.pow(w * L2, 2));
  const ZinMag = Math.hypot(Zin.re, Zin.im);
  const ZinIdeal = Rn / (n * n);
  const U2U1NoLoad = M / L1;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="magnet" /> {tr("Воздушный трансформатор", "Air-core transformer")}</span>
        <span className="chip teal">M = k·√(L₁L₂)</span>
      </div>
      <div className="sim-body">
        <svg viewBox="0 0 560 170" className="sim-svg">
          <Wire d="M40,40 H120" />
          <Inductor x1={120} y1={40} x2={200} y2={40} label="L₁" value={`${L1mH} ${tr("мГн", "mH")}`} />
          <Wire d="M200,40 H260 V120 H40 V40" />
          <Wire d="M330,40 H420" />
          <Inductor x1={330} y1={40} x2={410} y2={40} label="L₂" value={`${L2mH} ${tr("мГн", "mH")}`} />
          <Wire d="M410,40 H470 V120 H330 V40" />
          <path d="M215,55 q20,30 95,30 q-30,-20 -30,-30" fill="none" stroke="var(--copper)" strokeDasharray="3 3" strokeWidth={1.2} />
          <path d="M215,70 q20,30 95,30 q-30,-20 -30,-30" fill="none" stroke="var(--copper)" strokeDasharray="3 3" strokeWidth={1.2} />
          <text x={255} y={30} fontSize={11} fill="var(--copper)" fontFamily="var(--mono)">
            M
          </text>
          <text x={42} y={132} fontSize={10.5} fill="var(--ink-3)" fontFamily="var(--mono)">
            {tr("первичная", "primary")}
          </text>
          <text x={400} y={132} fontSize={10.5} fill="var(--ink-3)" fontFamily="var(--mono)">
            {tr("вторичная", "secondary")}
          </text>
        </svg>

        <div className="readouts">
          <span className="readout">
            M: <b>{(M * 1000).toFixed(1)} {tr("мГн", "mH")}</b>
          </span>
          <span className="readout">
            n = √(L₂/L₁): <b>{n.toFixed(2)}</b>
          </span>
          <span className="readout">
            k: <b>{k.toFixed(2)}</b>
          </span>
          <span className="readout">
            Re Z{tr("вх", "in")}: <b>{Zin.re.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            Im Z{tr("вх", "in")}: <b>{Zin.im.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            |Z{tr("вх", "in")}|: <b>{ZinMag.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            Z{tr("вх", "in")} {tr("идеал.", "ideal")} = R{tr("н", "load")}/n²: <b>{ZinIdeal.toFixed(1)} {tr("Ом", "Ω")}</b>
          </span>
          <span className="readout">
            U₂/U₁ {tr("без нагрузки", "no load")}: <b>{U2U1NoLoad.toFixed(2)}</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label="L₁" value={L1mH} min={10} max={500} step={10} unit={tr("мГн", "mH")} onChange={setL1} />
          <Slider label="L₂" value={L2mH} min={10} max={500} step={10} unit={tr("мГн", "mH")} onChange={setL2} />
          <Slider label={tr("k (связь)", "k (coupling)")} value={k} min={0} max={1} step={0.05} onChange={setK} />
          <Slider label="Rн" value={Rn} min={5} max={500} step={5} unit={tr("Ом", "Ω")} onChange={setRn} />
          <Slider label="f" value={f} min={10} max={500} step={10} unit={tr("Гц", "Hz")} onChange={setF} />
        </div>
        <p className="sim-note">
          {tr("Трансформатор согласует сопротивления: при идеальной связи (k→1) входное сопротивление равно Rн/n². Чем больше k, тем сильнее вторичная цепь «отражается» в первичную.", "A transformer matches impedances: with ideal coupling (k→1) the input impedance equals Rload/n². The larger k, the more strongly the secondary circuit is “reflected” into the primary.")}
        </p>
      </div>
    </div>
  );
}
