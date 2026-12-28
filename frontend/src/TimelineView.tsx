import React, { useMemo, useState } from "react";
import {
  AlertOctagon,
  ArrowDownUp,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  Cpu,
  LoaderCircle,
  RefreshCw,
  Shield,
  Unplug,
} from "lucide-react";
import { formatMoney } from "./CostView";
import type { TaskTimelineReport, TimelineItem } from "./types";

type TimelineFilter = "important" | "all" | "errors" | "findings" | "env_budget";

function formatClock(iso: string) {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return "--:--";
  return new Date(ms).toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatFullTime(iso: string) {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return "—";
  return new Date(ms).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function formatDateHeading(iso: string) {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return "";
  return new Date(ms).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

function formatDurationMs(ms: number | null | undefined) {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return "—";
  const sec = Math.floor(ms / 1000);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function formatTokens(n: number) {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(Math.round(n));
}

const STATUS_LABELS: Record<string, string> = {
  running: "进行中",
  paused: "已暂停",
  paused_model: "模型异常暂停",
  paused_budget: "预算暂停",
  paused_error: "异常暂停",
  paused_env: "环境阻塞",
  done: "已完成",
  cancelled: "已终止",
  idle: "未构建",
  building: "构建中",
  ready: "环境就绪",
  blocked: "环境阻塞",
  failed: "构建失败",
};

export function TimelineView({
  report,
  loading,
  error,
  onRefresh,
  onJumpFinding,
  onJumpIntent,
}: {
  report: TaskTimelineReport | null;
  loading: boolean;
  error: string;
  onRefresh: () => void;
  onJumpFinding?: (findingId: string) => void;
  onJumpIntent?: (intentId: string) => void;
}) {
  const [filter, setFilter] = useState<TimelineFilter>("important");
  const [descending, setDescending] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    if (!report?.items) return [];
    const base = report.items.filter((item) => {
      if (filter === "important") return item.important;
      if (filter === "errors") return item.severity === "error" || item.kind.includes("pause") || item.kind === "recovered_stale_owner";
      if (filter === "findings") return item.category === "finding" || item.category === "review";
      if (filter === "env_budget") return item.category === "environment" || item.category === "budget";
      return true;
    });
    return descending ? [...base].reverse() : base;
  }, [report, filter, descending]);

  const startMs = report?.createdAt ? Date.parse(report.createdAt) : (report?.items[0] ? Date.parse(report.items[0].at) : NaN);

  if (loading && !report) {
    return (
      <div className="vf-empty" role="status">
        <LoaderCircle className="vf-spin" size={24} />
        <p>正在生成任务运行时间线…</p>
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="vf-alert" role="alert">
        <Unplug size={15} />
        <span>
          <b>无法加载时间线</b>
          {error}
        </span>
        <button onClick={onRefresh}>重试</button>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="vf-empty">
        <Clock size={28} />
        <strong>暂无时间线数据</strong>
        <p>选中一个任务后，可在此按时间顺序回溯它的完整运行历程。</p>
      </div>
    );
  }

  // Compute day dividers cleanly
  let lastDate = "";

  return (
    <div className="vf-timeline">
      <div className="vf-tl-summary">
        <div className="vf-tl-stat">
          <span>总历时</span>
          <strong>{formatDurationMs(report.durationMs)}</strong>
        </div>
        <div className="vf-tl-stat">
          <span>关键里程碑</span>
          <strong>
            {report.summary.importantCount}
            <small>共 {report.summary.totalItems} 项</small>
          </strong>
        </div>
        <div className={`vf-tl-stat${report.summary.errorCount > 0 ? " is-danger" : ""}`}>
          <span>异常 / 暂停</span>
          <strong>
            {report.summary.errorCount} / {report.summary.pauseCount}
          </strong>
        </div>
        <div className="vf-tl-stat">
          <span>累计费用</span>
          <strong>
            {report.summary.totalCost != null && report.summary.totalCost > 0
              ? formatMoney(report.summary.totalCost, report.symbol)
              : `${formatTokens(report.summary.totalTokens)} tok`}
          </strong>
        </div>
      </div>

      <div className="vf-tl-toolbar">
        <div className="vf-tl-filters" role="group" aria-label="时间线筛选">
          {(
            [
              { id: "important", label: `关键脉络 (${report.summary.importantCount})` },
              { id: "all", label: `全部 (${report.summary.totalItems})` },
              { id: "errors", label: `异常与暂停 (${report.summary.errorCount + report.summary.pauseCount})` },
              { id: "findings", label: "发现与审核" },
              { id: "env_budget", label: "环境与预算" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={filter === opt.id ? "is-active" : ""}
              onClick={() => setFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="vf-tl-controls">
          <button
            type="button"
            className="vf-tl-ctrl-btn"
            title={descending ? "当前为倒序，点击切换为正序" : "当前为正序，点击切换为倒序"}
            onClick={() => setDescending((v) => !v)}
          >
            <ArrowDownUp size={12} />
            {descending ? "最新在前" : "按时间正序"}
          </button>
          <button
            type="button"
            className="vf-tl-ctrl-btn"
            aria-label="刷新时间线"
            onClick={onRefresh}
          >
            <RefreshCw size={12} className={loading ? "vf-spin" : ""} />
          </button>
        </div>
      </div>

      {error && (
        <div className="vf-alert" role="alert">
          <Unplug size={14} />
          <span>
            <b>刷新时间线失败</b>
            {error}
          </span>
        </div>
      )}

      {!visibleItems.length ? (
        <div className="vf-empty">
          <Clock size={26} />
          <strong>当前筛选下暂无事件</strong>
          <p>切换到「全部」可查看包括意图派发、结算在内的完整执行记录。</p>
        </div>
      ) : (
        <ol className="vf-tl-list" aria-label="任务运行时间线">
          {visibleItems.map((item: TimelineItem) => {
            const day = formatDateHeading(item.at);
            const showDate = day && day !== lastDate;
            if (day) lastDate = day;
            const expanded = selectedId === item.id;
            const itemMs = Date.parse(item.at);
            const offsetMs = !Number.isNaN(startMs) && !Number.isNaN(itemMs)
              ? Math.max(0, itemMs - startMs)
              : null;

            return (
              <React.Fragment key={item.id}>
                {showDate && (
                  <li className="vf-tl-day-divider" aria-hidden="true">
                    <span>{day}</span>
                  </li>
                )}
                <li className={`vf-tl-item sev-${item.severity}${expanded ? " is-expanded" : ""}`}>
                  <button
                    type="button"
                    className="vf-tl-row"
                    aria-expanded={expanded}
                    onClick={() => setSelectedId((cur) => (cur === item.id ? null : item.id))}
                  >
                    <time className="vf-tl-clock" dateTime={item.at} title={formatFullTime(item.at)}>
                      {formatClock(item.at)}
                    </time>
                    <span className="vf-tl-rail" aria-hidden="true">
                      <i className={`vf-tl-dot sev-${item.severity}`} />
                    </span>
                    <span className="vf-tl-main">
                      <span className="vf-tl-title-row">
                        <strong>{item.title}</strong>
                        <span className="vf-tl-chips">
                          {item.error && (
                            <span className="vf-tl-chip is-error">
                              <AlertOctagon size={10} /> 异常
                            </span>
                          )}
                          {item.cost.cumulativeCost != null ? (
                            <span className="vf-tl-chip is-cost" title="累计费用与本阶段增量">
                              <Coins size={10} />
                              {formatMoney(item.cost.cumulativeCost, item.cost.symbol)}
                              {item.cost.deltaCost != null && item.cost.deltaCost > 0.0001
                                ? ` (+${formatMoney(item.cost.deltaCost, item.cost.symbol)})`
                                : ""}
                            </span>
                          ) : item.cost.deltaTokens > 0 ? (
                            <span className="vf-tl-chip is-tokens">
                              +{formatTokens(item.cost.deltaTokens)} tok
                            </span>
                          ) : null}
                        </span>
                      </span>
                      {item.summary && <span className="vf-tl-summary-text">{item.summary}</span>}
                    </span>
                    <span className="vf-tl-chevron">
                      {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                    </span>
                  </button>

                  {expanded && (
                    <div className="vf-tl-detail">
                      <div className="vf-tl-detail-meta">
                        <span>
                          <Clock size={11} /> {formatFullTime(item.at)}
                        </span>
                        {offsetMs !== null && <span>距启动 +{formatDurationMs(offsetMs)}</span>}
                        <span>事件 #{item.seq}</span>
                      </div>

                      {item.error && (
                        <div className="vf-tl-error-box" role="alert">
                          <b>错误与阻塞详情</b>
                          <pre>{item.error}</pre>
                        </div>
                      )}

                      <div className="vf-tl-snapshot-grid">
                        <div>
                          <span>当时任务状态</span>
                          <b>{STATUS_LABELS[item.snapshot.status] ?? item.snapshot.status}</b>
                        </div>
                        <div>
                          <span>环境状态</span>
                          <b>{STATUS_LABELS[item.snapshot.envStatus] ?? item.snapshot.envStatus}</b>
                        </div>
                        <div>
                          <span>意图进度</span>
                          <b>
                            {item.snapshot.intentsDone} / {item.snapshot.intentsTotal} 完成
                            {item.snapshot.intentsRunning > 0 ? ` (${item.snapshot.intentsRunning} 进行中)` : ""}
                          </b>
                        </div>
                        <div>
                          <span>漏洞发现</span>
                          <b>
                            {item.snapshot.findingsTotal} 条（{item.snapshot.verifiedTotal} 已复核）
                          </b>
                        </div>
                        <div>
                          <span>工具 / 模型调用</span>
                          <b>
                            <Cpu size={10} /> {item.snapshot.toolCalls} 次 / {item.snapshot.modelCalls} 次
                          </b>
                        </div>
                        <div>
                          <span>费用变化</span>
                          <b>
                            {item.cost.cumulativeCost != null
                              ? `${formatMoney(item.cost.cumulativeCost, item.cost.symbol)}（本段 +${formatMoney(item.cost.deltaCost ?? 0, item.cost.symbol)}）`
                              : `累计 ${formatTokens(item.cost.cumulativeTokens)} tok（本段 +${formatTokens(item.cost.deltaTokens)}）`}
                          </b>
                        </div>
                      </div>

                      <div className="vf-tl-detail-actions">
                        {item.refs?.findingId && onJumpFinding && (
                          <button
                            type="button"
                            className="vf-text-button"
                            onClick={() => onJumpFinding(item.refs!.findingId!)}
                          >
                            <Shield size={12} /> 查看对应漏洞发现 <ArrowUpRight size={12} />
                          </button>
                        )}
                        {item.refs?.intentId && onJumpIntent && (
                          <button
                            type="button"
                            className="vf-text-button"
                            onClick={() => onJumpIntent(item.refs!.intentId!)}
                          >
                            在意图链中查看 <ArrowUpRight size={12} />
                          </button>
                        )}
                      </div>

                      {item.detail != null && (
                        <details className="vf-tl-raw">
                          <summary>查看原始事件数据</summary>
                          <pre>{JSON.stringify(item.detail, null, 2)}</pre>
                        </details>
                      )}
                    </div>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      )}
    </div>
  );
}
