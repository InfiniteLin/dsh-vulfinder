import React from "react";
import { createRoot } from "react-dom/client";
import { Console } from "./Console";
import { demoSource, liveSource } from "./data";
import "./console.css";
import "./compact.css";
import "./preview.css";
const live = new URLSearchParams(location.search).get("source") === "live";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Console source={live ? liveSource : demoSource} />
  </React.StrictMode>,
);
