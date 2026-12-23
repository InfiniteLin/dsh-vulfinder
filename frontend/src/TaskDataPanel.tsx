import React, { useEffect, useState } from "react";
import { CheckCheck, Copy } from "lucide-react";
import { countOrNull, duration } from "./usage";
import { formatVerifyThreshold } from "./VerifyThresholdSettingsPanel";
import { formatColdDebounce, formatExploreSteps } from "./RuntimePolicySettingsPanel";
import type { Snapshot } from "./types";

function TimeBudget({ task }: { task: Snapshot }) {
  const budget = task.timeBudget;
  const limit = countOrNull(budget?.maxSeconds);
  const elapsed = countOrNull(budget?.elapsedSeconds);
  const paused = task.status === "paused_budget";
  if (!budget) {
    return <p className="vf-settings-hint">{paused ? "已因预算暂停。" : ""}当前快照没有本轮计时信息。</p>;
  }
  const percent = limit && elapsed !== null ? Math.floor(elapsed / limit * 100) : null;
  return (
    <div className="vf-budget" data-warning={paused || limit === null || (percent ?? 0) >= 80}>
      <div className="vf-settings-section-head">
        <h3>本轮时间预算</h3>
        <strong>{paused ? "预算暂停" : budget.maxSeconds === null ? "未设置上限" : percent !== null ? percent + "%" : "—"}</strong>
      </div>
      {percent !== null && <progress aria-label="时间预算使用率" max={100} value={Math.min(100, percent)} />}
      <div className="vf-budget-time">
        {elapsed !== null && <span>已用 {duration(elapsed)}</span>}
        {limit !== null && <span>上限 {duration(limit)}</span>}
      </div>
      <p className="vf-settings-hint">
        {paused ? "任务已暂停，等待人工决定。" : budget.maxSeconds === null
          ? "此轮没有时间上限，请留意资源消耗。"
          : "计时从本轮启动开始。达到上限后，系统在预算检查时暂停。"}
      </p>
    </div>
  );
}

export function TaskDataPanel({ task }: { task: Snapshot | null }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!task) return <p className="vf-settings-hint">选中任务后可查看运行数据和复制快照。</p>;
  const display = (value: unknown) => countOrNull(value)?.toLocaleString("zh-CN") ?? "—";
  const stats = [
    ["Worker 上限", task.workerLimit === null ? "不设上限" : task.workerLimit ?? "—"],
    ["复核阈值", formatVerifyThreshold(task.verifyMinScore)],
    ["单意图步数", formatExploreSteps(task.runtimePolicy)],
    ["冷分支折叠", formatColdDebounce(task.runtimePolicy)],
    ["排队 Worker", task.workerQueueDepth ?? 0],
    ["模型调用", display(task.usage?.calls)],
    ["工具调用", display(task.stats?.toolCalls)],
    ["输入 Token", display(task.usage?.inputTokens)],
    ["输出 Token", display(task.usage?.outputTokens)],
    ["费用", "未知"],
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(task, null, 2));
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError("复制失败，请检查浏览器剪贴板权限。");
    }
  };
  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head"><h3>任务信息</h3></div>
      <div className="vf-settings-task-id"><span>任务 ID</span><code title={task.taskId}>{task.taskId}</code></div>
      <TimeBudget task={task} />
      <dl className="vf-settings-values">
        {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <p className="vf-settings-hint">用量为宿主上报的累计值，费用以账单为准。</p>
      <div className="vf-settings-actions">
        <button type="button" className="vf-settings-button" onClick={copy}>
          {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
          {copied ? "已复制快照" : "复制任务快照"}
        </button>
      </div>
      {error && <p className="vf-settings-error" role="alert">{error}</p>}
    </div>
  );
}
