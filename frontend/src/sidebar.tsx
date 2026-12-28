import React from "react";
import { WhaleIcon } from "./WhaleIcon";
import { Console } from "./Console";
import { liveSource } from "./data";
import { PLACEMENT_OPTIONS } from "./PlacementSettingsPanel";
import {
  placementStore,
  placementTargets,
  useConsolePlacement,
} from "./placement";
import type { ConsolePlacement, Snapshot } from "./types";
import {
  HostAgentSessions,
  type HostTabProps,
  type SidebarService,
} from "./HostAgentSessions";
// CSS is bundled as text; no host CSS loader or extra network request required.
// @ts-ignore esbuild text loader
import styles from "./console.css";
// @ts-ignore esbuild text loader
import compact from "./compact.css";

interface SlotsService {
  inject?: (slotName: string, callback: () => () => void) => () => void;
  register?: (
    options: Record<string, unknown>,
    component: (props: Record<string, unknown>) => React.ReactNode,
  ) => () => void;
}

interface SidebarRightControllerFace {
  mounted?: { getSnapshot?: () => string | undefined };
  tabsIn?: (sessionId: string) => readonly { id: string; kind: string }[];
  active?: () => { id: string; kind: string } | undefined;
  close?: (tabId: string) => void;
}

interface SidebarContext {
  betterSidebar?: SidebarService;
  slots?: SlotsService;
  sidebarRight?: SidebarRightControllerFace;
  get?: (name: string) => unknown;
  effect?: (fn: () => () => void, name: string) => void;
  inject?: (deps: string[], callback: (ctx: SidebarContext) => void) => void;
}

const CONSOLE_TAB_ID = "vulfinder:console";

function readService<T>(
  ctx: SidebarContext | undefined,
  serviceName: string,
): T | undefined {
  if (!ctx) return undefined;
  if (typeof ctx.get === "function") {
    const resolved = ctx.get(serviceName) as T | undefined;
    if (resolved !== undefined) return resolved;
    if (!Object.prototype.hasOwnProperty.call(ctx, serviceName)) {
      return undefined;
    }
  }
  try {
    return (ctx as Record<string, unknown>)[serviceName] as T | undefined;
  } catch {
    return undefined;
  }
}

const syntheticCtxCache = new WeakMap<object, unknown>();

function createSafeClientContext(rawCtx: SidebarContext): unknown {
  let cached = syntheticCtxCache.get(rawCtx as object);
  if (cached) return cached;
  if (typeof Proxy !== "function" || typeof rawCtx.get !== "function") {
    return rawCtx;
  }
  const safeGet = (serviceName: string) => rawCtx.get!(serviceName);
  cached = new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === "get") return safeGet;
        if (typeof prop === "string") {
          const service = safeGet(prop);
          if (service !== undefined) return service;
        }
        try {
          const value = Reflect.get(rawCtx as object, prop);
          return typeof value === "function" ? value.bind(rawCtx) : value;
        } catch {
          return undefined;
        }
      },
    },
  );
  syntheticCtxCache.set(rawCtx as object, cached);
  return cached;
}

const storeAdapters = new WeakMap<
  SidebarService,
  { getSnapshot: () => unknown; subscribe: (cb: () => void) => () => void }
>();

function storeAdapterFor(service: SidebarService) {
  let adapter = storeAdapters.get(service);
  if (!adapter) {
    const empty = {};
    adapter = {
      getSnapshot: () => service.getSnapshot?.() ?? empty,
      subscribe: (cb: () => void) => service.subscribeState?.(cb) ?? (() => {}),
    };
    storeAdapters.set(service, adapter);
  }
  return adapter;
}

function closeOpenRightSidebarTabs(
  ctx: SidebarContext,
  service?: SidebarService,
) {
  try {
    const right = readService<SidebarRightControllerFace>(ctx, "sidebarRight");
    const mountedSession = right?.mounted?.getSnapshot?.();
    if (mountedSession && typeof right?.tabsIn === "function") {
      for (const tab of right.tabsIn(mountedSession)) {
        if (tab?.kind === CONSOLE_TAB_ID) right.close?.(tab.id);
      }
      return;
    }
    const active = right?.active?.();
    if (active?.kind === CONSOLE_TAB_ID) {
      right?.close?.(active.id);
      return;
    }
    service?.closeTab?.(CONSOLE_TAB_ID);
  } catch {
    // Closing open tabs on placement switch is best-effort.
  }
}

function VulfinderPluginConfigCard() {
  const placement = useConsolePlacement();
  const [saving, setSaving] = React.useState(false);

  const choose = async (next: ConsolePlacement) => {
    if (saving || next === placement) return;
    const prev = placement;
    setSaving(true);
    placementStore.set(next);
    try {
      const res = await liveSource.configurePlacement(next);
      placementStore.set(res.consolePlacement);
    } catch {
      placementStore.set(prev);
    } finally {
      setSaving(false);
    }
  };

  return React.createElement(
    React.Fragment,
    null,
    React.createElement("style", null, compact),
    React.createElement(
      "div",
      { className: "vf-plugin-config-card" },
      React.createElement(
        "div",
        { className: "vf-plugin-config-row" },
        React.createElement("span", null, "漏洞控制台显示位置"),
        React.createElement(
          "div",
          {
            className: "vf-plugin-config-options",
            role: "radiogroup",
            "aria-label": "漏洞控制台显示位置",
          },
          [
            { value: "both" as const, label: "同时显示" },
            { value: "center" as const, label: "中间对话区" },
            { value: "sidebar" as const, label: "右侧边栏" },
          ].map((opt) =>
            React.createElement(
              "button",
              {
                key: opt.value,
                type: "button",
                role: "radio",
                disabled: saving,
                "aria-checked": placement === opt.value,
                title: PLACEMENT_OPTIONS.find((item) => item.value === opt.value)
                  ?.desc,
                onClick: () => void choose(opt.value),
              },
              opt.label,
            ),
          ),
        ),
      ),
    ),
  );
}

