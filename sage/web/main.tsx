import React from "react";
import { createRoot } from "react-dom/client";
import App from "../desktop/src/App";
import { installOfflineBridge } from "../desktop/src/lib/offline-bridge";
import "../desktop/src/styles.css";

const container = document.getElementById("root");
if (!container) throw new Error("missing root element");

installOfflineBridge();

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
