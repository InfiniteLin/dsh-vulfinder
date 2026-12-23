import React, { useState } from "react";
import { countOrNull, duration } from "./usage";
import type { Snapshot } from "./types";

export function TaskOverview({ task }: { task: Snapshot }) {
  const [open, setOpen] = useState(false);
  const limit = countOrNull(task.timeBudget?.maxSeconds);
  const created = Date.parse(task.createdAt ?? "");
  const scope = task.scope;
  const empty = !scope || (Array.isArray(scope) && !scope.length);
  return (
    <details className="vf-task-overview" onToggle={e => setOpen(e.currentTarget.open)}>
      <summary>
        授权与存储
        {task.status === "paused_budget" ? <strong>预算暂停</strong>
          : task.timeBudget?.maxSeconds === null ? <strong>本轮未限时</strong>
          : limit !== null && <span>本轮上限 {duration(limit)}</span>}
      </summary>
      {open && (
        <dl className="vf-settings-paths">
          <div><dt>记录的授权范围</dt><dd>
            {empty ? "当前记录未提供范围，请先核对授权。" : <code>{typeof scope === "string" ? scope : JSON.stringify(scope)}</code>}
          </dd></div>
          {task.constraints?.length ? <div><dt>限制条件</dt><dd>{task.constraints.join(" · ")}</dd></div> : null}
          <div><dt>创建时间</dt><dd>{Number.isNaN(created) ? "未知" : new Date(created).toLocaleString("zh-CN")}</dd></div>
          <div><dt>数据位置</dt><dd><code>{task.artifactDir || "未提供"}</code></dd></div>
          {task.reason && task.status !== "running" && <div><dt>暂停或结束原因</dt><dd>{task.reason}</dd></div>}
        </dl>
      )}
    </details>
  );
}