export const name = "dsh-vulfinder-client";
export const inject = ["slots"];
export { placementStore };

export function apply(ctx: SidebarContext) {
  void placementStore.syncFromServer();

  let latestService = readService<SidebarService>(ctx, "betterSidebar");

  const mountSidebar = (sidebarCtx: SidebarContext) => {
    const service =
      readService<SidebarService>(sidebarCtx, "betterSidebar") ??
      readService<SidebarService>(ctx, "betterSidebar");
    if (!service?.registerTab) return;
    latestService = service;

    let disposeTab: (() => void) | undefined;
    const registerSidebarTab = () =>
      service.registerTab({
        id: CONSOLE_TAB_ID,
        title: "漏洞控制台",
        description: "追踪意图、事实与漏洞发现的探索链路",
        order: 35,
        single: true,
        icon: (size: number) => React.createElement(WhaleIcon, { size }),
        component: (props: HostTabProps) =>
          React.createElement(
            React.Fragment,
            null,
            React.createElement("style", null, styles + compact),
            React.createElement(Console, {
              source: liveSource,
              visible: props?.visible !== false,
              preferredSessionId: props?.scope?.sessionId,
              renderAgentSessions: (
                active: boolean,
                task?: Snapshot | null,
                taskLoading?: boolean,
              ) =>
                React.createElement(HostAgentSessions, {
                  service,
                  hostProps: props,
                  active,
                  task,
                  taskLoading,
                }),
            }),
          ),
      });

    const syncSidebar = () => {
      const wantSidebar = placementTargets(placementStore.getSnapshot()).sidebar;
      if (wantSidebar && !disposeTab) {
        disposeTab = registerSidebarTab();
      } else if (!wantSidebar && disposeTab) {
        closeOpenRightSidebarTabs(ctx, service);
        const currentDispose = disposeTab;
        disposeTab = undefined;
        currentDispose();
      }
    };

    syncSidebar();
    const unsub = placementStore.subscribe(syncSidebar);
    const effectHost = sidebarCtx?.effect ? sidebarCtx : ctx;
    if (effectHost.effect) {
      effectHost.effect(
        () => () => {
          unsub();
          const currentDispose = disposeTab;
          disposeTab = undefined;
          currentDispose?.();
        },
        "vulfinder console tab",
      );
    }
  };

  if (ctx.inject) ctx.inject(["betterSidebar"], mountSidebar);
  else mountSidebar(ctx);

  const slots = readService<SlotsService>(ctx, "slots");
  if (slots?.inject && slots?.register) {
    let disposeCenterInject: (() => void) | undefined;
    let disposePluginConfigInject: (() => void) | undefined;

    try {
      disposeCenterInject = slots.inject("conversation.view", () => {
        let disposeView: (() => void) | undefined;

        const registerCenterView = () =>
          slots.register!(
            {
              name: "conversation.view",
              id: CONSOLE_TAB_ID,
              order: 15,
              label: "漏洞控制台",
            },
            (slotProps: Record<string, unknown>) => {
              const sessionId =
                typeof slotProps?.sessionId === "string"
                  ? slotProps.sessionId
                  : undefined;
              const service =
                latestService ??
                readService<SidebarService>(ctx, "betterSidebar");
              const syntheticHostProps: HostTabProps | undefined = service
                ? {
                    ctx: createSafeClientContext(ctx),
                    store: storeAdapterFor(service),
                    scope: sessionId ? { sessionId } : undefined,
                    visible: true,
                  }
                : undefined;

              return React.createElement(
                "div",
                {
                  className: "vf-center-view-host",
                  "data-conversation-composer-overlay": "",
                },
                React.createElement("style", null, styles + compact),
                React.createElement(Console, {
                  source: liveSource,
                  visible: true,
                  preferredSessionId: sessionId,
                  renderAgentSessions:
                    service && syntheticHostProps
                      ? (
                          active: boolean,
                          task?: Snapshot | null,
                          taskLoading?: boolean,
                        ) =>
                          React.createElement(HostAgentSessions, {
                            service,
                            hostProps: syntheticHostProps,
                            active,
                            task,
                            taskLoading,
                          })
                      : undefined,
                }),
              );
            },
          );

        const syncCenter = () => {
          const wantCenter = placementTargets(
            placementStore.getSnapshot(),
          ).center;
          if (wantCenter && !disposeView) {
            disposeView = registerCenterView();
          } else if (!wantCenter && disposeView) {
            const currentDispose = disposeView;
            disposeView = undefined;
            currentDispose();
          }
        };

        syncCenter();
        const unsub = placementStore.subscribe(syncCenter);
        return () => {
          unsub();
          const currentDispose = disposeView;
          disposeView = undefined;
          currentDispose?.();
        };
      });
    } catch (err) {
      console.warn("[dsh-vulfinder] conversation.view registration failed:", err);
    }

    try {
      disposePluginConfigInject = slots.inject(
        "plugins.bundle.config",
        () =>
          slots.register!(
            {
              name: "plugins.bundle.config",
              key: "dsh-vulfinder",
            },
            () => React.createElement(VulfinderPluginConfigCard),
          ),
      );
    } catch (err) {
      console.warn(
        "[dsh-vulfinder] plugins.bundle.config registration failed:",
        err,
      );
    }

    if (ctx.effect) {
      ctx.effect(
        () => () => {
          disposeCenterInject?.();
          disposePluginConfigInject?.();
        },
        "vulfinder center view and plugin config",
      );
    }
  }
}
