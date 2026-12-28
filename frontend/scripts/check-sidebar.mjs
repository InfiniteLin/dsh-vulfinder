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
assert.deepEqual(Array.from(plugin.inject), ["slots"]);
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
assert.match(html, /费用/);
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

// Verify switching to an older historical task switches the embedded subagent
// view's scope.sessionId to that task's root Main session instead of staying
// pinned to the current host conversation.
let capturedSubagentProps = null;
let tabWithSubagent;
const mockSubagentDescriptor = {
  component(props) {
    capturedSubagentProps = props;
    return React.createElement(
      "div",
      { "data-subagent-root": props.scope?.sessionId },
      props.scope?.sessionId,
    );
  },
};
plugin.apply({
  inject(_deps, mount) {
    mount({
      betterSidebar: {
        registerTab(value) {
          tabWithSubagent = value;
          return () => {};
        },
        getTab(id) {
          return id === "subagent" ? mockSubagentDescriptor : undefined;
        },
      },
    });
  },
});
let jumpedMain = null;
const mockSessionListSnapshot = {
  phase: "ready",
  byId: {
    "session-newest-current": {
      id: "session-newest-current",
      cwd: "E:\\newest",
      displayTitle: "最新任务会话",
    },
    "session-old-main": {
      id: "session-old-main",
      cwd: "E:\\old-project",
      displayTitle: "旧任务历史主对话",
    },
    "planner-old-child": {
      id: "planner-old-child",
      cwd: "E:\\old-project",
      displayTitle: "vulfinder-planner",
      origin: "subagent",
      parentId: "session-old-main",
    },
  },
  projectionsBySession: {},
};
const richHostProps = {
  ctx: {
    sessions: {
      list: {
        subscribe: () => () => {},
        getSnapshot: () => mockSessionListSnapshot,
      },
    },
    get(name) {
      if (name === "uiWorkspace") {
        return {
          openSession(id) {
            jumpedMain = id;
          },
        };
      }
      return undefined;
    },
  },
  store: {},
  scope: { sessionId: "session-newest-current", cwd: "E:\\newest" },
  visible: true,
  onSubagentJump() {},
};
const richConsole = tabWithSubagent
  .component(richHostProps)
  .props.children.find((child) => typeof child.type === "function");
const oldTaskMarkup = renderToStaticMarkup(
  richConsole.props.renderAgentSessions(true, {
    taskId: "task-old-1",
    goal: "Old audit",
    status: "done",
    mainSessionId: null,
    plannerSessionId: "planner-old-child",
    intents: [],
    facts: [],
    findings: [],
  }),
);
assert.ok(capturedSubagentProps, "host subagent tab component should render");
assert.equal(
  capturedSubagentProps.scope.sessionId,
  "session-old-main",
  "old task should resolve plannerSessionId up to its historical main session",
);
assert.equal(capturedSubagentProps.scope.cwd, "E:\\old-project");
assert.equal(
  capturedSubagentProps.onSubagentJump,
  undefined,
  "historical task view must not trigger jump side-effects on the unrelated current host scope",
);
assert.match(oldTaskMarkup, /旧任务历史主对话/);
assert.match(oldTaskMarkup, /打开对应主对话/);
assert.equal(jumpedMain, null);

// Verify center conversation.view registration and dynamic live switching
// between "both", "center", and "sidebar" placements.
const activeSlots = new Map();
const activeSidebarTabs = new Map();
const closedRightTabs = [];
const placementCleanups = [];
plugin.placementStore.set("both");
plugin.apply({
  slots: {
    inject(slotName, fn) {
      const dispose = fn();
      return () => dispose?.();
    },
    register(options, component) {
      const key = `${options.name}:${options.id ?? options.key}`;
      activeSlots.set(key, { options, component });
      return () => {
        activeSlots.delete(key);
      };
    },
  },
  sidebarRight: {
    mounted: { getSnapshot: () => "session-newest-current" },
    tabsIn: () => [{ id: "native-tab-1", kind: "vulfinder:console" }],
    close(id) {
      closedRightTabs.push(id);
    },
  },
  inject(_deps, mount) {
    mount({
      betterSidebar: {
        registerTab(value) {
          activeSidebarTabs.set(value.id, value);
          return () => {
            activeSidebarTabs.delete(value.id);
          };
        },
        getTab(id) {
          return id === "subagent" ? mockSubagentDescriptor : undefined;
        },
      },
    });
  },
  effect(fn) {
    placementCleanups.push(fn());
  },
});

assert.equal(activeSidebarTabs.has("vulfinder:console"), true, "both: sidebar tab mounted");
assert.equal(activeSlots.has("conversation.view:vulfinder:console"), true, "both: center view mounted");
assert.equal(activeSlots.has("plugins.bundle.config:dsh-vulfinder"), true, "plugin config card mounted");
const centerEntry = activeSlots.get("conversation.view:vulfinder:console");
assert.equal(centerEntry.options.label, "漏洞控制台");
assert.equal(centerEntry.options.order, 15);
const centerHtml = renderToStaticMarkup(
  centerEntry.component({ sessionId: "session-newest-current" }),
);
assert.match(centerHtml, /vf-center-view-host/);
assert.match(centerHtml, /data-conversation-composer-overlay=""/);
assert.match(centerHtml, /\[data-conversation-scroll\]:has\(\.vf-center-view-host\) > \[data-composer-seat\]/);
assert.match(centerHtml, /漏洞控制台/);

