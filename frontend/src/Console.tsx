import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Activity,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Crosshair,
  FileCheck2,
  FlaskConical,
  GitBranch,
  Layers3,
  List,
  LoaderCircle,
  Maximize2,
  Minus,
  Moon,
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
  Intent,
  Snapshot,
  TaskSummary,
} from "./types";
import { buildGraph, traceNodes, NODE_WIDTH, NODE_HEIGHT } from "./graph";
import { ConsoleSettings } from "./ConsoleSettings";
import { TaskSwitcher } from "./TaskSwitcher";
import { FindingReportPanel } from "./FindingReportPanel";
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
  suspected: "待验证",
  confirmed: "已确认",
  rejected: "未通过",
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

function useData(source: DataSource, visible: boolean) {
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [taskId, setTaskId] = useState(
    () => new URLSearchParams(window.location.search).get("taskId") ?? "",
  );
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [taskError, setTaskError] = useState("");
  const [stateError, setStateError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const [synced, setSynced] = useState<string>();
  const refresh = useCallback(() => setReload((n) => n + 1), []);
  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      try {
        const next = await source.tasks(controller.signal);
        if (cancelled) return;
        setTasks(next);
        setTaskId((current) =>
          next.some((t) => t.taskId === current)
            ? current
            : (next[0]?.taskId ?? ""),
        );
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
  }, [source, visible, reload]);
  useEffect(() => {
    setSnapshot(null);
    setLoading(Boolean(taskId));
    setSynced(undefined);
    setStateError("");
    if (!visible || !taskId) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const controller = new AbortController();
    const run = async () => {
      try {
        const next = await source.state(taskId, controller.signal);
        if (cancelled) return;
        setSnapshot(next);
        setSynced(new Date().toISOString());
        setStateError("");
      } catch (e) {
        if (!cancelled) setStateError((e as Error).message);
      } finally {
        if (!cancelled) {
          setLoading(false);
          if (source.kind === "live") timer = setTimeout(run, 2000);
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
    snapshot,
    error: taskError || stateError,
    loading,
    refresh,
    synced,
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
}: {
  snapshot: Snapshot;
  nodeId: string;
  onClose: () => void;
  onSelect: (id: string) => void;
  onReport: (id: string) => void;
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
          <button className="vf-text-button" onClick={() => onReport(finding.id)}>
            <FileCheck2 size={13} /> 查看漏洞报告
          </button>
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
  renderAgentSessions,
}: {
  source: DataSource;
  visible?: boolean;
  renderAgentSessions?: (active: boolean) => React.ReactNode;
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
  } = useData(source, visible);
  const [tab, setTab] = useState("chain");
  const [sessionsVisited, setSessionsVisited] = useState(false);
  const [mode, setMode] = useState("graph");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [settings, setSettings] = useState(false);
  const settingsId = useId();
  const settingsButton = useRef<HTMLButtonElement>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [theme, setTheme] = useState("light");
  const [terminating, setTerminating] = useState(false);
  const terminationBusy = useRef(false);
  const [terminationFeedback, setTerminationFeedback] = useState<{ taskId: string; error?: string; message?: string } | null>(null);
  useEffect(() => {
    setSelected(null);
    setReportId(null);
    setQuery("");
    setFilter("all");
    setTerminationFeedback(null);
  }, [taskId]);
  const select = (id: string) => {
    setSelected((current) => (current === id ? null : id));
  };
  const active = s?.intents.filter((i) => i.status === "running").length ?? 0;
  const reportFinding = s?.findings.find(f => f.id === reportId);
  const terminate = async () => {
    if (!s || terminationBusy.current || s.status === "done" || (s.status === "cancelled" && !terminationFeedback?.error)) return;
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
          <GitBranch size={15} />
          <span>漏洞控制台</span>
        </div>
        <div className="vf-header-actions">
          <span className={`vf-connection ${error ? "offline" : ""}`}>
            <i />
            {source.kind === "demo"
              ? "演示数据"
              : error
                ? "连接异常"
                : synced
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
            onClick={refresh}
          >
            <RefreshCw size={15} className={loading ? "vf-spin" : ""} />
          </button>
          <button
            ref={settingsButton}
            className={`vf-icon-button ${settings ? "is-active" : ""}`}
            aria-label="控制台设置"
            title="控制台设置"
            aria-expanded={settings}
            aria-controls={settings ? settingsId : undefined}
            onClick={() => setSettings(open => !open)}
          >
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </header>
      <div className="vf-body">
        <section className="vf-task">
          <TaskSwitcher tasks={tasks} taskId={taskId} onChange={setTaskId} disabled={terminating}
            renderStatus={(status) => <Badge status={status} />} />
          <button className="vf-terminate-button" aria-label="终止任务"
            title="终止当前任务及其所有 Agent 会话，保留会话记录和任务产物"
            disabled={!s || terminating || ["done", "cancelled"].includes(s.status)}
            onClick={terminate}>
            {terminating ? <LoaderCircle size={13} className="vf-spin" /> : <Square size={12} />}
            {terminating ? "终止中" : s?.status === "cancelled" ? "已终止" : "终止"}
          </button>
        </section>
        {terminating && <p className="vf-termination-feedback" role="status">正在终止任务及所有 Agent 会话…</p>}
        {terminationFeedback?.taskId === taskId && (terminationFeedback.error
          ? <div className="vf-alert" role="alert"><Unplug size={14} /><span><b>任务未能全部终止</b>{terminationFeedback.error}</span><button onClick={terminate} disabled={terminating}>重试终止</button></div>
          : <p className="vf-termination-feedback" role="status">{terminationFeedback.message}</p>)}
        {error && (
          <div role="alert" className="vf-alert">
            <Unplug size={15} />
            <span>
              <b>数据同步失败</b>
              {error}
              {s ? " · 正在显示上一次成功的快照" : ""}
            </span>
            <button onClick={refresh}>重试</button>
          </div>
        )}
        {settings && (
          <ConsoleSettings id={settingsId} source={source} taskId={taskId} task={s}
            onSaved={refresh} onClose={closeSettings} />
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
                {s?.findings.filter((f) => f.status === "confirmed" && f.severity !== "not_counted").length ??
                  0}{" "}
                已确认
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
            { id: "activity", label: "活动", icon: Activity },
            { id: "sessions", label: "Agent会话", icon: Layers3 },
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
              renderAgentSessions(visible && tab === "sessions")
            ) : (
              <Empty
                title="请在 Harness 侧栏中查看 Agent会话"
                detail="此标签直接复用宿主的任务管理组件。独立窗口和演示页面没有宿主会话上下文。"
              />
            )}
          </div>
        )}
        {tab === "sessions" ? null : loading && !s ? (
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
                    onReport={setReportId}
                  />
                )}
              </>
            )}
            {tab === "findings" && (
              <div className="vf-findings">
                <div className="vf-list-heading">
                  <span>记录发现，追溯证据</span>
                  <span>{s.totals?.evidence ?? 0} 份证据</span>
                </div>
                {!s.findings.length && (
                  <Empty
                    title="尚无漏洞发现"
                    detail="Worker 报告的发现将显示在这里，待验证与已确认状态分开标注。"
                  />
                )}
                {s.findings.map((f) => (
                  <article className="vf-finding-card" key={f.id}>
                    <div>
                      <FindingRating finding={f} />
                      <Badge status={f.status} />
                    </div>
                    <h3>{f.title}</h3>
                    <p>
                      <FileCheck2 size={13} />
                      {f.evidenceIds?.length ?? 0} 份关联证据
                    </p>
                    <button className="vf-text-button vf-report-entry" onClick={() => setReportId(f.id)}>
                      <FileCheck2 size={13} /> 查看漏洞报告
                      {f.report?.origin === 'worker' ? <small>Worker 撰写</small> : f.report?.origin === 'legacy-template' ? <small>历史模板草稿</small> : f.report?.missingFields.length ? <small>待补充 {f.report.missingFields.length} 项</small> : null}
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
                ))}
              </div>
            )}
            {tab === "activity" && (
              <div className="vf-activity">
                <div className="vf-list-heading">
                  <span>最近里程碑</span>
                  <span>最多 40 条</span>
                </div>
                {!s.milestones?.length && (
                  <Empty
                    title="还没有活动记录"
                    detail="任务里程碑将按时间倒序显示。"
                  />
                )}
                {[...(s.milestones ?? [])]
                  .sort((a, b) => b.seq - a.seq)
                  .map((m) => (
                    <div className="vf-event" key={m.seq}>
                      <span className="vf-event-dot" />
                      <div>
                        <div>
                          <strong>
                            {(
                              {
                                finding_reported: "记录漏洞发现",
                                worker_started: "Worker 开始探索",
                                intent_done: "意图执行完成",
                                task_done: "任务完成",
                              } as Record<string, string>
                            )[m.name] ?? m.name}
                          </strong>
                          <time>{time(m.at)}</time>
                        </div>
                        <p>{textOf(m.detail || m.data) || "任务状态已更新"}</p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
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
      {reportFinding && (
        <FindingReportPanel key={`${taskId}:${reportFinding.id}`} source={source} taskId={taskId}
          finding={reportFinding} onClose={() => setReportId(null)} />
      )}
      <footer className="vf-footer">
        <span>
          <span className={`vf-live-dot ${error ? "offline" : ""}`} />
          {source.kind === "demo"
            ? "演示数据 · 不执行扫描"
            : error
              ? "同步中断"
              : `最后同步 ${time(synced)}`}
        </span>
        <span>
          {s?.totals?.evidence ?? 0} 份证据 <FileCheck2 size={11} />
        </span>
      </footer>
    </div>
  );
}
