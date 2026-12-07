import React from "react";
import { GitBranch } from "lucide-react";
import { Console } from "./Console";
import { liveSource } from "./data";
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

interface SidebarContext {
  betterSidebar?: SidebarService;
  get?: (name: string) => SidebarContext["betterSidebar"];
  effect?: (fn: () => () => void, name: string) => void;
  inject?: (deps: string[], callback: (ctx: SidebarContext) => void) => void;
}
export const name = "dsh-vulfinder-client";
export const inject = ["slots"];
export function apply(ctx: SidebarContext) {
  const mount = (sidebarCtx: SidebarContext) => {
    const service = sidebarCtx?.betterSidebar ?? ctx.get?.("betterSidebar");
    if (!service?.registerTab) return;
    const dispose = service.registerTab({
      id: "vulfinder:console",
      title: "漏洞控制台",
      description: "追踪意图、事实与漏洞发现的探索链路",
      order: 35,
      single: true,
      icon: (size: number) => React.createElement(GitBranch, { size }),
      component: (props: HostTabProps) =>
        React.createElement(
          React.Fragment,
          null,
          React.createElement("style", null, styles + compact),
          React.createElement(Console, {
            source: liveSource,
            visible: props?.visible !== false,
            renderAgentSessions: (active: boolean) =>
              React.createElement(HostAgentSessions, {
                service,
                hostProps: props,
                active,
              }),
          }),
        ),
    });
    if (ctx.effect && dispose)
      ctx.effect(() => dispose, "vulfinder console tab");
  };
  if (ctx.inject) ctx.inject(["betterSidebar"], mount);
  else mount(ctx);
}