// Switch to center-only: closes open right-sidebar tab and unmounts sidebar entry, keeps center view
plugin.placementStore.set("center");
assert.equal(activeSidebarTabs.has("vulfinder:console"), false, "center: sidebar tab unmounted");
assert.equal(activeSlots.has("conversation.view:vulfinder:console"), true, "center: center view stays mounted");
assert.deepEqual(closedRightTabs, ["native-tab-1"]);

// Switch to sidebar-only: unmounts center view, re-mounts sidebar entry
plugin.placementStore.set("sidebar");
assert.equal(activeSidebarTabs.has("vulfinder:console"), true, "sidebar: sidebar tab re-mounted");
assert.equal(activeSlots.has("conversation.view:vulfinder:console"), false, "sidebar: center view unmounted");

// Switch back to both
plugin.placementStore.set("both");
assert.equal(activeSidebarTabs.has("vulfinder:console"), true);
assert.equal(activeSlots.has("conversation.view:vulfinder:console"), true);
for (const fn of placementCleanups) fn?.();
assert.equal(activeSidebarTabs.size, 0);
assert.equal(activeSlots.size, 0);

// Verify fault isolation: an error in plugins.bundle.config never blocks
// conversation.view or betterSidebar registration.
const isolatedSlots = new Set();
const isolatedSidebar = new Set();
plugin.placementStore.set("both");
plugin.apply({
  slots: {
    inject(slotName, fn) {
      if (slotName === "plugins.bundle.config") {
        throw new Error("simulated plugin-manager slot failure");
      }
      return fn();
    },
    register(options) {
      isolatedSlots.add(`${options.name}:${options.id ?? options.key}`);
      return () => {};
    },
  },
  inject(_deps, mount) {
    mount({
      betterSidebar: {
        registerTab(value) {
          isolatedSidebar.add(value.id);
          return () => {};
        },
      },
    });
  },
});
assert.equal(isolatedSidebar.has("vulfinder:console"), true);
assert.equal(isolatedSlots.has("conversation.view:vulfinder:console"), true);

// Verify strict Cordis Context proxy semantics: accessing uninjected service
// properties directly (instead of ctx.get(...)) throws like real Cordis in DSH.
const strictServices = {
  slots: {
    inject(_slotName, fn) {
      const dispose = fn();
      return () => dispose?.();
    },
    register(options, component) {
      strictSlots.set(`${options.name}:${options.id ?? options.key}`, {
        options,
        component,
      });
      return () => {
        strictSlots.delete(`${options.name}:${options.id ?? options.key}`);
      };
    },
  },
  betterSidebar: {
    registerTab(value) {
      strictSidebarTabs.set(value.id, value);
      return () => {
        strictSidebarTabs.delete(value.id);
      };
    },
    getTab(id) {
      return id === "subagent" ? mockSubagentDescriptor : undefined;
    },
    getSnapshot: () => ({ prefs: {} }),
    subscribeState: () => () => {},
  },
  sidebarRight: {
    mounted: { getSnapshot: () => "session-newest-current" },
    tabsIn: () => [{ id: "strict-tab-1", kind: "vulfinder:console" }],
    close(id) {
      strictClosedTabs.push(id);
    },
  },
  sessions: {
    list: {
      subscribe: () => () => {},
      getSnapshot: () => mockSessionListSnapshot,
    },
  },
};
const strictSlots = new Map();
const strictSidebarTabs = new Map();
const strictClosedTabs = [];
const strictCleanups = [];
const makeStrictCtx = (injected) =>
  new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === "get") {
          return (name) => strictServices[name];
        }
        if (prop === "inject") {
          return (deps, cb) => cb(makeStrictCtx(new Set([...injected, ...deps])));
        }
        if (prop === "effect") {
          return (fn) => {
            strictCleanups.push(fn());
          };
        }
        if (typeof prop === "string" && prop in strictServices) {
          if (!injected.has(prop)) {
            throw new Error(`cannot get property "${prop}" without inject`);
          }
          return strictServices[prop];
        }
        return undefined;
      },
    },
  );
plugin.placementStore.set("both");
plugin.apply(makeStrictCtx(new Set(Array.from(plugin.inject))));
assert.equal(strictSidebarTabs.has("vulfinder:console"), true);
assert.equal(strictSlots.has("conversation.view:vulfinder:console"), true);
assert.equal(strictSlots.has("plugins.bundle.config:dsh-vulfinder"), true);
// Center view's Agent会话 must work without triggering strict ctx.sessions throw
const strictCenterEl = strictSlots
  .get("conversation.view:vulfinder:console")
  .component({ sessionId: "session-newest-current" });
const strictCenterConsole = strictCenterEl.props.children.find(
  (child) => typeof child?.type === "function",
);
const strictCenterAgentHtml = renderToStaticMarkup(
  strictCenterConsole.props.renderAgentSessions(true, {
    taskId: "task-old-1",
    goal: "Old audit",
    status: "done",
    mainSessionId: null,
    plannerSessionId: "planner-old-child",
    intents: [],
    facts: [],
    findings: [],
  }),
);
assert.match(strictCenterAgentHtml, /session-old-main/);
// Switching to center must also close right-sidebar tab without triggering ctx.sidebarRight throw
plugin.placementStore.set("center");
assert.deepEqual(strictClosedTabs, ["strict-tab-1"]);
plugin.placementStore.set("both");
for (const fn of strictCleanups) fn?.();

assert.doesNotMatch(
  renderToStaticMarkup(tab.component({ visible: false })),
  /class="vf-console"/,
);
cleanup();
assert.equal(disposed, true);
console.log(
  "PASS: ModuleLoader, host React sharing, tab registration, SSR, hidden tab, disposal.",
);
