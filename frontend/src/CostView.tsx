import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Coins,
  Cpu,
  Crosshair,
  GitFork,
  List,
  LoaderCircle,
  Maximize2,
  Minus,
  Plus,
  RefreshCw,
  X,
} from "lucide-react";
import type { CostRole, CostSessionNode, TaskCostReport } from "./types";

const ROLE_META: Record<
  CostRole,
  { label: string; short: string; tone: string }
> = {
  main: { label: "主对话", short: "主对话", tone: "main" },
  planner: { label: "Planner", short: "规划", tone: "planner" },
  builder: { label: "Builder", short: "构建", tone: "builder" },
  worker: { label: "Worker", short: "探索", tone: "worker" },
  verifier: { label: "Verifier", short: "复核", tone: "verifier" },
  subagent: { label: "子代理", short: "子代理", tone: "subagent" },
};

export function formatTokens(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 100_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}k`;
  return String(Math.round(n));
}

export function formatMoney(amount: number, symbol = "¥"): string {
  if (!Number.isFinite(amount) || amount <= 0) return `${symbol}0.00`;
  if (amount >= 100) return `${symbol}${amount.toFixed(2)}`;
  if (amount >= 1) return `${symbol}${amount.toFixed(2)}`;
  if (amount >= 0.01) return `${symbol}${amount.toFixed(3)}`;
  if (amount >= 0.0001) return `${symbol}${amount.toFixed(4)}`;
  return `<${symbol}0.0001`;
}

export function formatDuration(ms: number | null | undefined): string {
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return "—";
  const sec = Math.round(ms / 1000);
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (min < 60) return `${min}m${String(remSec).padStart(2, "0")}s`;
  const hr = Math.floor(min / 60);
  const remMin = min % 60;
  return `${hr}h${String(remMin).padStart(2, "0")}m`;
}

export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio) || ratio <= 0) return "0%";
  const pct = ratio * 100;
  if (pct >= 99.95) return "100%";
  if (pct >= 10) return `${pct.toFixed(1)}%`;
  if (pct >= 0.1) return `${pct.toFixed(1)}%`;
  return "<0.1%";
}

const CARD_W = 204;
const CARD_H = 104;
const GAP_X = 18;
const GAP_Y = 40;
const GRID_ROW_GAP = 22;
const PAD = 28;
const MAX_COLS = 5;

interface PlacedCard {
  node: CostSessionNode;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface TreeEdge {
  id: string;
  sourceId: string;
  targetId: string;
  path: string;
  tone: string;
}

interface TreeLayout {
  cards: PlacedCard[];
  edges: TreeEdge[];
  width: number;
  height: number;
}

/**
 * Hierarchical multi-row tree layout:
 * - Single root at top center
 * - Intermediate parent tiers (e.g. Planner) centered beneath root
 * - Leaf clusters under each parent wrap cleanly into rows of up to MAX_COLS
 *   so tasks with 40-60 workers stay compact and scannable without exploding horizontally.
 */
export function layoutCostTree(sessions: CostSessionNode[]): TreeLayout {
  if (!sessions.length) {
    return { cards: [], edges: [], width: 480, height: 240 };
  }
  const byId = new Map(sessions.map((s) => [s.id, s]));
  const childrenMap = new Map<string, CostSessionNode[]>();
  const roots: CostSessionNode[] = [];
  for (const s of sessions) {
    if (s.parentId && byId.has(s.parentId) && s.parentId !== s.id) {
      const list = childrenMap.get(s.parentId) ?? [];
      list.push(s);
      childrenMap.set(s.parentId, list);
    } else {
      roots.push(s);
    }
  }

  interface Box {
    node: CostSessionNode;
    w: number;
    h: number;
    selfX: number;
    selfY: number;
    leafGrid: { node: CostSessionNode; rx: number; ry: number }[];
    branchChildren: { box: Box; rx: number; ry: number }[];
  }

  const visited = new Set<string>();

  const measure = (node: CostSessionNode, maxCols: number): Box => {
    visited.add(node.id);
    const kids = (childrenMap.get(node.id) ?? []).filter((c) => !visited.has(c.id));
    const branchNodes: CostSessionNode[] = [];
    const leafNodes: CostSessionNode[] = [];
    for (const k of kids) {
      const grandKids = (childrenMap.get(k.id) ?? []).filter((g) => !visited.has(g.id));
      if (grandKids.length > 0) branchNodes.push(k);
      else leafNodes.push(k);
    }

    // Reserve all direct children in visited before recursing so no leaf is
    // ever mistaken for an orphan root on the post-pass.
    for (const b of branchNodes) visited.add(b.id);
    for (const l of leafNodes) visited.add(l.id);

    const childMaxCols = branchNodes.length > 1 ? Math.min(4, maxCols) : maxCols;
    const branchBoxes = branchNodes.map((b) => measure(b, childMaxCols));

    let curY = CARD_H;
    const placedBranches: { box: Box; rx: number; ry: number }[] = [];
    let branchRowW = 0;
    let branchRowH = 0;
    if (branchBoxes.length > 0) {
      curY += GAP_Y;
      let bx = 0;
      for (let i = 0; i < branchBoxes.length; i += 1) {
        const b = branchBoxes[i]!;
        if (i > 0) bx += GAP_X * 1.8;
        placedBranches.push({ box: b, rx: bx, ry: curY });
        bx += b.w;
        branchRowH = Math.max(branchRowH, b.h);
      }
      branchRowW = bx;
      curY += branchRowH;
    }

    const leafGrid: { node: CostSessionNode; rx: number; ry: number }[] = [];
    let leafGridW = 0;
    if (leafNodes.length > 0) {
      curY += GAP_Y;
      const cols = Math.min(maxCols, leafNodes.length);
      const rows = Math.ceil(leafNodes.length / cols);
      leafGridW = cols * CARD_W + (cols - 1) * GAP_X;
      for (let r = 0; r < rows; r += 1) {
        const rowItems = leafNodes.slice(r * cols, (r + 1) * cols);
        const rowW = rowItems.length * CARD_W + (rowItems.length - 1) * GAP_X;
        const rowOffset = (leafGridW - rowW) / 2;
        const ly = curY + r * (CARD_H + GRID_ROW_GAP);
        for (let c = 0; c < rowItems.length; c += 1) {
          leafGrid.push({
            node: rowItems[c]!,
            rx: rowOffset + c * (CARD_W + GAP_X),
            ry: ly,
          });
        }
      }
      curY += rows * CARD_H + (rows - 1) * GRID_ROW_GAP;
    }

    const totalW = Math.max(CARD_W, branchRowW, leafGridW);
    const branchShift = (totalW - branchRowW) / 2;
    for (const pb of placedBranches) pb.rx += branchShift;
    const leafShift = (totalW - leafGridW) / 2;
    for (const lg of leafGrid) lg.rx += leafShift;

    return {
      node,
      w: totalW,
      h: curY,
      selfX: (totalW - CARD_W) / 2,
      selfY: 0,
      leafGrid,
      branchChildren: placedBranches,
    };
  };

  const rootBoxes: Box[] = [];
  for (const r of roots) {
    if (!visited.has(r.id)) rootBoxes.push(measure(r, MAX_COLS));
  }
  for (const s of sessions) {
    if (!visited.has(s.id)) rootBoxes.push(measure(s, MAX_COLS));
  }

  const cards: PlacedCard[] = [];
  const placedById = new Map<string, PlacedCard>();

  const emit = (box: Box, ox: number, oy: number) => {
    const selfCard: PlacedCard = {
      node: box.node,
      x: ox + box.selfX,
      y: oy + box.selfY,
      w: CARD_W,
      h: CARD_H,
    };
    cards.push(selfCard);
    placedById.set(box.node.id, selfCard);
    for (const pb of box.branchChildren) {
      emit(pb.box, ox + pb.rx, oy + pb.ry);
    }
    for (const lg of box.leafGrid) {
      const card: PlacedCard = {
        node: lg.node,
        x: ox + lg.rx,
        y: oy + lg.ry,
        w: CARD_W,
        h: CARD_H,
      };
      cards.push(card);
      placedById.set(lg.node.id, card);
    }
  };

  let rx = PAD;
  let maxH = 0;
  for (let i = 0; i < rootBoxes.length; i += 1) {
    const rb = rootBoxes[i]!;
    if (i > 0) rx += GAP_X * 2;
    emit(rb, rx, PAD);
    rx += rb.w;
    maxH = Math.max(maxH, rb.h);
  }

  const edges: TreeEdge[] = [];
  for (const card of cards) {
    const pid = card.node.parentId;
    if (!pid) continue;
    const parent = placedById.get(pid);
    if (!parent) continue;
    const x1 = parent.x + parent.w / 2;
    const y1 = parent.y + parent.h;
    const x2 = card.x + card.w / 2;
    const y2 = card.y;
    const dy = Math.max(24, y2 - y1);
    const bend = Math.min(dy * 0.48, 64);
    edges.push({
      id: `${pid}->${card.node.id}`,
      sourceId: pid,
      targetId: card.node.id,
      path: `M ${x1} ${y1} C ${x1} ${y1 + bend}, ${x2} ${y2 - bend}, ${x2} ${y2}`,
      tone: card.node.role,
    });
  }

  return {
    cards,
    edges,
    width: Math.max(rx + PAD, 480),
    height: Math.max(maxH + PAD * 2, 260),
  };
}

function CostDetailDrawer({
  node,
  report,
  onClose,
}: {
  node: CostSessionNode;
  report: TaskCostReport;
  onClose: () => void;
}) {
  const sym = report.symbol || "¥";
  const roleInfo = ROLE_META[node.role] ?? ROLE_META.subagent;
  const planPortion = Math.max(0, node.totalCostWithPlan - node.apiCost);

  return (
    <aside className="vf-detail vf-cost-detail" aria-label="会话费用详情">
      <div className="vf-detail-head">
        <span className={`vf-cost-role-pill tone-${roleInfo.tone}`}>
          <span className="vf-cost-badge-inline">{node.badge}</span>
          {roleInfo.label}
        </span>
        <span className="vf-muted">
          {node.priced ? formatMoney(node.cost, sym) : "未定价 / 免费"}
          {" · "}
          {formatTokens(node.totalTokens)} tok
        </span>
        <button aria-label="关闭详情" onClick={onClose}>
          <X size={14} />
        </button>
      </div>
      <h3>{node.title}</h3>
      {node.subtitle && <p className="vf-cost-detail-sub">{node.subtitle}</p>}
      <div className="vf-cost-detail-meta">
        <code>{node.id}</code>
        <span>耗时 {formatDuration(node.durationMs)}</span>
        <span>{node.calls} 次调用</span>
        {node.cacheHitRate > 0 && (
          <span>缓存命中 {formatPercent(node.cacheHitRate)}</span>
        )}
      </div>

      <div className="vf-cost-detail-grid">
        <div>
          <small>输入 (非缓存)</small>
          <strong>{formatTokens(node.input)}</strong>
        </div>
        <div>
          <small>缓存读取</small>
          <strong>{formatTokens(node.cacheRead)}</strong>
        </div>
        <div>
          <small>输出{node.reasoning > 0 ? " (含思考)" : ""}</small>
          <strong>
            {formatTokens(node.output)}
            {node.reasoning > 0 ? ` / ${formatTokens(node.reasoning)}` : ""}
          </strong>
        </div>
        <div>
          <small>本会话花费</small>
          <strong className="is-money">
            {node.priced ? formatMoney(node.cost, sym) : "未定价"}
          </strong>
        </div>
      </div>

      {planPortion > 0.0001 && (
        <p className="vf-muted vf-cost-detail-note">
          其中 API 按量 {formatMoney(node.apiCost, sym)} · 订阅等值{" "}
          {formatMoney(planPortion, sym)}
        </p>
      )}

      {node.descendantCount > 0 && (
        <div className="vf-cost-subtree-row">
          <span>
            含 {node.descendantCount} 个子会话合计：
          </span>
          <strong>
            {formatTokens(node.subtreeTokens)} tok ·{" "}
            {formatMoney(node.subtreeCost, sym)}
          </strong>
        </div>
      )}

      {node.byModel.length > 0 && (
        <div className="vf-cost-models-block">
          <div className="vf-section-heading">按模型拆分</div>
          <div className="vf-cost-model-table">
            {node.byModel.map((m) => (
              <div className="vf-cost-model-row" key={m.key}>
                <span className="vf-cost-model-name" title={m.key}>
                  <b>{m.model}</b>
                  {m.provider && <small>{m.provider}</small>}
                </span>
                <span className="vf-cost-model-tok">
                  {formatTokens(m.totalTokens)} · {m.calls} 次
                </span>
                <span className="vf-cost-model-money">
                  {m.priced ? formatMoney(m.cost, sym) : "未定价"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export function CostView({
  report,
  loading,
  error,
  onRefresh,
}: {
  report: TaskCostReport | null;
  loading: boolean;
  error: string;
  onRefresh: () => void;
}) {
  const [viewMode, setViewMode] = useState<"tree" | "list">("tree");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"cost" | "tokens" | "calls" | "order">("cost");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modelsOpen, setModelsOpen] = useState(false);
  const [hideEmpty, setHideEmpty] = useState(true);

  const canvasRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ x: 16, y: 16, scale: 0.92 });
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);

  const allSessions = report?.sessions ?? [];
  const emptyLeafCount = useMemo(() => {
    const hasChildren = new Set(allSessions.map((s) => s.parentId).filter(Boolean));
    return allSessions.filter(
      (s) => !s.isRoot && !s.live && !hasChildren.has(s.id) && s.totalTokens === 0 && s.cost === 0,
    ).length;
  }, [allSessions]);
  const sessions = useMemo(() => {
    if (!hideEmpty || emptyLeafCount === 0 || emptyLeafCount >= allSessions.length) {
      return allSessions;
    }
    const hasChildren = new Set(allSessions.map((s) => s.parentId).filter(Boolean));
    return allSessions.filter(
      (s) => s.isRoot || s.live || hasChildren.has(s.id) || s.totalTokens > 0 || s.cost > 0,
    );
  }, [allSessions, hideEmpty, emptyLeafCount]);
  const sym = report?.symbol || "¥";

  const layout = useMemo(() => layoutCostTree(sessions), [sessions]);

  // Build ancestor + direct-child highlight set for hover / selection
  const focusId = hoveredId ?? selectedId;
  const highlightedIds = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) return set;
    const byId = new Map(sessions.map((s) => [s.id, s]));
    let cur = byId.get(focusId);
    while (cur && !set.has(cur.id)) {
      set.add(cur.id);
      cur = cur.parentId ? byId.get(cur.parentId) : undefined;
    }
    for (const s of sessions) {
      if (s.parentId === focusId) set.add(s.id);
    }
    return set;
  }, [focusId, sessions]);

  const fitView = useCallback((mode: "comfortable" | "all" = "comfortable") => {
    const box = canvasRef.current;
    if (!box) return;
    const bw = box.clientWidth;
    const bh = box.clientHeight;
    if (!bw || !bh) return;
    const widthScale = (bw / layout.width) * 0.94;
    const allScale = Math.min(bw / layout.width, bh / layout.height) * 0.94;
    const scale =
      mode === "all"
        ? Math.min(1, Math.max(0.35, allScale))
        : Math.min(1, Math.max(0.62, widthScale));
    const rootCard = layout.cards.find((c) => c.node.isRoot) ?? layout.cards[0];
    const x =
      layout.width * scale <= bw
        ? (bw - layout.width * scale) / 2
        : rootCard
          ? bw / 2 - (rootCard.x + rootCard.w / 2) * scale
          : 16;
    const y = 16;
    setView({ x, y, scale });
  }, [layout]);

  useEffect(() => {
    if (viewMode === "tree" && sessions.length > 0) {
      const id = requestAnimationFrame(() => fitView("comfortable"));
      return () => cancelAnimationFrame(id);
    }
  }, [viewMode, report?.taskId, sessions.length, fitView]);

  // Clear stale selection on task switch
  useEffect(() => {
    setSelectedId(null);
  }, [report?.taskId]);

  const zoom = (factor: number) => {
    setView((v) => {
      const next = Math.min(1.8, Math.max(0.35, v.scale * factor));
      const box = canvasRef.current;
      if (!box) return { ...v, scale: next };
      const cx = box.clientWidth / 2;
      const cy = box.clientHeight / 2;
      return {
        scale: next,
        x: cx - ((cx - v.x) / v.scale) * next,
        y: cy - ((cy - v.y) / v.scale) * next,
      };
    });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    setView((v) => ({
      ...v,
      x: d.vx + e.clientX - d.x,
      y: d.vy + e.clientY - d.y,
    }));
  };
  const onWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) {
      // Allow natural 2D scroll panning with wheel inside the canvas
      setView((v) => ({
        ...v,
        x: v.x - e.deltaX,
        y: v.y - e.deltaY,
      }));
      return;
    }
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.12 : 0.89);
  };

  const selectedNode = useMemo(
    () => (selectedId ? sessions.find((s) => s.id === selectedId) ?? null : null),
    [selectedId, sessions],
  );

  const filteredList = useMemo(() => {
    const base = roleFilter === "all"
      ? [...sessions]
      : sessions.filter((s) => s.role === roleFilter);
    if (sortBy === "cost") {
      base.sort((a, b) => (b.cost - a.cost) || (b.totalTokens - a.totalTokens));
    } else if (sortBy === "tokens") {
      base.sort((a, b) => (b.totalTokens - a.totalTokens) || (b.cost - a.cost));
    } else if (sortBy === "calls") {
      base.sort((a, b) => (b.calls - a.calls) || (b.totalTokens - a.totalTokens));
    }
    return base;
  }, [sessions, roleFilter, sortBy]);

  if (loading && !report) {
    return (
      <div className="vf-empty" role="status">
        <LoaderCircle className="vf-spin" size={24} />
        <p>正在聚合项目会话费用…</p>
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="vf-empty">
        <Coins size={26} />
        <strong>暂时无法读取费用统计</strong>
        <p>{error}</p>
        <button type="button" className="vf-text-button" onClick={onRefresh}>
          <RefreshCw size={13} /> 重试
        </button>
      </div>
    );
  }

  if (!report || sessions.length === 0) {
    return (
      <div className="vf-empty">
        <Coins size={26} />
        <strong>暂无会话费用记录</strong>
        <p>任务启动并产生模型调用后，这里会按对话展示 Token 用量与花费。</p>
      </div>
    );
  }

  const totals = report.totals;
  const useCostBasis = totals.cost > 0;
  const maxCostShare = Math.max(...sessions.map((s) => s.costShare), 0.001);
  const maxTokenShare = Math.max(...sessions.map((s) => s.tokenShare), 0.001);
  const planTotal = Math.max(0, totals.totalCostWithPlan - totals.apiCost);

  return (
    <div className="vf-cost-root">
      {/* Project-level total hero & role distribution */}
      <section className="vf-cost-hero" aria-label="项目总费用">
        <div className="vf-cost-hero-top">
          <div className="vf-cost-total-block">
            <span className="vf-cost-eyebrow">
              <Coins size={12} />
              项目总花费
              {!report.meterAvailable && (
                <em className="vf-cost-warn-pill">未检测到 cost-meter 账本</em>
              )}
              {report.meterAvailable && totals.unpricedSessionCount > 0 && (
                <em
                  className="vf-cost-muted-pill"
                  title="部分对话使用了免费或未配置单价的模型"
                >
                  含 {totals.unpricedSessionCount} 个未定价会话
                </em>
              )}
            </span>
            <div className="vf-cost-total-row">
              <strong className="vf-cost-total-amount">
                {totals.cost > 0
                  ? formatMoney(totals.cost, sym)
                  : report.meterAvailable
                    ? `${sym}0.00`
                    : "—"}
              </strong>
              {planTotal > 0.0001 && (
                <span className="vf-cost-plan-split">
                  API {formatMoney(totals.apiCost, sym)} · Plan{" "}
                  {formatMoney(planTotal, sym)}
                </span>
              )}
            </div>
          </div>

          <div className="vf-cost-kpis">
            <div className="vf-cost-kpi">
              <span>总 Token</span>
              <b>{formatTokens(totals.totalTokens)}</b>
            </div>
            <div className="vf-cost-kpi">
              <span>缓存命中</span>
              <b>{formatPercent(totals.cacheHitRate)}</b>
            </div>
            <div className="vf-cost-kpi">
              <span>对话数</span>
              <b>{totals.sessionCount}</b>
            </div>
            <div className="vf-cost-kpi">
              <span>模型调用</span>
              <b>{totals.calls.toLocaleString("zh-CN")}</b>
            </div>
          </div>

          <div className="vf-cost-toolbar-actions">
            <div className="vf-mode" role="group" aria-label="费用视图切换">
              <button
                type="button"
                aria-label="树状图"
                aria-pressed={viewMode === "tree"}
                className={viewMode === "tree" ? "is-active" : ""}
                onClick={() => setViewMode("tree")}
                title="会话树状图"
              >
                <GitFork size={13} />
              </button>
              <button
                type="button"
                aria-label="明细表"
                aria-pressed={viewMode === "list"}
                className={viewMode === "list" ? "is-active" : ""}
                onClick={() => setViewMode("list")}
                title="会话费用排行"
              >
                <List size={13} />
              </button>
            </div>
            {emptyLeafCount > 0 && (
              <button
                type="button"
                className={`vf-cost-chip-btn ${hideEmpty ? "is-active" : ""}`}
                onClick={() => setHideEmpty((v) => !v)}
                title={hideEmpty ? "已隐藏 0 Token 的空子会话，点击显示全部" : "点击隐藏 0 Token 的空子会话"}
              >
                {hideEmpty ? `已隐藏 ${emptyLeafCount} 个空会话` : `隐藏空会话 (${emptyLeafCount})`}
              </button>
            )}
            {report.byModel.length > 0 && (
              <button
                type="button"
                className={`vf-cost-chip-btn ${modelsOpen ? "is-active" : ""}`}
                onClick={() => setModelsOpen((v) => !v)}
                aria-expanded={modelsOpen}
              >
                <Cpu size={12} />
                模型 ({report.byModel.length})
                {modelsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              </button>
            )}
            <button
              type="button"
              className="vf-icon-button vf-cost-refresh"
              aria-label="刷新费用"
              title="刷新费用统计"
              onClick={onRefresh}
            >
              <RefreshCw size={12} className={loading ? "vf-spin" : ""} />
            </button>
          </div>
        </div>

        {/* Stacked role distribution bar */}
        {report.byRole.length > 0 && (
          <div className="vf-cost-dist">
            <div className="vf-cost-dist-bar" aria-hidden="true">
              {report.byRole.map((r) => {
                const ratio = useCostBasis ? r.costShare : r.tokenShare;
                if (ratio <= 0) return null;
                const meta = ROLE_META[r.role] ?? ROLE_META.subagent;
                return (
                  <span
                    key={r.role}
                    className={`vf-cost-dist-seg tone-${meta.tone}`}
                    style={{ width: `${Math.max(ratio * 100, 1.5)}%` }}
                    title={`${meta.label} (${r.count}): ${formatTokens(r.totalTokens)} · ${formatMoney(r.cost, sym)} (${formatPercent(ratio)})`}
                  />
                );
              })}
            </div>
            <div className="vf-cost-dist-legend">
              {report.byRole.map((r) => {
                const meta = ROLE_META[r.role] ?? ROLE_META.subagent;
                const active = roleFilter === r.role && viewMode === "list";
                return (
                  <button
                    key={r.role}
                    type="button"
                    className={`vf-cost-legend-item ${active ? "is-active" : ""}`}
                    onClick={() => {
                      if (viewMode === "list") {
                        setRoleFilter((cur) => (cur === r.role ? "all" : r.role));
                      } else {
                        setViewMode("list");
                        setRoleFilter(r.role);
                      }
                    }}
                    title="点击筛选该角色的对话明细"
                  >
                    <i className={`tone-${meta.tone}`} />
                    <span>{meta.label}</span>
                    <small>{r.count}</small>
                    <b>
                      {r.cost > 0 ? formatMoney(r.cost, sym) : formatTokens(r.totalTokens)}
                    </b>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Collapsible model breakdown strip */}
        {modelsOpen && report.byModel.length > 0 && (
          <div className="vf-cost-models-strip">
            {report.byModel.map((m) => (
              <div className="vf-cost-model-pill" key={m.key} title={m.key}>
                <span className="vf-cost-model-pill-name">
                  <b>{m.model}</b>
                  {m.provider && <small>{m.provider}</small>}
                </span>
                <span className="vf-cost-model-pill-val">
                  {formatTokens(m.totalTokens)} ·{" "}
                  <strong>{m.priced ? formatMoney(m.cost, sym) : "未定价"}</strong>
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Main body: Tree canvas OR Sortable ranking list */}
      {viewMode === "tree" ? (
        <div
          ref={canvasRef}
          className="vf-cost-canvas"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onWheel={onWheel}
        >
          <div
            className="vf-cost-stage"
            style={{
              width: layout.width,
              height: layout.height,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            }}
          >
            <svg
              className="vf-cost-edges"
              width={layout.width}
              height={layout.height}
              aria-hidden="true"
            >
              {layout.edges.map((edge) => {
                const hot =
                  Boolean(focusId) &&
                  highlightedIds.has(edge.sourceId) &&
                  highlightedIds.has(edge.targetId);
                const dim = Boolean(focusId) && !hot;
                return (
                  <path
                    key={edge.id}
                    d={edge.path}
                    className={`vf-cost-edge tone-${edge.tone}${hot ? " is-hot" : ""}${dim ? " is-dim" : ""}`}
                  />
                );
              })}
            </svg>

            {layout.cards.map(({ node, x, y, w, h }) => {
              const roleInfo = ROLE_META[node.role] ?? ROLE_META.subagent;
              const useNodeCost = useCostBasis && node.priced;
              const share = useNodeCost ? node.costShare : node.tokenShare;
              const denom = useNodeCost ? maxCostShare : maxTokenShare;
              const barPct = Math.min(100, Math.max(share > 0 ? 5 : 0, (share / denom) * 100));
              const isSelected = selectedId === node.id;
              const isDim = Boolean(focusId) && !highlightedIds.has(node.id);
              const primaryModel = node.byModel[0]?.model;
              const durLabel = formatDuration(node.durationMs);
              const footLeft =
                durLabel !== "—" && node.calls > 0
                  ? `${durLabel} · ${node.calls} 步`
                  : durLabel !== "—"
                    ? durLabel
                    : node.calls > 0
                      ? `${node.calls} 步`
                      : "—";
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`vf-cost-card tone-${roleInfo.tone}${node.isRoot ? " is-root" : ""}${isSelected ? " is-selected" : ""}${isDim ? " is-dim" : ""}`}
                  style={{ left: x, top: y, width: w, height: h }}
                  onClick={() =>
                    setSelectedId((cur) => (cur === node.id ? null : node.id))
                  }
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  title={`${node.title}${node.subtitle ? `\n${node.subtitle}` : ""}${primaryModel ? `\n模型: ${primaryModel}` : ""}`}
                >
                  <div className="vf-cost-card-head">
                    <span className={`vf-cost-card-badge tone-${roleInfo.tone}`}>
                      {node.badge}
                    </span>
                    <i
                      className={`vf-cost-status-dot s-${node.live ? "running" : node.status}`}
                      aria-hidden="true"
                    />
                    <span className="vf-cost-card-title">{node.title}</span>
                    {node.isRoot && (
                      <span className="vf-cost-card-tag">主对话</span>
                    )}
                    {!node.isRoot && node.live && (
                      <span className="vf-cost-card-tag is-live">运行中</span>
                    )}
                  </div>

                  <div className="vf-cost-card-metric">
                    <strong>{formatTokens(node.totalTokens)}</strong>
                    {node.priced ? (
                      <>
                        <span className="vf-cost-dot-sep">·</span>
                        <span className="vf-cost-card-money">
                          {formatMoney(node.cost, sym)}
                        </span>
                      </>
                    ) : node.totalTokens > 0 ? (
                      <>
                        <span className="vf-cost-dot-sep">·</span>
                        <span className="vf-cost-card-unpriced">未定价</span>
                      </>
                    ) : null}
                  </div>

                  <div className="vf-cost-card-bar" aria-hidden="true">
                    <span
                      className={`tone-${roleInfo.tone}${!useNodeCost && useCostBasis ? " is-muted-bar" : ""}`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>

                  <div className="vf-cost-card-foot">
                    <span>{footLeft}</span>
                    {share > 0 && (
                      <span
                        className={`vf-cost-card-share tone-${roleInfo.tone}${!useNodeCost && useCostBasis ? " is-token-share" : ""}`}
                        title={useNodeCost ? "占项目总花费比例" : "占项目总 Token 比例"}
                      >
                        {formatPercent(share)}
                        {!useNodeCost && useCostBasis ? " tok" : ""}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="vf-map-hint">拖动平移 · Ctrl+滚轮缩放 · 点击卡片查看明细</div>
          <div className="vf-zoom" aria-label="画布缩放控制">
            <button type="button" aria-label="缩小" onClick={() => zoom(0.86)}>
              <Minus size={13} />
            </button>
            <span>{Math.round(view.scale * 100)}%</span>
            <button type="button" aria-label="放大" onClick={() => zoom(1.16)}>
              <Plus size={13} />
            </button>
            <button type="button" aria-label="适配视图" onClick={() => fitView("all")} title="全局适配">
              <Maximize2 size={13} />
            </button>
            <button
              type="button"
              aria-label="重置视图"
              onClick={() => fitView("comfortable")}
              title="居中复原"
            >
              <Crosshair size={13} />
            </button>
          </div>
        </div>
      ) : (
        <div className="vf-cost-list-wrap">
          <div className="vf-cost-list-controls">
            <div className="vf-cost-filter-pills">
              {[
                { id: "all", label: `全部 (${sessions.length})` },
                ...report.byRole.map((r) => ({
                  id: r.role,
                  label: `${(ROLE_META[r.role] ?? ROLE_META.subagent).label} (${r.count})`,
                })),
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={roleFilter === opt.id ? "is-active" : ""}
                  onClick={() => setRoleFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <select
              className="vf-filter"
              aria-label="排序方式"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              <option value="cost">按花费降序</option>
              <option value="tokens">按 Token 降序</option>
              <option value="calls">按调用次数</option>
              <option value="order">按层级顺序</option>
            </select>
          </div>

          <div className="vf-cost-list">
            {filteredList.map((node) => {
              const roleInfo = ROLE_META[node.role] ?? ROLE_META.subagent;
              const useNodeCost = useCostBasis && node.priced;
              const share = useNodeCost ? node.costShare : node.tokenShare;
              const denom = useNodeCost ? maxCostShare : maxTokenShare;
              const barPct = Math.min(100, Math.max(share > 0 ? 3 : 0, (share / denom) * 100));
              const isSelected = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`vf-cost-list-row${isSelected ? " is-selected" : ""}`}
                  onClick={() =>
                    setSelectedId((cur) => (cur === node.id ? null : node.id))
                  }
                >
                  <span className={`vf-cost-card-badge tone-${roleInfo.tone}`}>
                    {node.badge}
                  </span>
                  <div className="vf-cost-list-main">
                    <div className="vf-cost-list-title">
                      <strong>{node.title}</strong>
                      {node.byModel[0] && (
                        <small className="vf-cost-model-tag">
                          {node.byModel[0].model}
                        </small>
                      )}
                    </div>
                    {node.subtitle && (
                      <div className="vf-cost-list-sub">{node.subtitle}</div>
                    )}
                    <div className="vf-cost-list-bar-row">
                      <span className="vf-cost-list-bar">
                        <i
                          className={`tone-${roleInfo.tone}`}
                          style={{ width: `${barPct}%` }}
                        />
                      </span>
                      <small>
                        {formatDuration(node.durationMs)} · {node.calls} 步 · 缓存{" "}
                        {formatPercent(node.cacheHitRate)}
                      </small>
                    </div>
                  </div>
                  <div className="vf-cost-list-nums">
                    <strong className={node.priced ? "is-money" : "is-unpriced"}>
                      {node.priced ? formatMoney(node.cost, sym) : "未定价"}
                    </strong>
                    <span>
                      {formatTokens(node.totalTokens)} · {formatPercent(share)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedNode && (
        <CostDetailDrawer
          node={selectedNode}
          report={report}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
