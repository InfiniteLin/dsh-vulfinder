import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { DeleteTaskDialog } from "./DeleteTaskDialog";
import { WhaleIcon } from "./WhaleIcon";
import {
  Archive,
  ArrowUpDown,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Coins,
  Compass,
  Crosshair,
  FileCheck2,
  FlaskConical,
  Layers3,
  List,
  LoaderCircle,
  Lock,
  Maximize2,
  MessageSquareText,
  Minus,
  Moon,
  Pause,
  Play,
  Sun,
  Square,
  Network,
  Plus,
  RefreshCw,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Target,
  Unplug,
  X,
} from "lucide-react";
import type {
  DataSource,
  Fact,
  GraphNode,
  Finding,
  HumanReviewStatus,
  Intent,
  ReportKind,
  Snapshot,
  TaskCostReport,
  TaskSummary,
  TaskTimelineReport,
} from "./types";
import { CostView, formatMoney } from "./CostView";
import { TimelineView } from "./TimelineView";
import {
  getHumanReview,
  HUMAN_REVIEW_OPTIONS,
  HUMAN_REVIEW_RANK,
  HumanReviewBadge,
  HumanReviewEditor,
  HumanReviewSummaryBar,
} from "./HumanReviewPanel";
import { buildGraph, traceNodes, NODE_WIDTH, NODE_HEIGHT } from "./graph";
import { ConsoleSettings, type SettingsTabKey } from "./ConsoleSettings";
import { TaskSwitcher } from "./TaskSwitcher";
import { TaskOverview } from "./TaskOverview";
import { FindingReportPanel, hasSettledVerification } from "./FindingReportPanel";
import { FindingRating } from "./FindingRating";

export const statusLabels: Record<string, string> = {
  pending: "待执行",
  running: "进行中",
  done: "已完成",
  failed: "失败",
  cancelled: "已终止",
  paused: "已暂停",
  paused_model: "模型暂停",
  paused_budget: "预算暂停",
  paused_error: "异常暂停",
  paused_env: "环境阻塞",
  building: "构建中",
  ready: "环境就绪",
  blocked: "网络/环境阻塞",
  needs_input: "等待输入",
  suspected: "待复核",
  confirmed: "系统标记通过",
  rejected: "自动复核未通过",
  skipped: "未自动复核",
  verified: "自动复核通过",
  verifying: "自动复核中",
  unverified: "未自动复核",
  inconclusive: "结论不确定",
  observed: "已观测",
  inferred: "推断",
  active: "可用",
};
const kinds = {
  goal: { text: "任务目标", icon: Target },
  intent: { text: "探索意图", icon: Compass },
  fact: { text: "事实", icon: FlaskConical },
  finding: { text: "漏洞发现", icon: Shield },
};

type FindingSortKey =
  | "cvss-desc"
  | "cvss-asc"
  | "human-first"
  | "verified-first"
  | "newest"
  | "default";

type FindingHumanFilter = "all" | HumanReviewStatus;

const FINDINGS_SORT_STORAGE_KEY = "vulfinder:findingsSort";
const VALID_FINDING_SORTS = new Set<FindingSortKey>([
  "cvss-desc",
  "cvss-asc",
  "human-first",
  "verified-first",
  "newest",
  "default",
]);
const LEGACY_SEVERITY_SCORE: Record<string, number> = {
  critical: 9.5,
  high: 7.5,
  medium: 5.0,
  low: 2.5,
  info: 0.1,
};
const AUTO_VERIFY_RANK: Record<string, number> = {
  verified: 0,
  verifying: 1,
  unverified: 2,
  inconclusive: 3,
  rejected: 4,
  skipped: 5,
};

function readSavedFindingSort(): FindingSortKey {
  try {
    const raw = window.localStorage?.getItem(FINDINGS_SORT_STORAGE_KEY);
    if (raw && VALID_FINDING_SORTS.has(raw as FindingSortKey)) {
      return raw as FindingSortKey;
    }
  } catch {
    // Ignore storage read errors in restricted contexts.
  }
  return "cvss-desc";
}

function findingCvssScore(f: Finding): number | null {
  if (f.rating && "score" in f.rating && typeof f.rating.score === "number") {
    return f.rating.score;
  }
  if (f.rating && "exclusion" in f.rating) return null;
  if (f.estimate && typeof f.estimate.score === "number") {
    return f.estimate.score;
  }
  if (f.severity && Object.hasOwn(LEGACY_SEVERITY_SCORE, f.severity)) {
    return LEGACY_SEVERITY_SCORE[f.severity]!;
  }
  return null;
}

function findingTimestamp(f: Finding): number {
  const raw = f.createdAt ?? f.updatedAt ?? f.verification?.verifiedAt ?? "";
  const ms = raw ? Date.parse(raw) : NaN;
  return Number.isNaN(ms) ? 0 : ms;
}

function sortFindingsList(
  list: readonly Finding[],
  sortKey: FindingSortKey,
): Finding[] {
  if (sortKey === "default") return [...list];
  const indexMap = new Map(list.map((item, idx) => [item.id, idx]));
  const cmpCvssDesc = (a: Finding, b: Finding) => {
    const sa = findingCvssScore(a);
    const sb = findingCvssScore(b);
    if (sa !== null && sb !== null && sa !== sb) return sb - sa;
    if (sa !== null && sb === null) return -1;
    if (sa === null && sb !== null) return 1;
    // Prefer confirmed CVSS rating over estimate on equal score
    const ra = a.rating && "score" in a.rating ? 1 : 0;
    const rb = b.rating && "score" in b.rating ? 1 : 0;
    if (ra !== rb) return rb - ra;
    return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
  };
  return [...list].sort((a, b) => {
    if (sortKey === "cvss-desc") return cmpCvssDesc(a, b);
    if (sortKey === "cvss-asc") {
      const sa = findingCvssScore(a);
      const sb = findingCvssScore(b);
      if (sa !== null && sb !== null && sa !== sb) return sa - sb;
      if (sa !== null && sb === null) return -1;
      if (sa === null && sb !== null) return 1;
      return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
    }
    if (sortKey === "human-first") {
      const ha = HUMAN_REVIEW_RANK[getHumanReview(a).status] ?? 9;
      const hb = HUMAN_REVIEW_RANK[getHumanReview(b).status] ?? 9;
      if (ha !== hb) return ha - hb;
      return cmpCvssDesc(a, b);
    }
    if (sortKey === "verified-first") {
      const va = AUTO_VERIFY_RANK[a.verification?.status ?? "unverified"] ?? 9;
      const vb = AUTO_VERIFY_RANK[b.verification?.status ?? "unverified"] ?? 9;
      if (va !== vb) return va - vb;
      return cmpCvssDesc(a, b);
    }
    if (sortKey === "newest") {
      const ta = findingTimestamp(a);
      const tb = findingTimestamp(b);
      if (ta !== tb) return tb - ta;
      return (indexMap.get(b.id) ?? 0) - (indexMap.get(a.id) ?? 0);
    }
    return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
  });
}
const textOf = (v: unknown) =>
  typeof v === "string" ? v : v == null ? "" : JSON.stringify(v, null, 2);
const short = (id: string) =>
  id.length > 26 ? `${id.slice(0, 12)}…${id.slice(-6)}` : id;
const time = (stamp?: string) =>
  stamp && !Number.isNaN(Date.parse(stamp))
    ? new Date(stamp).toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—";
function Badge({ status }: { status: string }) {
  return (
    <span className={`vf-badge s-${status}`}>
      <i />
      {statusLabels[status] ?? status}
    </span>
  );
}
function Empty({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="vf-empty">
      <Network size={28} />
      <strong>{title}</strong>
      <p>{detail}</p>
    </div>
  );
}

