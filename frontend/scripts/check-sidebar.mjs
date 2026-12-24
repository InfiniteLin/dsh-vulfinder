import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

let plugin;
vm.runInNewContext(
  await readFile(new URL("../dist/sidebar/index.js", import.meta.url), "utf8"),
  {
    URLSearchParams,
    window: {
      location: { search: "" },
      __ModuleLoader__: {
        load({ id, factory }) {
          assert.equal(id, "dsh-vulfinder");
          plugin = factory((name) => {
            assert.equal(name, "react");
            return React;
          });
        },
      },
    },
  },
);
assert.equal(plugin.name, "dsh-vulfinder-client");
let tab;
let cleanup;
let disposed = false;
plugin.apply({
  inject(deps, mount) {
    assert.deepEqual(Array.from(deps), ["betterSidebar"]);
    mount({
      betterSidebar: {
        registerTab(value) {
          tab = value;
          return () => {
            disposed = true;
          };
        },
      },
    });
  },
  effect(fn) {
    cleanup = fn();
  },
});
assert.equal(tab.id, "vulfinder:console");
const whale = await readFile(new URL("../src/whale.png", import.meta.url));
const iconSrc = `src="data:image/png;base64,${whale.toString("base64")}"`;
const icon = renderToStaticMarkup(tab.icon(16));
assert.ok(icon.includes(iconSrc), "The sidebar icon should embed the whale PNG");
assert.match(icon, /width="16" height="16"/);
assert.equal(typeof tab.component, "function");
const html = renderToStaticMarkup(tab.component({ visible: true }));
assert.match(html, /vf-console/);
assert.ok(html.includes(iconSrc), "The console header should use the same whale PNG");
assert.match(html, /data-vf-theme="light"/);
assert.match(html, /vf-graph-wrap/); // bundled stylesheet includes canvas sizing
assert.match(html, /漏洞控制台/);
assert.match(html, /Agent会话/);
const hostProps = {
  ctx: {},
  store: {},
  scope: { sessionId: "host-session" },
  visible: true,
  onSubagentJump() {},
};
const consoleElement = tab
  .component(hostProps)
  .props.children.find((child) => typeof child.type === "function");
const embedded = consoleElement.props.renderAgentSessions(true);
assert.equal(
  embedded.props.hostProps,
  hostProps,
  "all native tab props must be forwarded by identity",
);
assert.equal(embedded.props.active, true);
assert.equal(
  consoleElement.props.renderAgentSessions(false).props.active,
  false,
);
assert.doesNotMatch(
  renderToStaticMarkup(tab.component({ visible: false })),
  /class="vf-console"/,
);
cleanup();
assert.equal(disposed, true);
console.log(
  "PASS: ModuleLoader, host React sharing, tab registration, SSR, hidden tab, disposal.",
);
