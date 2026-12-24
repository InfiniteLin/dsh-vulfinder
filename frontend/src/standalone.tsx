import React from "react";
import { createRoot } from "react-dom/client";
import { Console } from "./Console";
import { liveSource } from "./data";
import whale from "./whale.png";
// Bundled as text by esbuild; the standalone window must not depend on a host
// CSS loader or a second network request.
// @ts-ignore esbuild text loader
import styles from "./console.css";
// @ts-ignore esbuild text loader
import compact from "./compact.css";

const style = document.createElement("style");
style.textContent = styles + compact;
const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/png";
favicon.href = whale;
document.head.append(style, favicon);
document.body.style.margin = "0";
document.body.style.background = "#101713";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Console source={liveSource} visible />
  </React.StrictMode>,
);
