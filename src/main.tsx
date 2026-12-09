import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import "./styles/base.css";
import "./styles/app.css";
import App from "./App";
import { initTelemetry } from "./lib/telemetry";

initTelemetry();

console.log('%c ЛУЧШЕ РЕШАЙ САМ', 'font-size: 100px; color: var(--ink); font-weight: bold; text-shadow: 0 0 4px var(--copper);');

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
