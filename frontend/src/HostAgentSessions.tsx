import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { Snapshot } from "./types";

// Mirror only the public BetterSidebar & DSH client session surfaces used here.
// Resolve the registered builtin at runtime; never bundle or fork its implementation.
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
  getSnapshot?: () => unknown;
  subscribeState?: (listener: () => void) => () => void;
  closeTab?: (tabId: string, scope?: { sessionId: string }) => void;
}

interface HostSessionSummary {
  id: string;
  cwd?: string;
  displayTitle?: string;
  origin?: string;
  parentId?: string;
  running?: boolean;
  formatStatus?: string;
}

interface HostSubagentCatalogEntry {
  id: string;
  mode?: string;
  label?: string;
}

interface HostProjectionSnapshot {
  state?: "idle" | "loading" | "ready" | "migration-required" | "error";
  values?: {
    subagentCatalog?: readonly HostSubagentCatalogEntry[];
  };
}

interface HostSessionListState {
  byId: Record<string, HostSessionSummary>;
  phase?: "pending" | "ready";
  projectionsBySession?: Record<string, HostProjectionSnapshot>;
}

interface HostSessionsFace {
  list?: {
    subscribe: (listener: () => void) => () => void;
    getSnapshot: () => HostSessionListState;
  };
  refresh?: () => Promise<void>;
  refreshProjections?: (sessionId: string) => Promise<void>;
  refreshSubagents?: (sessionId: string) => Promise<void>;
  open?: (sessionId: string) => void;
}

interface HostWorkspaceFace {
  openSession?: (target: string) => void;
}

interface HostClientContext {
  sessions?: HostSessionsFace;
  get?: (name: string) => unknown;
}

const EMPTY_SESSION_LIST: HostSessionListState = {
  byId: {},
  phase: "pending",
  projectionsBySession: {},
};

const noopUnsubscribe = () => {};

function collectTaskSessionCandidates(task: Snapshot | null | undefined): string[] {
  if (!task) return [];
  const out: string[] = [];
  const push = (id: string | null | undefined) => {
    const trimmed = typeof id === "string" ? id.trim() : "";
    if (trimmed && !out.includes(trimmed)) out.push(trimmed);
  };
  push(task.mainSessionId);
  push(task.plannerSessionId);
  for (const agent of task.activeAgents ?? []) push(agent.sessionId);
  for (const intent of task.intents ?? []) push(intent.workerSessionId);
  return out;
}

function walkRootAncestor(
  byId: Record<string, HostSessionSummary>,
  startId: string,
): string {
  const seen = new Set<string>();
  let current = byId[startId];
  if (!current) return startId;
  let lastSubagent: HostSessionSummary | undefined;
  while (current?.origin === "subagent" && current.parentId && !seen.has(current.id)) {
    seen.add(current.id);
    lastSubagent = current;
    current = byId[current.parentId];
  }
  if (!lastSubagent) return current?.id ?? startId;
  return byId[lastSubagent.parentId!]?.id ?? lastSubagent.parentId ?? startId;
}

function resolveTaskRootSession(
  candidates: readonly string[],
  sessionList: HostSessionListState,
  hasLiveList: boolean,
): { rootId: string | null; knownInHost: boolean } {
  if (candidates.length === 0) return { rootId: null, knownInHost: false };
  if (!hasLiveList) return { rootId: candidates[0]!, knownInHost: true };

  const byId = sessionList.byId ?? {};
  const projections = sessionList.projectionsBySession ?? {};

  for (const id of candidates) {
    if (byId[id]) {
      return { rootId: walkRootAncestor(byId, id), knownInHost: true };
    }
  }
  for (const id of candidates) {
    for (const [parentId, snap] of Object.entries(projections)) {
      const entries = snap?.values?.subagentCatalog;
      if (Array.isArray(entries) && entries.some((entry) => entry?.id === id)) {
        return { rootId: walkRootAncestor(byId, parentId), knownInHost: true };
      }
    }
  }
  return { rootId: candidates[0]!, knownInHost: false };
}

function shortSessionId(id: string): string {
  return id.length > 24 ? `${id.slice(0, 12)}…${id.slice(-6)}` : id;
}

