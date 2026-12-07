import React, { useCallback, useSyncExternalStore } from "react";

// Mirror only the public BetterSidebar service surface used here. Resolve the
// registered builtin at runtime; never bundle or fork its implementation.
export interface HostTabProps {
  ctx?: unknown;
  store?: unknown;
  scope?: { sessionId: string; cwd?: string; repoRoot?: string };
  visible?: boolean;
  tab?: unknown;
  onSubagentJump?: (sessionId: string) => void;
  [key: string]: unknown;
}
export interface HostTabDescriptor {
  component: (props: HostTabProps) => React.ReactNode;
}
export interface SidebarService {
  registerTab(tab: Record<string, unknown>): (() => void) | undefined;
  getTab?: (id: string) => HostTabDescriptor | undefined;
  subscribe?: (listener: () => void) => () => void;
}
const noDescriptor = () => undefined;
export function HostAgentSessions({
  service,
  hostProps,
  active,
}: {
  service: SidebarService;
  hostProps: HostTabProps;
  active: boolean;
}) {
  const subscribe = useCallback(
    (listener: () => void) => service.subscribe?.(listener) ?? (() => {}),
    [service],
  );
  const read = useCallback(() => service.getTab?.("subagent"), [service]);
  const descriptor = useSyncExternalStore(subscribe, read, noDescriptor);
  if (!descriptor?.component)
    return (
      <div className="vf-empty">
        <strong>任务管理组件尚未就绪</strong>
        <p>请确认 Harness 的 Better Sidebar 已加载“任务管理”功能。</p>
      </div>
    );
  if (!hostProps.ctx || !hostProps.store || !hostProps.scope?.sessionId)
    return (
      <div className="vf-empty">
        <strong>当前会话上下文尚未就绪</strong>
        <p>Agent会话沿用 Harness 当前会话的任务管理视图。</p>
      </div>
    );
  return (
    <div className="vf-native-surface">
      {React.createElement(descriptor.component, {
        ...hostProps,
        visible: active,
      })}
    </div>
  );
}
