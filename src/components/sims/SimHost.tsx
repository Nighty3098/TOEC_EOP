import type { SimId } from "../../content/types";
import { DCLab } from "./DCLab";
import { FilterLab } from "./FilterLab";
import { NonlinearLab } from "./NonlinearLab";
import { OpAmpLab } from "./OpAmpLab";
import { OscillatorLab } from "./OscillatorLab";
import { RcTransientLab } from "./RcTransientLab";
import { ResonanceLab } from "./ResonanceLab";
import { RlcPhasorLab } from "./RlcPhasorLab";
import { RlcTransientLab } from "./RlcTransientLab";
import { SpectrumLab } from "./SpectrumLab";
import { TransformerLab } from "./TransformerLab";
import { TwoPortLab } from "./TwoPortLab";

const SIMS: Record<SimId, () => React.ReactElement> = {
  "dc-lab": () => <DCLab />,
  "ohm-lab": () => <DCLab />,
  "ac-phasor": () => <RlcPhasorLab />,
  "rlc-series": () => <RlcPhasorLab />,
  resonance: () => <ResonanceLab />,
  "transient-rc": () => <RcTransientLab />,
  "transient-rlc": () => <RlcTransientLab />,
  "laplace-poles": () => <RlcTransientLab />,
  spectrum: () => <SpectrumLab />,
  "fourier-square": () => <SpectrumLab />,
  "filter-response": () => <FilterLab />,
  "butterworth-chebyshev": () => <FilterLab />,
  "two-port": () => <TwoPortLab />,
  opamp: () => <OpAmpLab />,
  nonlinear: () => <NonlinearLab />,
  "mutual-inductance": () => <TransformerLab />,
  oscillator: () => <OscillatorLab />,
};

export const SIM_IDS = Object.keys(SIMS) as SimId[];

export function SimHost({ id }: { id: SimId; title?: string }) {
  const render = SIMS[id];
  if (!render) return null;
  return render();
}
