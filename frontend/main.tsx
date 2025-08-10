import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import { WagmiConfig } from "wagmi";
import { wagmiClient } from "./lib/wagmi";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WagmiConfig client={wagmiClient}>
      <App />
    </WagmiConfig>
  </React.StrictMode>
);
