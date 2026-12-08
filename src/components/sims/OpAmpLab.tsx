import { useState } from "react";
import { CurrentArrow, Ground, NodeDot, Resistor, Wire } from "./schematic";
import { useT } from "../../i18n/ui";
import { Icon } from "../ui/Icon";
import { Slider } from "./DCLab";

type Mode = "inverting" | "noninv" | "buffer";

export function OpAmpLab() {
  const { lang } = useT();
  const tr = (r: string, e: string) => (lang === "ru" ? r : e);
  const [mode, setMode] = useState<Mode>("inverting");
  const [R1, setR1] = useState(10);
  const [R2, setR2] = useState(30);
  const [Uin, setUin] = useState(0.5);

  const K = mode === "inverting" ? -R2 / R1 : mode === "noninv" ? 1 + R2 / R1 : 1;
  const Uout = K * Uin;
  const I1 = Uin / R1;

  const minusY = 80;
  const plusY = 122;

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="sim-title"><Icon name="chip" /> {tr("Операционный усилитель", "Operational amplifier")}</span>
        <span className="chip teal">K = −R₂/R₁ {tr("или", "or")} 1 + R₂/R₁</span>
      </div>
      <div className="sim-body">
        <div className="tabs">
          <button className={`tab ${mode === "inverting" ? "active" : ""}`} onClick={() => setMode("inverting")}>
            {tr("Инвертирующий", "Inverting")}
          </button>
          <button className={`tab ${mode === "noninv" ? "active" : ""}`} onClick={() => setMode("noninv")}>
            {tr("Неинвертирующий", "Non-inverting")}
          </button>
          <button className={`tab ${mode === "buffer" ? "active" : ""}`} onClick={() => setMode("buffer")}>
            {tr("Повторитель", "Buffer")}
          </button>
        </div>

        <svg viewBox="0 0 560 190" className="sim-svg">
          {/* треугольник ОУ */}
          <path d="M300,55 L300,145 L375,100 Z" fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
          <text x={307} y={minusY + 4} fontSize={14} fill="var(--ink-2)" fontFamily="var(--mono)">
            −
          </text>
          <text x={307} y={plusY + 4} fontSize={14} fill="var(--ink-2)" fontFamily="var(--mono)">
            +
          </text>
          <text x={330} y={104} fontSize={10.5} fill="var(--ink-3)" fontFamily="var(--mono)">
            {tr("ОУ", "op-amp")}
          </text>

          {/* вход */}
          {mode !== "noninv" && (
            <>
              <Wire d={`M60,${minusY} H130`} />
              <Resistor x1={130} y1={minusY} x2={190} y2={minusY} label="R₁" value={`${R1} ${tr("кОм", "kΩ")}`} />
              <Wire d={`M190,${minusY} H300`} />
              <NodeDot x={240} y={minusY} />
              <text x={52} y={minusY - 10} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
                U{tr("вх", "in")}
              </text>
            </>
          )}
          {mode === "noninv" && (
            <>
              <Wire d={`M60,${plusY} H300`} />
              <text x={52} y={plusY - 10} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
                U{tr("вх", "in")}
              </text>
            </>
          )}

          {/* + вход на землю */}
          {mode !== "noninv" && (
            <>
              <Wire d={`M300,${plusY} H240 V150`} />
              <Ground x={240} y={150} />
            </>
          )}

          {/* обратная связь */}
          {mode !== "buffer" ? (
            <>
              <Wire d={`M360,100 H430 V26 H240 V${minusY}`} />
              <Resistor x1={310} y1={26} x2={370} y2={26} label="R₂" value={`${R2} ${tr("кОм", "kΩ")}`} />
              {mode === "noninv" && (
                <>
                  <Wire d={`M240,${minusY} V${minusY}`} />
                  <Resistor x1={240} y1={minusY} x2={240} y2={150} label="R₁" value={`${R1} ${tr("кОм", "kΩ")}`} />
                  <Ground x={240} y={150} />
                  <NodeDot x={240} y={minusY} />
                </>
              )}
            </>
          ) : (
            <Wire d={`M360,100 H430 V26 H300 V${minusY}`} />
          )}

          {/* выход */}
          <Wire d={`M375,100 H460`} />
          <NodeDot x={430} y={100} />
          <text x={466} y={96} fontSize={11} fill="var(--ink-3)" fontFamily="var(--mono)">
            U{tr("вых", "out")}
          </text>
          {mode !== "buffer" && <CurrentArrow x1={200} y1={minusY + 16} x2={260} y2={minusY + 16} label="I₁" color="var(--teal)" />}
        </svg>

        <div className="readouts">
          <span className="readout">
            K: <b>{K.toFixed(2)}</b>
          </span>
          <span className="readout">
            U{tr("вых", "out")}: <b>{(Uout * 1000).toFixed(0)} {tr("мВ", "mV")}</b>
          </span>
          <span className="readout">
            |I₁|: <b>{(I1 * 1000).toFixed(0)} {tr("мкА", "µA")}</b>
          </span>
          <span className="readout">
            R{tr("вх", "in")}: <b>{mode === "inverting" ? `${R1} ${tr("кОм", "kΩ")}` : tr("очень большая (→∞)", "very large (→∞)")}</b>
          </span>
          <span className="readout">
            R{tr("вых", "out")}: <b>≈ 0</b>
          </span>
        </div>

        <div className="sim-controls">
          <Slider label={tr("Uвх", "Uin")} value={Uin} min={0.05} max={1} step={0.05} unit={tr("В", "V")} onChange={setUin} />
          <Slider label="R₁" value={R1} min={1} max={50} step={1} unit={tr("кОм", "kΩ")} onChange={setR1} />
          <Slider label="R₂" value={R2} min={1} max={100} step={1} unit={tr("кОм", "kΩ")} onChange={setR2} />
        </div>
        <p className="sim-note">
          {tr("ОУ работает в линейном режиме только с отрицательной обратной связью: он сам выставляет выход так, чтобы напряжение между входами было почти нулевым («виртуальная земля» на − входе инвертирующего усилителя).", "An op-amp operates linearly only with negative feedback: it sets its output so that the voltage between the inputs is almost zero (“virtual ground” at the − input of the inverting amplifier).")}
        </p>
      </div>
    </div>
  );
}