function useData(
  source: DataSource,
  visible: boolean,
  preferredSessionId?: string,
) {
  const initialUrlTask = useMemo(
    () => new URLSearchParams(window.location.search).get("taskId") ?? "",
    [],
  );
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [taskId, setTaskIdState] = useState(initialUrlTask);
  const manualPick = useRef(Boolean(initialUrlTask));
  const lastAutoSession = useRef<string | undefined>(undefined);
  const setTaskId = useCallback((nextId: string) => {
    manualPick.current = true;
    setTaskIdState(nextId);
  }, []);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [taskError, setTaskError] = useState("");
  const [stateError, setStateError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const [synced, setSynced] = useState<string>();
  const [listSynced, setListSynced] = useState<string>();
  const removed = useRef(new Set<string>());
  const refresh = useCallback(() => setReload((n) => n + 1), []);
  const forgetTask = (id: string) => {
    removed.current.add(id);
    setTasks(current => current.filter(task => task.taskId !== id));
    setTaskIdState(current => current === id ? tasks.find(task => task.taskId !== id)?.taskId ?? "" : current);
    setSnapshot(current => current?.taskId === id ? null : current);
    refresh();
  };
  useEffect(() => {
    if (!preferredSessionId || manualPick.current || !tasks.length) return;
    if (lastAutoSession.current === preferredSessionId) return;
    const matched = tasks.find((t) => t.mainSessionId === preferredSessionId);
    if (matched) {
      lastAutoSession.current = preferredSessionId;
      setTaskIdState(matched.taskId);
    }
  }, [preferredSessionId, tasks]);
  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      try {
        const next = (await source.tasks(controller.signal)).filter(task => !removed.current.has(task.taskId));
        if (cancelled) return;
        setTasks(next);
        setListSynced(new Date().toISOString());
        setTaskIdState((current) => {
          const matchedSessionTask = preferredSessionId
            ? next.find((t) => t.mainSessionId === preferredSessionId)
            : undefined;
          if (
            !manualPick.current &&
            matchedSessionTask &&
            lastAutoSession.current !== preferredSessionId
          ) {
            lastAutoSession.current = preferredSessionId;
            return matchedSessionTask.taskId;
          }
          if (next.some((t) => t.taskId === current)) return current;
          return matchedSessionTask?.taskId ?? next[0]?.taskId ?? "";
        });
        setTaskError("");
        if (!next.length) {
          setSnapshot(null);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setTaskError((e as Error).message);
          setLoading(false);
        }
      } finally {
        if (!cancelled && source.kind === "live") timer = setTimeout(run, 5000);
      }
    };
    void run();
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [source, visible, reload, preferredSessionId]);
  useEffect(() => {
    setSnapshot(current => current?.taskId === taskId ? current : null);
    setLoading(Boolean(taskId));
    setSynced(undefined);
    setStateError("");
    if (!visible || !taskId) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      let delay = 2000;
      try {
        const next = await source.state(taskId, controller.signal);
        if (cancelled || removed.current.has(taskId)) return;
        if (next.status === "done" || next.status === "cancelled") delay = 15000;
        setSnapshot(next);
        setSynced(new Date().toISOString());
        setStateError("");
      } catch (e) {
        if (!cancelled) setStateError((e as Error).message);
      } finally {
        if (!cancelled) {
          setLoading(false);
          if (source.kind === "live") timer = setTimeout(run, delay);
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [taskId, source, visible, reload]);
  return {
    tasks,
    taskId,
    setTaskId,
    snapshot: snapshot?.taskId === taskId ? snapshot : null,
    listSynced,
    listError: taskError,
    detailError: stateError,
    error: taskError || stateError,
    loading,
    refresh,
    synced,
    setSnapshot,
    forgetTask,
  };
}

function Graph({
  snapshot,
  selected,
  onSelect,
  query,
  filter,
}: {
  snapshot: Snapshot;
  selected: string | null;
  onSelect: (id: string) => void;
  query: string;
  filter: string;
}) {
  const graph = useMemo(() => buildGraph(snapshot), [snapshot]);
  const related = useMemo(
    () => traceNodes(selected, graph.edges),
    [selected, graph.edges],
  );
  const container = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    x: number;
    y: number;
    ox: number;
    oy: number;
    pointerId: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  const [view, setView] = useState({ x: 0, y: 20, scale: 1 });
  const marker = useId().replace(/:/g, "");
  const fit = useCallback(() => {
    const width = container.current?.clientWidth ?? 420;
    const height = container.current?.clientHeight ?? 440;
    // Keep the first two columns readable instead of shrinking a long chain
    // into the sidebar width. The full-graph button remains available.
    const scale = Math.max(
      0.65,
      Math.min(
        1,
        (width - 48) / (NODE_WIDTH * 2 + 64),
        (height - 64) / graph.height,
      ),
    );
    setView({
      x: 8,
      y: Math.max(16, (height - graph.height * scale) / 2),
      scale,
    });
  }, [graph.height]);
  const centerSelection = () => {
    const node = graph.nodes.find((n) => n.id === selected);
    if (!node || !container.current) return;
    const { clientWidth: width, clientHeight: height } = container.current;
    setView((v) => ({
      ...v,
      x: width / 2 - (node.x + NODE_WIDTH / 2) * v.scale,
      y: height / 2 - (node.y + NODE_HEIGHT / 2) * v.scale,
    }));
  };
  const fitRef = useRef(fit);
  fitRef.current = () => {
    fit();
    centerSelection();
  };
  useEffect(() => {
    const observer = new ResizeObserver(() => fitRef.current());
    if (container.current) observer.observe(container.current);
    fitRef.current();
    return () => observer.disconnect();
  }, [snapshot.taskId]);
  useEffect(() => {
    centerSelection();
  }, [selected]);
  const fitAll = () => {
    const width = container.current?.clientWidth ?? 420;
    const height = container.current?.clientHeight ?? 440;
    const scale = Math.min(
      1,
      (width - 32) / graph.width,
      (height - 64) / graph.height,
    );
    setView({
      x: (width - graph.width * scale) / 2,
      y: (height - graph.height * scale) / 2,
      scale,
    });
  };
  const zoomAt = useCallback(
    (factor: number, cx: number, cy: number) =>
      setView((v) => {
        const scale = Math.max(0.05, Math.min(1.6, v.scale * factor));
        return {
          scale,
          x: cx - ((cx - v.x) * scale) / v.scale,
          y: cy - ((cy - v.y) * scale) / v.scale,
        };
      }),
    [],
  );
  const zoom = (factor: number) =>
    zoomAt(
      factor,
      (container.current?.clientWidth ?? 420) / 2,
      (container.current?.clientHeight ?? 420) / 2,
    );
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      // React's wheel listener can be passive. This native listener must be
      // non-passive so Ctrl+wheel zooms the canvas, not the host web page.
      event.preventDefault();
      const {
        deltaX,
        deltaY,
        deltaMode,
        shiftKey,
        ctrlKey,
        metaKey,
        clientX,
        clientY,
      } = event;
      const bounds = element.getBoundingClientRect();
      const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? bounds.height : 1;
      if (ctrlKey || metaKey) {
        const delta = Math.max(-400, Math.min(400, (deltaY || deltaX) * unit));
        zoomAt(
          Math.exp(-delta * 0.002),
          clientX - bounds.left,
          clientY - bounds.top,
        );
        return;
      }
      const dx = (deltaX || (shiftKey ? 0 : deltaY)) * unit;
      const dy = (shiftKey ? deltaY : 0) * unit;
      setView((v) => ({ ...v, x: v.x - dx, y: v.y - dy }));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [zoomAt]);
  const positions = new Map(graph.nodes.map((n) => [n.id, n]));
  const match = (node: GraphNode) =>
    (!query ||
      `${node.title} ${node.id}`.toLowerCase().includes(query.toLowerCase())) &&
    (filter === "all" ||
      node.status === filter ||
      (filter === "running" && node.kind === "goal"));
  return (
    <div className="vf-graph-wrap">
      <div
        className="vf-graph"
        ref={container}
        aria-label="从左向右展开的意图链，拖动平移，Ctrl 加滚轮缩放，Shift 加滚轮纵向浏览"
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (suppressClick.current && e.detail !== 0) {
            e.preventDefault();
            e.stopPropagation();
          }
          suppressClick.current = false;
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          const button = (e.target as Element).closest("button");
          button?.focus({ preventScroll: true });
          const selection = window.getSelection();
          if (
            selection?.anchorNode &&
            e.currentTarget.contains(selection.anchorNode)
          )
            selection.removeAllRanges();
          suppressClick.current = false;
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            ox: view.x,
            oy: view.y,
            pointerId: e.pointerId,
            moved: false,
          };
          // Let a simple node click reach the node; capture it only once a
          // real drag starts. Blank-canvas drags can capture immediately.
          if (!button) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const origin = drag.current;
          if (!origin || origin.pointerId !== e.pointerId) return;
          if (
            !origin.moved &&
            Math.hypot(e.clientX - origin.x, e.clientY - origin.y) < 4
          )
            return;
          origin.moved = true;
          suppressClick.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          // React may run this updater after pointerup/cancel clears the ref.
          // Capture coordinates now; queued updates must not reread drag.current.
          const x = origin.ox + e.clientX - origin.x;
          const y = origin.oy + e.clientY - origin.y;
          setView((v) => ({ ...v, x, y }));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div
          className="vf-stage"
          style={{
            width: graph.width,
            height: graph.height,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
        >
          <svg
            className="vf-edges"
            width={graph.width}
            height={graph.height}
            aria-hidden="true"
          >
            <defs>
              <marker
                id={marker}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
              </marker>
            </defs>
            {graph.edges.map((e) => {
              const a = positions.get(e.source)!;
              const b = positions.get(e.target)!;
              const x1 = a.x + NODE_WIDTH;
              const x2 = b.x;
              const y1 = a.y + NODE_HEIGHT / 2;
              const y2 = b.y + NODE_HEIGHT / 2;
              const active =
                selected && related.has(e.source) && related.has(e.target);
              const origin = b.kind === "finding" && a.kind === "intent";
              const support = b.kind === "finding" && a.kind === "fact";
              // A direct origin edge can skip the supporting-fact column.
              // Route it above the nodes so it does not cut through their cards.
              const detour = origin && x2 - x1 > 100;
              const path = detour
                ? `M${x1},${y1} C${x1 + 24},${y1} ${x1 + 24},14 ${x1 + 48},14 L${x2 - 48},14 C${x2 - 24},14 ${x2 - 24},${y2} ${x2 - 3},${y2}`
                : `M${x1},${y1} C${x1 + 32},${y1} ${x2 - 32},${y2} ${x2 - 3},${y2}`;
              return (
                <g
                  key={`${e.source}-${e.target}`}
                  data-source={e.source}
                  data-target={e.target}
                  className={`${b.kind === "finding" ? "vf-finding-edge" : ""} ${origin ? "vf-origin-edge" : ""} ${support ? "vf-support-edge" : ""} ${selected && !active ? "dim" : ""}`}
                >
                  <path
                    className={active ? "traced" : ""}
                    d={path}
                    markerEnd={`url(#${marker})`}
                  />
                  <text
                    x={(x1 + x2) / 2}
                    y={detour ? 10 : (y1 + y2) / 2 - 7}
                    textAnchor="middle"
                  >
                    {e.label}
                  </text>
                </g>
              );
            })}
          </svg>
          {graph.nodes.map((node) => {
            const Icon = kinds[node.kind].icon;
            const dim = !match(node) || (selected && !related.has(node.id));
            return (
              <button
                type="button"
                key={node.id}
                className={`vf-node k-${node.kind} ${node.status === "running" ? "is-running" : ""} ${selected === node.id ? "is-selected" : ""} ${dim ? "is-dim" : ""}`}
                style={{ left: node.x, top: node.y }}
                onClick={() => onSelect(node.id)}
                aria-pressed={selected === node.id}
                title={node.title}
              >
                <span className="vf-node-top">
                  <span>
                    <Icon size={12} />
                    {kinds[node.kind].text}
                  </span>
                  <span className={`vf-node-status s-${node.status}`}>
                    {statusLabels[node.status] ?? node.status}
                  </span>
                </span>
                <strong>{node.title}</strong>
                <span className="vf-node-bottom">
                  {node.kind === "intent"
                    ? `P${(node.raw as Intent).priority ?? 5} · ${(node.raw as Intent).attempts ?? 0} 次尝试`
                    : node.kind === "finding" &&
                        !graph.edges.some((e) => e.target === node.id)
                      ? "来源关系未提供"
                      : node.kind === "finding"
                        ? "关联来源意图"
                        : node.kind === "goal"
                          ? "Planner 规划起点"
                          : short(node.id)}
                  <ArrowUpRight size={11} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div
        className="vf-map-hint"
        title="滚轮横向浏览，Shift+滚轮纵向浏览，Ctrl+滚轮缩放"
      >
        <span className="vf-live-dot" /> 拖动平移 · Ctrl+滚轮缩放
      </div>
      <div className="vf-zoom">
        <button aria-label="缩小画布" onClick={() => zoom(1 / 1.2)}>
          <Minus size={14} />
        </button>
        <span>{Math.round(view.scale * 100)}%</span>
        <button aria-label="放大画布" onClick={() => zoom(1.2)}>
          <Plus size={14} />
        </button>
        <button aria-label="重置阅读视图" onClick={fit}>
          <Maximize2 size={13} />
        </button>
        <button aria-label="显示完整图谱" onClick={fitAll}>
          <Crosshair size={13} />
        </button>
      </div>
      {!graph.nodes.some(match) && (
        <div className="vf-graph-no-match">没有匹配的节点</div>
      )}
    </div>
  );
}

function Detail({
  snapshot,
  nodeId,
  onClose,
  onSelect,
  onReport,
  onVerify,
  verifyingId,
  onSaveHumanReview,
  humanReviewSavingId,
}: {
  snapshot: Snapshot;
  nodeId: string;
  onClose: () => void;
  onSelect: (id: string) => void;
  onReport: (id: string, kind?: ReportKind) => void;
  onVerify: (id: string) => void;
  verifyingId: string | null;
  onSaveHumanReview: (f: Finding, update: { status: HumanReviewStatus; note: string }) => Promise<void>;
  humanReviewSavingId: string | null;
}) {
  const { nodes, edges } = buildGraph(snapshot);
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return null;
  const intent = node.kind === "intent" ? (node.raw as Intent) : null;
  const finding = node.kind === "finding" ? (node.raw as Finding) : null;
  const fact = node.kind === "fact" ? (node.raw as Fact) : null;
  const relations = edges.filter(
    (e) =>
      (e.target === nodeId || e.source === nodeId) &&
      !(
        finding &&
        e.target === nodeId &&
        nodes.find((n) => n.id === e.source)?.kind === "fact"
      ),
  );
  return (
    <section className="vf-detail" aria-label="节点详情">
      <div className="vf-section-heading">
        <span>{kinds[node.kind].text}详情</span>
        <button
          className="vf-icon-button"
          aria-label="关闭节点详情"
          onClick={onClose}
        >
          <X size={14} />
        </button>
      </div>
      <h3>{node.title}</h3>
      <div className="vf-detail-meta">
        <Badge status={node.status} />
        {finding && <FindingRating finding={finding} />}
        {finding && <HumanReviewBadge review={getHumanReview(finding)} />}
        {finding?.report?.impactCategory && (
          <span className="vf-impact-category">{finding.report.impactCategory}</span>
        )}
        <code>{short(node.id)}</code>
      </div>
      {intent && (
        <div className="vf-detail-grid">
          <span>
            优先级 <b>P{intent.priority ?? 5}</b>
          </span>
          <span>
            执行尝试 <b>{intent.attempts ?? 0} 次</b>
          </span>
          <span>
            来源 <b>{intent.origin ?? "未提供"}</b>
          </span>
          <span>
            更新时间 <b>{time(intent.updatedAt)}</b>
          </span>
        </div>
      )}
      {intent?.checkpoint ? (
        <div className="vf-detail-text">
          <span>执行检查点</span>
          <pre>{textOf(intent.checkpoint)}</pre>
        </div>
      ) : null}
      {intent?.result ? (
        <div className="vf-detail-text">
          <span>执行结果</span>
          <pre>{textOf(intent.result)}</pre>
        </div>
      ) : null}
      {node.kind === "goal" && (
        <div className="vf-detail-text">
          <span>授权范围</span>
          <pre>{textOf(snapshot.scope)}</pre>
          {snapshot.constraints?.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      )}
      {node.kind === "finding" && (
        <p className="vf-muted">
          证据 ID：
          {snapshot.findings
            .find((f) => f.id === node.id)
            ?.evidenceIds?.join("、") || "未提供"}
          。复现步骤及完整索引请查看漏洞报告。
        </p>
      )}
      {fact && (
        <p className="vf-muted">
          关联证据：{fact.evidenceIds?.join("、") || "未提供"}
        </p>
      )}
      {finding && (
        <div className="vf-support-facts">
          {finding.verification?.status === "rejected" && finding.verification.notes && (
            <p className="vf-verification-summary is-rejected">
              <b>未通过理由：</b>{finding.verification.notes}
            </p>
          )}
          {finding.verification?.status === "skipped" && finding.verification.notes && (
            <p className="vf-verification-summary">
              <b>已跳过复核：</b>{finding.verification.notes}
            </p>
          )}
          <div className="vf-finding-actions">
            <button className="vf-text-button vf-report-entry" onClick={() => onReport(finding.id, "vulnerability")}>
              <FileCheck2 size={13} /> 查看漏洞报告
            </button>
            {hasSettledVerification(finding) && (
              <button className="vf-text-button vf-report-entry" onClick={() => onReport(finding.id, "verification")}>
                <Shield size={13} /> 查看验证报告
              </button>
            )}
            {finding.verification?.status === "skipped" && (
              <button
                className="vf-text-button vf-report-entry"
                disabled={Boolean(snapshot.archived) || snapshot.status !== "running" || verifyingId === finding.id}
                title={snapshot.archived ? "归档只读任务不可发起复核" : snapshot.status === "running" ? "忽略低价值阈值，立即派发 Verifier 复测" : "仅运行中的任务可发起复核"}
                onClick={() => onVerify(finding.id)}
              >
                {verifyingId === finding.id ? <LoaderCircle size={12} className="vf-spin" /> : <Shield size={13} />}
                {verifyingId === finding.id ? "派发中…" : "仍要复核"}
              </button>
            )}
            {finding.verification?.status === "verifying" && (
              <span className="vf-muted"><LoaderCircle size={11} className="vf-spin" /> Verifier 复测中…</span>
            )}
          </div>
          <HumanReviewEditor
            finding={finding}
            readOnly={Boolean(snapshot.archived)}
            saving={humanReviewSavingId === finding.id}
            onSave={(update) => onSaveHumanReview(finding, update)}
          />
          <div className="vf-section-heading">
            支撑事实 <span>{finding.factIds?.length ?? 0} 条</span>
          </div>
          {(finding.factIds ?? []).map((id) => {
            const support = snapshot.facts.find((f) => f.id === id);
            return support ? (
              <button
                className="vf-support-fact"
                key={id}
                onClick={() => onSelect(id)}
              >
                <FlaskConical size={12} />
                <span>{support.summary}</span>
                <ChevronRight size={12} />
              </button>
            ) : (
              <p className="vf-muted" key={id}>
                事实未包含在快照中：{short(id)}
              </p>
            );
          })}
          {!finding.factIds?.length && (
            <p className="vf-muted">
              尚未关联支撑事实。来源意图仅表示发现出处。
            </p>
          )}
        </div>
      )}
      <div className="vf-relations">
        {relations.map((e) => {
          const other = nodes.find(
            (n) => n.id === (e.source === nodeId ? e.target : e.source),
          );
          return (
            other && (
              <button
                key={`${e.source}-${e.target}`}
                onClick={() => onSelect(other.id)}
              >
                <span>
                  {e.source === nodeId ? e.label : `上游 · ${e.label}`}
                </span>
                <b>{other.title}</b>
                <ChevronRight size={13} />
              </button>
            )
          );
        })}
        {!relations.length && !finding?.factIds?.length && (
          <p className="vf-muted">快照中未提供该节点的关联关系。</p>
        )}
      </div>
    </section>
  );
}

export function Console({
  source,
  visible = true,
  preferredSessionId,
  renderAgentSessions,
}: {
  source: DataSource;
  visible?: boolean;
  preferredSessionId?: string;
  renderAgentSessions?: (
    active: boolean,
    task?: Snapshot | null,
    taskLoading?: boolean,
  ) => React.ReactNode;
}) {
  const {
    tasks,
    taskId,
    setTaskId,
    snapshot: s,
    error,
    loading,
    refresh,
    synced,
    setSnapshot,
    listSynced,
    listError,
    detailError,
    forgetTask,
  } = useData(source, visible, preferredSessionId);
  const [tab, setTab] = useState("chain");
  const [sessionsVisited, setSessionsVisited] = useState(false);
  const [costReport, setCostReport] = useState<TaskCostReport | null>(null);
  const [costLoading, setCostLoading] = useState(false);
  const [costError, setCostError] = useState("");
  const [costReload, setCostReload] = useState(0);
  const refreshCosts = useCallback(() => setCostReload((n) => n + 1), []);
  const [timelineReport, setTimelineReport] = useState<TaskTimelineReport | null>(null);
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [timelineError, setTimelineError] = useState("");
  const [timelineReload, setTimelineReload] = useState(0);
  const refreshTimeline = useCallback(() => setTimelineReload((n) => n + 1), []);
  useEffect(() => {
    setTimelineReport((cur) => (cur?.taskId === taskId ? cur : null));
    setTimelineError("");
    if (!visible || !taskId || tab !== "timeline" || typeof source.timeline !== "function") {
      setTimelineLoading(false);
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      setTimelineLoading(true);
      try {
        const next = await source.timeline!(taskId, controller.signal);
        if (cancelled) return;
        setTimelineReport(next);
        setTimelineError("");
      } catch (e) {
        if (!cancelled && !controller.signal.aborted) {
          setTimelineError((e as Error).message);
        }
      } finally {
        if (!cancelled) {
          setTimelineLoading(false);
          if (source.kind === "live" && tab === "timeline") {
            timer = setTimeout(run, s?.status === "running" ? 5000 : 15000);
          }
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [source, taskId, visible, tab, s?.status, timelineReload]);
  useEffect(() => {
    setCostReport((cur) => (cur?.taskId === taskId ? cur : null));
    setCostError("");
    if (!visible || !taskId || typeof source.costs !== "function") {
      setCostLoading(false);
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      setCostLoading(true);
      try {
        const next = await source.costs!(taskId, controller.signal);
        if (cancelled) return;
        setCostReport(next);
        setCostError("");
      } catch (e) {
        if (!cancelled && !controller.signal.aborted) {
          setCostError((e as Error).message);
        }
      } finally {
        if (!cancelled) {
          setCostLoading(false);
          if (source.kind === "live" && tab === "costs") {
            timer = setTimeout(run, s?.status === "running" ? 5000 : 15000);
          }
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [source, taskId, visible, tab, s?.status, costReload]);
  const [mode, setMode] = useState("graph");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [settings, setSettings] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTabKey>("display");
  const settingsId = useId();
  const settingsButton = useRef<HTMLButtonElement>(null);
  const openSettingsTab = (nextTab: SettingsTabKey) => {
    setSettingsTab(nextTab);
    setSettings(true);
  };
  const [reportView, setReportView] = useState<{ id: string; kind: ReportKind } | null>(null);
  const openReport = (id: string, kind: ReportKind = "vulnerability") => setReportView({ id, kind });
  const [theme, setTheme] = useState("light");
  const [terminating, setTerminating] = useState(false);
  const [lifecycleAction, setLifecycleAction] = useState<"pause" | "resume" | null>(null);
  const terminationBusy = useRef(false);
  const lifecycleBusy = useRef(false);
  const [terminationFeedback, setTerminationFeedback] = useState<{ taskId: string; error?: string; message?: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TaskSummary | null>(null);
  const [deleting, setDeleting] = useState(false);
  const deleteBusy = useRef(false);
  const [deleteError, setDeleteError] = useState("");
  const [retentionNotice, setRetentionNotice] = useState<{ path?: string } | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [verifyFeedback, setVerifyFeedback] = useState<{ taskId: string; error?: string } | null>(null);
  const [findingSort, setFindingSort] = useState<FindingSortKey>(() => readSavedFindingSort());
  const [findingHumanFilter, setFindingHumanFilter] = useState<FindingHumanFilter>("all");
  const [humanReviewSavingId, setHumanReviewSavingId] = useState<string | null>(null);
  const [openReviewId, setOpenReviewId] = useState<string | null>(null);
  const reviewChannel = useRef<BroadcastChannel | null>(null);
  useEffect(() => {
    if (source.kind !== "live" || !visible || !taskId) return;
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    try {
      const channel = new BroadcastChannel("dsh-vulfinder:human-review");
      reviewChannel.current = channel;
      channel.onmessage = ({ data }) => {
        if (data?.taskId === taskId) refresh();
      };
    } catch { /* Embedded browsers may only support polling. */ }
    return () => {
      window.removeEventListener("focus", onFocus);
      reviewChannel.current?.close();
      reviewChannel.current = null;
    };
  }, [source, visible, taskId, refresh]);
  const updateFindingSort = (next: FindingSortKey) => {
    setFindingSort(next);
    try {
      window.localStorage?.setItem(FINDINGS_SORT_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
  };
  const saveHumanReview = async (f: Finding, update: { status: HumanReviewStatus; note: string }) => {
    if (!taskId || humanReviewSavingId || s?.archived) return;
    const fn = source.setFindingHumanReview;
    if (typeof fn !== "function") return;
    setHumanReviewSavingId(f.id);
    setVerifyFeedback(null);
    try {
      const result = await fn(taskId, f.id, update);
      setSnapshot(current => current?.taskId === taskId ? {
        ...current,
        findings: current.findings.map(item => item.id === f.id
          ? {
              ...item,
              humanReview: result.humanReview,
              humanVerified: result.humanVerified,
              humanVerifiedAt: result.humanVerifiedAt,
            }
          : item),
      } : current);
      refresh();
      refreshTimeline();
      reviewChannel.current?.postMessage({ taskId });
    } catch (e) {
      setVerifyFeedback({ taskId, error: (e as Error).message });
    } finally {
      setHumanReviewSavingId(null);
    }
  };
  const requestVerify = async (findingId: string) => {
    if (!s || s.status !== "running" || verifyingId) return;
    setVerifyingId(findingId);
    setVerifyFeedback(null);
    try {
      await source.verifyFinding(taskId, findingId);
      refresh();
    } catch (e) {
      setVerifyFeedback({ taskId, error: (e as Error).message });
    } finally {
      setVerifyingId(null);
    }
  };
  const requestDelete = (task: TaskSummary) => { setDeleteError(""); setDeleteTarget(task); };
  const confirmDelete = async () => {
    if (!deleteTarget || deleteBusy.current || terminationBusy.current || lifecycleBusy.current) return;
    const id = deleteTarget.taskId;
    deleteBusy.current = true;
    setDeleting(true);
    setDeleteError("");
    try {
      const result = await source.deleteTask(id);
      if (result.taskId !== id || !result.deleted) throw new Error("未能确认任务已移入回收站，请重试。");
      setRetentionNotice({ path: result.trashDir });
      forgetTask(id);
      setDeleteTarget(null);
    } catch (error) { setDeleteError((error as Error).message); refresh(); }
    finally { deleteBusy.current = false; setDeleting(false); }
  };
  useEffect(() => {
    setSelected(null);
    setReportView(null);
    setOpenReviewId(null);
    setQuery("");
    setFilter("all");
    setTerminationFeedback(null);
    setVerifyFeedback(null);
  }, [taskId]);
  const select = (id: string) => {
    setSelected((current) => (current === id ? null : id));
  };
  const active = s?.intents.filter((i) => i.status === "running").length ?? 0;
  const isArchived = Boolean(s?.archived);
  const reportFinding = s?.findings.find(f => f.id === reportView?.id);
  const terminationError = terminationFeedback?.taskId === taskId ? terminationFeedback.error || s?.terminationError : s?.terminationError;
  const terminationComplete = s?.status === "done" || (s?.status === "cancelled" && s.terminationStatus === "complete" && !terminationError);
  const canPauseTask = Boolean(s && !isArchived && s.status === "running");
  const canResumeTask = Boolean(
    s && !isArchived && ["paused", "paused_model", "paused_error", "paused_budget", "paused_env", "cancelled", "done"].includes(s.status),
  );
  const pauseTask = async () => {
    if (!s || !canPauseTask || lifecycleBusy.current || terminationBusy.current || deleteBusy.current) return;
    lifecycleBusy.current = true;
    setLifecycleAction("pause");
    setTerminationFeedback(null);
    try {
      const result = await source.pause(taskId);
      setTerminationFeedback({
        taskId,
        message: result.status === "paused" ? "任务已暂停，恢复时将直接复用原 Planner 与未完成 Worker 会话。" : "任务状态已更新。",
      });
      refresh();
    } catch (e) {
      setTerminationFeedback({ taskId, error: (e as Error).message });
    } finally {
      lifecycleBusy.current = false;
      setLifecycleAction(null);
    }
  };
  const resumeTask = async () => {
    if (!s || !canResumeTask || lifecycleBusy.current || terminationBusy.current || deleteBusy.current) return;
    lifecycleBusy.current = true;
    setLifecycleAction("resume");
    setTerminationFeedback(null);
    try {
      const wasDone = s.status === "done";
      const result = await source.resume(taskId);
      setTerminationFeedback({
        taskId,
        message: result.status === "running"
          ? (wasDone ? "已重新开启任务并复用原 Planner 会话继续挖掘。" : "任务已恢复，正在复用原 Planner 与未完成 Worker 会话。")
          : "任务状态已更新。",
      });
      refresh();
    } catch (e) {
      setTerminationFeedback({ taskId, error: (e as Error).message });
    } finally {
      lifecycleBusy.current = false;
      setLifecycleAction(null);
    }
  };
  const terminate = async () => {
    if (!s || terminationBusy.current || lifecycleBusy.current || deleteBusy.current || terminationComplete) return;
    terminationBusy.current = true;
    setTerminating(true);
    setTerminationFeedback(null);
    try {
      const result = await source.cancel(taskId);
      if (result.taskId !== taskId || !["cancelled", "done"].includes(result.status)) throw new Error("尚未确认任务全部终止，请重试。");
      setTerminationFeedback({ taskId, message: result.status === "cancelled"
        ? source.kind === "demo" ? "演示任务已终止，未操作真实会话。" : "任务及关联的所有 Agent 会话已终止。"
        : "任务已结束。" });
      refresh();
    } catch (e) {
      setTerminationFeedback({ taskId, error: (e as Error).message });
    } finally { terminationBusy.current = false; setTerminating(false); }
  };
  const closeSettings = () => {
    setSettings(false);
    settingsButton.current?.focus();
  };
  if (!visible) return null;
  return (
    <div className="vf-console" data-vf-theme={theme}>
      <header className="vf-header">
        <div className="vf-brand">
          <WhaleIcon />
          <span>漏洞控制台</span>
        </div>
        <div className="vf-header-actions">
          <span className={`vf-connection ${listError ? "offline" : ""}`} aria-live="polite" title="任务列表连接状态">
            <i />
            {source.kind === "demo"
              ? "演示数据"
              : listError
                ? "连接异常"
                : listSynced
                  ? "已连接"
                  : "连接中"}
          </span>
          <button
            className="vf-icon-button"
            aria-label="切换明暗主题"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            className="vf-icon-button"
            aria-label="在独立窗口打开"
            title="在独立窗口打开"
            onClick={() => {
              const id = s?.taskId ?? taskId;
              if (!id) return;
              window.open(
                `/vulfinder/app?taskId=${encodeURIComponent(id)}`,
                `vulfinder-${id}`,
                "popup=yes,width=1440,height=960",
              );
            }}
          >
            <ArrowUpRight size={15} />
          </button>
          <button
            className="vf-icon-button"
            aria-label="刷新任务数据"
            onClick={() => { refresh(); refreshTimeline(); refreshCosts(); }}
          >
            <RefreshCw size={15} className={loading ? "vf-spin" : ""} />
          </button>
          <button
            className={`vf-icon-button ${settings && settingsTab === "task" ? "is-active" : ""}`}
            aria-label="任务归档与导入导出"
            title="任务归档与导入导出 (ZIP)"
            onClick={() => {
              if (settings && settingsTab === "task") setSettings(false);
              else openSettingsTab("task");
            }}
          >
            <Archive size={15} />
          </button>
          <button
            ref={settingsButton}
            className={`vf-icon-button ${settings && settingsTab !== "task" ? "is-active" : ""}`}
            aria-label="控制台设置"
            title="控制台设置"
            aria-expanded={settings}
            aria-controls={settings ? settingsId : undefined}
            onClick={() => {
              if (settings) setSettings(false);
              else openSettingsTab("display");
            }}
          >
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </header>
      <div className="vf-body">
        <section className="vf-task">
          <TaskSwitcher
            tasks={tasks}
            taskId={taskId}
            onChange={setTaskId}
            onDelete={requestDelete}
            onOpenImport={() => openSettingsTab("task")}
            disabled={terminating || deleting || lifecycleAction !== null}
            renderStatus={(status) => <Badge status={status} />}
          />
          {canPauseTask && (
            <button
              className="vf-lifecycle-button is-pause"
              aria-label="暂停任务"
              title="暂停当前任务，保留靶场容器及所有未完成会话以便后续无缝恢复"
              disabled={!s || terminating || deleting || lifecycleAction !== null}
              onClick={pauseTask}
            >
              {lifecycleAction === "pause" ? <LoaderCircle size={13} className="vf-spin" /> : <Pause size={12} />}
              {lifecycleAction === "pause" ? "暂停中" : "暂停"}
            </button>
          )}
          {canResumeTask && (
            <button
              className="vf-lifecycle-button is-resume"
              aria-label={s?.status === "done" ? "继续挖掘" : "恢复任务"}
              title="直接复用原来的 Planner 会话和未执行完毕的 Worker 会话继续运行"
              disabled={!s || terminating || deleting || lifecycleAction !== null}
              onClick={resumeTask}
            >
              {lifecycleAction === "resume" ? <LoaderCircle size={13} className="vf-spin" /> : <Play size={12} />}
              {lifecycleAction === "resume" ? "恢复中" : s?.status === "done" ? "继续" : "恢复"}
            </button>
          )}
          {!isArchived && (
            <button className="vf-terminate-button" aria-label="终止任务"
              title="终止当前任务及其所有 Agent 会话，保留会话记录和任务产物"
              disabled={!s || terminating || deleting || lifecycleAction !== null || terminationComplete}
              onClick={terminate}>
              {terminating ? <LoaderCircle size={13} className="vf-spin" /> : <Square size={12} />}
              {terminating ? "终止中" : terminationComplete && s?.status === "cancelled" ? "已终止" : terminationError ? "重试终止" : "终止"}
            </button>
          )}
        </section>
        {isArchived && (
          <div className="vf-archived-banner" role="status">
            <span>
              <Lock size={13} />
              <b>归档只读模式</b>
              仅支持浏览、查看报告与导出 ZIP，已锁定任务执行与人工审核修改。
            </span>
            <button type="button" onClick={() => openSettingsTab("task")}>
              管理归档
            </button>
          </div>
        )}
        {s && <TaskOverview key={s.taskId} task={s} />}
        {retentionNotice && (
          <div className="vf-retention-notice">
            <div>
              <span role="status">{source.kind === "demo" ? "已移除演示记录，磁盘未改动。" : "已移入回收站，文件仍保留在磁盘上。"}</span>
              {retentionNotice.path && <details key={retentionNotice.path}>
                <summary>查看存放位置</summary><code>{retentionNotice.path}</code>
              </details>}
            </div>
            <button className="vf-icon-button" aria-label="关闭回收提示" onClick={() => setRetentionNotice(null)}><X size={14} /></button>
          </div>
        )}
        {terminating && <p className="vf-termination-feedback" role="status">正在终止任务及所有 Agent 会话…</p>}
        {terminationError && !terminating
          ? <div className="vf-alert" role="alert"><Unplug size={14} /><span><b>任务未能全部终止</b>{terminationError}</span><button onClick={terminate} disabled={terminating || deleting}>重试终止</button></div>
          : terminationFeedback?.taskId === taskId && terminationFeedback.message && <p className="vf-termination-feedback" role="status">{terminationFeedback.message}</p>}
        {error && (
          <div role="alert" className="vf-alert">
            <Unplug size={15} />
            <span>
              <b>{listError ? "任务列表同步失败" : "任务详情同步失败"}</b>
              {error}
              {s && detailError ? " · 正在显示上一次成功的快照" : ""}
            </span>
            <button onClick={refresh}>重试</button>
          </div>
        )}
        {settings && (
          <ConsoleSettings
            id={settingsId}
            source={source}
            taskId={taskId}
            task={s}
            initialTab={settingsTab}
            onImported={(newId) => {
              setTaskId(newId);
              setSettings(false);
              refresh();
            }}
            onSaved={() => { refresh(); refreshTimeline(); }}
            onClose={closeSettings}
          />
        )}
        <div className="vf-metrics">
          <div>
            <span>
              <Compass size={13} />
              探索中
            </span>
            <strong>{active.toString().padStart(2, "0")}</strong>
          </div>
          <div>
            <span>
              <FlaskConical size={13} />
              已知事实
            </span>
            <strong>
              {(s?.totals?.facts ?? s?.facts.length ?? 0)
                .toString()
                .padStart(2, "0")}
            </strong>
          </div>
          <div className="vf-metric-findings">
            <span>
              <Shield size={13} />
              漏洞发现
            </span>
            <strong>
              {(s?.findings.length ?? 0).toString().padStart(2, "0")}
              <small>
                {s?.findings.filter((f) => f.status === "confirmed" && f.severity !== "not_counted" && f.verification?.status !== "skipped").length ??
                  0}{" "}
                系统标记通过
              </small>
            </strong>
          </div>
        </div>
        <nav className="vf-tabs" aria-label="控制台视图">
          {[
            {
              id: "chain",
              label: "意图链",
              icon: Network,
              count: s?.intents.length,
            },
            {
              id: "findings",
              label: "发现",
              icon: Shield,
              count: s?.findings.length,
            },
            { id: "timeline", label: "时间线", icon: Clock },
            { id: "sessions", label: "Agent会话", icon: Layers3 },
            {
              id: "costs",
              label: "费用",
              icon: Coins,
              badge:
                costReport && costReport.taskId === taskId && costReport.totals.cost > 0
                  ? formatMoney(costReport.totals.cost, costReport.symbol)
                  : undefined,
            },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                if (t.id === "sessions") setSessionsVisited(true);
              }}
              aria-current={tab === t.id ? "page" : undefined}
              className={tab === t.id ? "is-active" : ""}
            >
              <t.icon size={14} />
              {t.label}
              {t.count != null && <span>{t.count}</span>}
              {"badge" in t && t.badge && (
                <span className="vf-tab-cost-badge">{t.badge}</span>
              )}
            </button>
          ))}
        </nav>
        {sessionsVisited && (
          <div
            className="vf-sessions-panel"
            hidden={tab !== "sessions"}
            aria-label="Agent会话"
          >
            {renderAgentSessions ? (
              renderAgentSessions(
                visible && tab === "sessions",
                s,
                loading && Boolean(taskId) && !s,
              )
            ) : (
              <Empty
                title="请在 Harness 侧栏中查看 Agent会话"
                detail="此标签直接复用宿主的任务管理组件。独立窗口和演示页面没有宿主会话上下文。"
              />
            )}
          </div>
        )}
        {tab === "sessions" ? null : tab === "costs" ? (
          <CostView
            report={costReport?.taskId === taskId ? costReport : null}
            loading={costLoading}
            error={costError}
            onRefresh={refreshCosts}
          />
        ) : tab === "timeline" ? (
          <TimelineView
            report={timelineReport?.taskId === taskId ? timelineReport : null}
            loading={timelineLoading}
            error={timelineError}
            onRefresh={refreshTimeline}
            onJumpFinding={(findingId) => {
              setFindingHumanFilter("all");
              setOpenReviewId(findingId);
              setTab("findings");
            }}
            onJumpIntent={(intentId) => {
              setSelected(intentId);
              setTab("chain");
              setMode("graph");
            }}
          />
        ) : loading && !s ? (
          <div className="vf-empty" role="status">
            <LoaderCircle className="vf-spin" size={24} />
            <p>正在读取任务快照…</p>
          </div>
        ) : !s ? (
          <Empty
            title={error ? "暂时无法读取任务" : "探索从一个目标开始"}
            detail={
              error
                ? "检查插件服务后点击重试。"
                : "在 DSH 的漏洞挖掘模式中创建任务，意图链会显示在这里。"
            }
          />
        ) : (
          <>
            {tab === "chain" && (
              <>
                <div className="vf-chain-toolbar">
                  <div className="vf-mode">
                    <button
                      aria-label="图谱视图"
                      aria-pressed={mode === "graph"}
                      className={mode === "graph" ? "is-active" : ""}
                      onClick={() => setMode("graph")}
                    >
                      <Network size={14} />
                    </button>
                    <button
                      aria-label="列表视图"
                      aria-pressed={mode === "list"}
                      className={mode === "list" ? "is-active" : ""}
                      onClick={() => setMode("list")}
                    >
                      <List size={14} />
                    </button>
                  </div>
                  <label className="vf-search">
                    <Search size={13} />
                    <input
                      aria-label="搜索节点"
                      placeholder="搜索意图、事实…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                      <button
                        aria-label="清除搜索"
                        onClick={() => setQuery("")}
                      >
                        <X size={12} />
                      </button>
                    )}
                  </label>
                  <select
                    className="vf-filter"
                    aria-label="筛选意图状态"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="all">全部状态</option>
                    <option value="running">进行中</option>
                    <option value="done">已完成</option>
                    <option value="pending">待执行</option>
                    <option value="failed">失败</option>
                    <option value="cancelled">已终止</option>
                  </select>
                </div>
                {s.intents.length === 0 &&
                s.facts.length === 0 &&
                s.findings.length === 0 ? (
                  <Empty
                    title="意图链正在酝酿"
                    detail="Planner 产出意图后，会在这里展示探索过程及其依据。"
                  />
                ) : mode === "graph" ? (
                  <Graph
                    snapshot={s}
                    selected={selected}
                    onSelect={select}
                    query={query}
                    filter={filter}
                  />
                ) : (
                  <div className="vf-intent-list">
                    {s.intents
                      .filter(
                        (i) =>
                          (filter === "all" || i.status === filter) &&
                          `${i.summary} ${i.id}`
                            .toLowerCase()
                            .includes(query.toLowerCase()),
                      )
                      .map((i, index) => (
                        <button
                          key={i.id}
                          className={`vf-intent-row ${selected === i.id ? "is-selected" : ""}`}
                          onClick={() => select(i.id)}
                        >
                          <span className={`vf-step s-${i.status}`}>
                            {i.status === "done" ? (
                              <Check size={13} />
                            ) : (
                              String(index + 1).padStart(2, "0")
                            )}
                          </span>
                          <span>
                            <strong>{i.summary}</strong>
                            <small>
                              {i.parentIds?.length
                                ? `依据 ${i.parentIds.length} 个事实 / 发现派生`
                                : "Planner 初始规划"}{" "}
                              · P{i.priority ?? 5}
                            </small>
                          </span>
                          <Badge status={i.status} />
                        </button>
                      ))}
                    {!s.intents.some(
                      (i) =>
                        (filter === "all" || i.status === filter) &&
                        `${i.summary} ${i.id}`
                          .toLowerCase()
                          .includes(query.toLowerCase()),
                    ) && (
                      <Empty
                        title="没有匹配的意图"
                        detail="试试其他关键词，或切换到全部状态。"
                      />
                    )}
                  </div>
                )}
                <div className="vf-legend">
                  <span>
                    <i className="intent" />
                    意图
                  </span>
                  <span>
                    <i className="fact" />
                    事实
                  </span>
                  <span>
                    <i className="finding" />
                    发现
                  </span>
                  <span className="vf-legend-tip" title="点击节点追溯链路">
                    红线支撑 · 虚线来源
                  </span>
                </div>
                {selected && (
                  <Detail
                    snapshot={s}
                    nodeId={selected}
                    onClose={() => setSelected(null)}
                    onSelect={setSelected}
                    onReport={openReport}
                    onVerify={requestVerify}
                    verifyingId={verifyingId}
                    onSaveHumanReview={saveHumanReview}
                    humanReviewSavingId={humanReviewSavingId}
                  />
                )}
              </>
            )}
            {tab === "findings" && (() => {
              const statusCounts = new Map<HumanReviewStatus, number>();
              for (const f of s.findings) {
                const st = getHumanReview(f).status;
                statusCounts.set(st, (statusCounts.get(st) ?? 0) + 1);
              }
              const matchesHumanFilter = (f: Finding) =>
                findingHumanFilter === "all"
                  ? true
                  : getHumanReview(f).status === findingHumanFilter;
              const activeFindings = sortFindingsList(
                s.findings.filter(
                  (f) => f.verification?.status !== "skipped" && matchesHumanFilter(f),
                ),
                findingSort,
              );
              const skippedFindings = sortFindingsList(
                s.findings.filter(
                  (f) => f.verification?.status === "skipped" && matchesHumanFilter(f),
                ),
                findingSort,
              );
              const renderFindingCard = (f: Finding) => {
                const isSkipped = f.verification?.status === "skipped";
                const review = getHumanReview(f);
                const reviewOpen = openReviewId === f.id;
                const isConfirmed = review.status === "confirmed" || review.status === "fixed" || review.status === "submitted";
                return (
                  <article
                    className={`vf-finding-card${isSkipped ? " is-skipped" : ""}${isConfirmed ? " is-human-verified" : ""}${review.status === "false_positive" ? " is-false-positive" : ""}`}
                    key={f.id}
                  >
                    <div>
                      <span className="vf-finding-tags">
                        <FindingRating finding={f} />
                        {f.report?.impactCategory && (
                          <span className="vf-impact-category">{f.report.impactCategory}</span>
                        )}
                        <HumanReviewBadge review={review} />
                      </span>
                      <Badge status={f.verification?.status ?? f.status} />
                    </div>
                    <h3>{f.title}</h3>
                    {review.note && !reviewOpen && (
                      <p className="vf-hr-note-preview">
                        <MessageSquareText size={12} />
                        <span>
                          <b>人工备注：</b>
                          {review.note}
                        </span>
                      </p>
                    )}
                    {f.verification?.status === "rejected" && f.verification.notes && (
                      <p className="vf-verification-summary is-rejected">
                        <b>未通过理由：</b>{f.verification.notes}
                      </p>
                    )}
                    {isSkipped && f.verification?.notes && (
                      <p className="vf-verification-summary">
                        <b>跳过说明：</b>{f.verification.notes}
                      </p>
                    )}
                    <p>
                      <FileCheck2 size={13} />
                      {f.evidenceIds?.length ?? 0} 份关联证据
                      {review.reviewedAt && (
                        <span className="vf-hr-inline-time">
                          · 审核于 {new Date(review.reviewedAt).toLocaleString("zh-CN")}
                        </span>
                      )}
                    </p>
                    <div className="vf-finding-actions">
                      <button className="vf-text-button vf-report-entry" onClick={() => openReport(f.id, "vulnerability")}>
                        <FileCheck2 size={13} /> 查看漏洞报告
                        {f.report?.origin === 'worker' ? <small>Worker 撰写</small> : f.report?.origin === 'legacy-template' ? <small>历史模板草稿</small> : f.report?.missingFields.length ? <small>待补充 {f.report.missingFields.length} 项</small> : null}
                      </button>
                      {hasSettledVerification(f) && (
                        <button className="vf-text-button vf-report-entry" onClick={() => openReport(f.id, "verification")}>
                          <Shield size={13} /> 查看验证报告
                          <small>
                            {f.verification?.status === "verified" ? "含复现步骤" : f.verification?.status === "rejected" ? "含未通过理由" : "复测受阻"}
                          </small>
                        </button>
                      )}
                      {isSkipped && (
                        <button
                          className="vf-text-button vf-report-entry"
                          disabled={isArchived || s.status !== "running" || verifyingId === f.id}
                          title={isArchived ? "归档只读任务不可发起复核" : s.status === "running" ? "忽略低价值阈值，立即派发 Verifier 复测" : "仅运行中的任务可发起复核"}
                          onClick={() => requestVerify(f.id)}
                        >
                          {verifyingId === f.id ? <LoaderCircle size={12} className="vf-spin" /> : <Shield size={13} />}
                          {verifyingId === f.id ? "派发中…" : "仍要复核"}
                        </button>
                      )}
                      {f.verification?.status === "verifying" && (
                        <span className="vf-muted vf-verifying-pill">
                          <LoaderCircle size={11} className="vf-spin" /> 复测评级中…
                        </span>
                      )}
                      <button
                        type="button"
                        className={`vf-human-verify-btn${review.status !== "pending" ? " is-verified" : ""}${reviewOpen ? " is-open" : ""}`}
                        aria-expanded={reviewOpen}
                        onClick={() => setOpenReviewId((cur) => (cur === f.id ? null : f.id))}
                      >
                        <MessageSquareText size={12} />
                        {reviewOpen ? "收起人工审核" : isArchived ? "查看审核记录" : "人工审核"}
                      </button>
                      <button
                        className="vf-text-button"
                        onClick={() => {
                          setSelected(f.id);
                          setTab("chain");
                          setMode("graph");
                        }}
                      >
                        在意图链中查看 <ArrowUpRight size={13} />
                      </button>
                    </div>
                    {reviewOpen && (
                      <HumanReviewEditor
                        finding={f}
                        readOnly={isArchived}
                        saving={humanReviewSavingId === f.id}
                        onSave={(update) => saveHumanReview(f, update)}
                      />
                    )}
                    <details>
                      <summary>证据索引</summary>
                      {f.evidenceIds?.map((id) => (
                        <code key={id}>{id}</code>
                      ))}
                      <p className="vf-muted">
                        复现步骤和证据文件路径请查看漏洞报告，证据正文保存在任务产物中。
                      </p>
                    </details>
                  </article>
                );
              };
              return (
                <div className="vf-findings">
                  <HumanReviewSummaryBar findings={s.findings} />
                  <div className="vf-findings-toolbar">
                    <div className="vf-findings-filters" role="group" aria-label="人工审核状态筛选">
                      <button
                        type="button"
                        className={findingHumanFilter === "all" ? "is-active" : ""}
                        onClick={() => setFindingHumanFilter("all")}
                      >
                        全部 ({s.findings.length})
                      </button>
                      {HUMAN_REVIEW_OPTIONS.map((opt) => {
                        const count = statusCounts.get(opt.value) ?? 0;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            className={findingHumanFilter === opt.value ? "is-active" : ""}
                            title={opt.description}
                            onClick={() => setFindingHumanFilter(opt.value)}
                          >
                            {opt.shortLabel} ({count})
                          </button>
                        );
                      })}
                    </div>
                    <div className="vf-findings-toolbar-right">
                      <span className="vf-findings-evidence-count">
                        {s.totals?.evidence ?? 0} 份证据
                      </span>
                      <label className="vf-findings-sort">
                        <ArrowUpDown size={12} />
                        <select
                          aria-label="漏洞发现排序方式"
                          value={findingSort}
                          onChange={(e) => updateFindingSort(e.target.value as FindingSortKey)}
                        >
                          <option value="cvss-desc">CVSS 评分从高到低</option>
                          <option value="cvss-asc">CVSS 评分从低到高</option>
                          <option value="human-first">人工审核状态优先</option>
                          <option value="verified-first">自动复核状态优先</option>
                          <option value="newest">最新发现优先</option>
                          <option value="default">默认发现顺序</option>
                        </select>
                      </label>
                    </div>
                  </div>
                  {verifyFeedback?.taskId === taskId && verifyFeedback.error && (
                    <div className="vf-alert" role="alert">
                      <Unplug size={14} />
                      <span><b>操作失败</b>{verifyFeedback.error}</span>
                    </div>
                  )}
                  {!s.findings.length && (
                    <Empty
                      title="尚无漏洞发现"
                      detail="系统输出会显示在这里。自动复核的结论仍需人工判断。"
                    />
                  )}
                  {s.findings.length > 0 &&
                    !activeFindings.length &&
                    !skippedFindings.length && (
                      <Empty
                        title="当前审核状态下暂无漏洞发现"
                        detail="可在发现卡片点击「人工审核」更新审核状态，或切换到「全部」查看所有记录。"
                      />
                    )}
                  {s.findings.length > 0 && !activeFindings.length && skippedFindings.length > 0 && (
                    <p className="vf-muted vf-skipped-empty-note">
                      以下 {skippedFindings.length} 条未自动复核的记录已默认折叠。
                    </p>
                  )}
                  {activeFindings.map(renderFindingCard)}
                  {skippedFindings.length > 0 && (
                    <details className="vf-skipped-group">
                      <summary>
                        未自动复核（{skippedFindings.length} 条 · 低价值或需管理员权限）
                      </summary>
                      <div className="vf-skipped-list">
                        {skippedFindings.map(renderFindingCard)}
                      </div>
                    </details>
                  )}
                </div>
              );
            })()}
            <details className="vf-agents">
              <summary className="vf-section-heading">
                <span>
                  <Layers3 size={13} />
                  协作中的 Agents <b>{s.activeAgents?.length ?? 0}</b>
                </span>
                <span className="vf-muted">
                  {s.environment && s.environment.status !== "idle"
                    ? `Docker: ${
                        s.environment.status === "ready"
                          ? s.environment.endpoints?.[0] ?? "就绪"
                          : statusLabels[s.environment.status] ?? s.environment.status
                      } · `
                    : ""}
                  Workers{" "}
                  {s.activeAgents?.filter((a) => a.role === "worker").length ??
                    0}{" "}
                  / {s.workerLimit === null ? "∞" : s.workerLimit ?? 3}
                </span>
              </summary>
              <div className="vf-agent-items">
                {s.activeAgents?.map((a) => (
                  <button
                    key={a.key}
                    disabled={!a.intentId}
                    title={
                      a.role === "builder"
                        ? "Builder 正在隔离 Docker 容器中构建并启动靶机"
                        : a.role === "verifier"
                          ? (s.findings.find((f) => f.id === a.intentId)?.title ?? "Verifier 正在独立复核候选漏洞")
                          : a.intentId
                            ? (s.intents.find((i) => i.id === a.intentId)
                                ?.summary ?? a.label)
                            : "Planner 负责规划与派发意图"
                    }
                    onClick={() => {
                      if (a.intentId) {
                        setSelected(a.intentId);
                        setTab("chain");
                      }
                    }}
                  >
                    <span className={`vf-agent-icon ${a.role}`}>
                      {a.role === "planner" ? (
                        <Sparkles size={13} />
                      ) : a.role === "builder" ? (
                        <Layers3 size={13} />
                      ) : a.role === "verifier" ? (
                        <Shield size={13} />
                      ) : (
                        <Compass size={13} />
                      )}
                    </span>
                    <span>
                      <strong>{a.label || a.role}</strong>
                      <small>
                        {a.role === "planner"
                          ? "规划与派发"
                          : a.role === "builder"
                            ? "Docker 靶机环境构建"
                            : a.role === "verifier"
                              ? (s.findings.find((f) => f.id === a.intentId)
                                  ?.title ?? "独立复核候选漏洞")
                              : (s.intents.find((i) => i.id === a.intentId)
                                  ?.summary ?? "执行探索意图")}
                      </small>
                    </span>
                    <span className="vf-live-dot" />
                  </button>
                ))}
                {!s.activeAgents?.length && (
                  <p className="vf-muted">当前没有运行中的 Agent</p>
                )}
              </div>
            </details>
          </>
        )}
      </div>
      {reportFinding && reportView && (
        <FindingReportPanel
          key={`${taskId}:${reportFinding.id}`}
          source={source}
          taskId={taskId}
          finding={reportFinding}
          kind={reportView.kind}
          onChangeKind={(nextKind) => setReportView({ id: reportFinding.id, kind: nextKind })}
          onClose={() => setReportView(null)}
        />
      )}
      {deleteTarget && <DeleteTaskDialog task={deleteTarget} demo={source.kind === "demo"} busy={deleting} error={deleteError} onConfirm={confirmDelete}
        onClose={() => { if (!deleteBusy.current) setDeleteTarget(null); }} />}
      <footer className="vf-footer">
        <span>
          <span className={`vf-live-dot ${error ? "offline" : ""}`} />
          {source.kind === "demo"
            ? "演示数据 · 不执行扫描"
            : error
              ? "同步中断"
              : !taskId
                ? listSynced ? `暂无任务 · 列表同步 ${time(listSynced)}` : "正在读取列表"
                : synced ? `详情同步 ${time(synced)}` : "正在读取详情"}
        </span>
        <span>
          {s?.totals?.evidence ?? 0} 份证据 <FileCheck2 size={11} />
        </span>
      </footer>
    </div>
  );
}