export function HostAgentSessions({
  service,
  hostProps,
  active,
  task,
  taskLoading = false,
}: {
  service: SidebarService;
  hostProps: HostTabProps;
  active: boolean;
  task?: Snapshot | null;
  taskLoading?: boolean;
}) {
  const subscribeTab = useCallback(
    (listener: () => void) => service.subscribe?.(listener) ?? noopUnsubscribe,
    [service],
  );
  const readTab = useCallback(() => service.getTab?.("subagent"), [service]);
  const descriptor = useSyncExternalStore(subscribeTab, readTab, readTab);

  const clientCtx = (hostProps.ctx as HostClientContext | undefined) ?? undefined;
  const sessions = (() => {
    if (!clientCtx) return undefined;
    if (typeof clientCtx.get === "function") {
      const resolved = clientCtx.get("sessions") as HostSessionsFace | undefined;
      if (resolved !== undefined) return resolved;
      if (!Object.prototype.hasOwnProperty.call(clientCtx, "sessions")) {
        return undefined;
      }
    }
    try {
      return clientCtx.sessions;
    } catch {
      return undefined;
    }
  })();
  const hasLiveSessionList = Boolean(
    sessions?.list &&
      typeof sessions.list.subscribe === "function" &&
      typeof sessions.list.getSnapshot === "function",
  );
  const subscribeSessions = useCallback(
    (listener: () => void) =>
      hasLiveSessionList ? sessions!.list!.subscribe(listener) : noopUnsubscribe,
    [hasLiveSessionList, sessions],
  );
  const readSessions = useCallback(
    () => (hasLiveSessionList ? sessions!.list!.getSnapshot() : EMPTY_SESSION_LIST),
    [hasLiveSessionList, sessions],
  );
  const sessionList = useSyncExternalStore(
    subscribeSessions,
    readSessions,
    readSessions,
  );

  const candidates = useMemo(() => collectTaskSessionCandidates(task), [task]);
  const { rootId: resolvedRootId, knownInHost } = useMemo(
    () => resolveTaskRootSession(candidates, sessionList, hasLiveSessionList),
    [candidates, sessionList, hasLiveSessionList],
  );

  // If a selected task's session IDs are not in the client's cached list yet,
  // trigger one list refresh so recently created or cold sessions can surface.
  const [listRefreshedTask, setListRefreshedTask] = useState<string | null>(null);
  const refreshingTaskRef = useRef<string | null>(null);
  useEffect(() => {
    if (!active || !task || candidates.length === 0 || knownInHost || !hasLiveSessionList) {
      return;
    }
    if (refreshingTaskRef.current === task.taskId || listRefreshedTask === task.taskId) {
      return;
    }
    if (typeof sessions?.refresh !== "function") {
      setListRefreshedTask(task.taskId);
      return;
    }
    refreshingTaskRef.current = task.taskId;
    let cancelled = false;
    void Promise.resolve(sessions.refresh())
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setListRefreshedTask(task.taskId);
      });
    return () => {
      cancelled = true;
    };
  }, [active, task, candidates.length, knownInHost, hasLiveSessionList, sessions, listRefreshedTask]);

  // Cold historical sessions on disk do not receive live control baselines
  // until `refreshProjections(sessionId)` is requested. Hydrate the task root
  // and any parent branches whose `subagentCatalog` projection is not loaded yet.
  const requestedProjections = useRef(new Set<string>());
  useEffect(() => {
    requestedProjections.current.clear();
  }, [resolvedRootId, task?.taskId]);

  useEffect(() => {
    if (!active || !resolvedRootId || (hasLiveSessionList && !knownInHost)) return;
    const refreshFn = sessions?.refreshProjections ?? sessions?.refreshSubagents;
    if (typeof refreshFn !== "function") return;

    const projections = sessionList.projectionsBySession ?? {};
    const byId = sessionList.byId ?? {};
    const toRefresh = new Set<string>();

    const maybeQueue = (id: string, forceFullBaseline = false) => {
      if (!id || requestedProjections.current.has(id)) return;
      if (byId[id]?.formatStatus === "migration-required") return;
      const snap = projections[id];
      if (
        snap?.state === "ready" ||
        snap?.state === "loading" ||
        snap?.state === "migration-required" ||
        snap?.state === "error"
      ) {
        return;
      }
      // If a cached summary row already carries subagentCatalog (e.g. an empty
      // leaf worker), skip unnecessary RPCs unless full baseline was requested.
      if (!forceFullBaseline && Array.isArray(snap?.values?.subagentCatalog)) {
        return;
      }
      toRefresh.add(id);
    };

    maybeQueue(resolvedRootId, true);
    if (task?.plannerSessionId) maybeQueue(task.plannerSessionId, true);

    const queue = [resolvedRootId];
    const visited = new Set<string>();
    while (queue.length > 0) {
      const parentId = queue.shift()!;
      if (visited.has(parentId)) continue;
      visited.add(parentId);
      maybeQueue(parentId);
      const entries = projections[parentId]?.values?.subagentCatalog;
      if (Array.isArray(entries)) {
        for (const entry of entries) {
          if (!entry?.id || entry.mode === "external") continue;
          if (!visited.has(entry.id)) queue.push(entry.id);
        }
      }
    }

    for (const id of toRefresh) {
      requestedProjections.current.add(id);
      void Promise.resolve(refreshFn.call(sessions, id)).catch(() => {});
    }
  }, [active, resolvedRootId, knownInHost, hasLiveSessionList, sessions, sessionList, task?.plannerSessionId]);

  const effectiveSessionId = task
    ? resolvedRootId
    : task === null
      ? (hostProps.scope?.sessionId ?? null)
      : (hostProps.scope?.sessionId ?? null);

  const rootSummary = effectiveSessionId
    ? sessionList.byId?.[effectiveSessionId]
    : undefined;

  const effectiveScope = useMemo(() => {
    if (!effectiveSessionId) return undefined;
    const taskCwd = typeof task?.taskDir === "string" && task.taskDir ? task.taskDir : undefined;
    return {
      ...hostProps.scope,
      sessionId: effectiveSessionId,
      cwd: rootSummary?.cwd ?? taskCwd ?? hostProps.scope?.cwd,
    };
  }, [effectiveSessionId, hostProps.scope, rootSummary?.cwd, task?.taskDir]);

  const workspace = useMemo(
    () => (clientCtx?.get?.("uiWorkspace") as HostWorkspaceFace | undefined) ?? undefined,
    [clientCtx],
  );
  const canJumpMainConversation = Boolean(
    effectiveSessionId &&
      (typeof workspace?.openSession === "function" ||
        typeof sessions?.open === "function"),
  );
  const openMainConversation = useCallback(() => {
    if (!effectiveSessionId) return;
    try {
      if (typeof workspace?.openSession === "function") {
        workspace.openSession(effectiveSessionId);
        return;
      }
      sessions?.open?.(effectiveSessionId);
    } catch {
      // Host navigation failure is non-fatal.
    }
  }, [effectiveSessionId, workspace, sessions]);

  if (!descriptor?.component) {
    return (
      <div className="vf-empty">
        <strong>任务管理组件尚未就绪</strong>
        <p>请确认 Harness 的 Better Sidebar 已加载“任务管理”功能。</p>
      </div>
    );
  }
  if (!hostProps.ctx || !hostProps.store) {
    return (
      <div className="vf-empty">
        <strong>当前会话上下文尚未就绪</strong>
        <p>Agent会话需要宿主的会话存储上下文。</p>
      </div>
    );
  }
  if (taskLoading && !task) {
    return (
      <div className="vf-empty" role="status">
        <strong>正在加载所选任务的会话信息…</strong>
        <p>同步任务详情后将自动切换到对应的 Agent 会话树。</p>
      </div>
    );
  }
  if (task && candidates.length === 0) {
    return (
      <div className="vf-empty">
        <strong>该任务未关联 Harness Agent 会话</strong>
        <p>此任务未记录宿主会话 ID（可能由独立 CLI 模式运行，或在创建子代理前已结束）。</p>
      </div>
    );
  }
  if (
    task &&
    hasLiveSessionList &&
    !knownInHost &&
    sessionList.phase === "ready" &&
    listRefreshedTask === task.taskId &&
    task.status !== "running"
  ) {
    return (
      <div className="vf-empty">
        <strong>未在当前 Harness 中找到该任务的会话记录</strong>
        <p>
          关联会话（{shortSessionId(candidates[0]!)}）可能已被清理，或保存在其他 DSH 会话目录中。
        </p>
      </div>
    );
  }
  if (!effectiveScope?.sessionId) {
    return (
      <div className="vf-empty">
        <strong>当前会话上下文尚未就绪</strong>
        <p>请在上方选择任务，或在 Harness 对话窗口中打开漏洞控制台。</p>
      </div>
    );
  }

  const isOtherConversation = Boolean(
    hostProps.scope?.sessionId && effectiveScope.sessionId !== hostProps.scope.sessionId,
  );

  return (
    <>
      <div className="vf-context-note vf-session-context-bar">
        <span>
          {task
            ? isOtherConversation
              ? `当前展示所选任务关联的历史会话${rootSummary?.displayTitle ? `「${rootSummary.displayTitle}」` : ""} · 点击节点可在右侧查看子代理对话`
              : "当前展示所选任务关联的 Agent 会话树 · 切换上方任务会自动切换此处会话"
            : "当前尚未选择任务，正在显示当前 Harness 对话的 Agent 会话树。"}
        </span>
        {isOtherConversation && canJumpMainConversation && (
          <button
            type="button"
            className="vf-context-action"
            onClick={openMainConversation}
            title="在左侧主窗口中打开该任务对应的原始主对话"
          >
            打开对应主对话
          </button>
        )}
      </div>
      <div className="vf-native-surface">
        {React.createElement(descriptor.component, {
          key: effectiveScope.sessionId,
          ...hostProps,
          scope: effectiveScope,
          visible: active,
          ...(isOtherConversation ? { onSubagentJump: undefined } : {}),
        })}
      </div>
    </>
  );
}
