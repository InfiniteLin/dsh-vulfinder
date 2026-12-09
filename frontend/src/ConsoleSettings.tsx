import React, { useEffect, useRef, useState } from "react";
import { CheckCheck, Cpu, FolderOpen, Layers3, Settings2, ShieldCheck, SquareActivity, Copy, X } from "lucide-react";
import { StorageSettingsPanel } from "./StorageSettingsPanel";
import { WorkerSettingsPanel } from "./WorkerSettingsPanel";
import { RoleModelSettingsPanel } from "./RoleModelSettingsPanel";
import { VerifyThresholdSettingsPanel, formatVerifyThreshold } from "./VerifyThresholdSettingsPanel";
import type { DataSource, Snapshot } from "./types";

const tabs = [
  { key: "storage", label: "存储", Icon: FolderOpen },
  { key: "workers", label: "并发", Icon: Layers3 },
  { key: "models", label: "模型", Icon: Cpu },
  { key: "verify", label: "复核", Icon: ShieldCheck },
  { key: "task", label: "任务", Icon: SquareActivity },
] as const;

function TaskInfo({ task }: { task: Snapshot | null }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!task) return <p className="vf-settings-hint">选中任务后可查看运行数据和复制快照。</p>;
  const stats = [
    ["Worker 上限", task.workerLimit === null ? "不设上限" : task.workerLimit ?? "—"],
    ["复核阈值", formatVerifyThreshold(task.verifyMinScore)],
    ["排队 Worker", task.workerQueueDepth ?? 0],
    ["模型调用", task.usage?.calls ?? 0],
    ["工具调用", Number(task.stats?.toolCalls ?? 0)],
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
      <dl className="vf-settings-values">
        {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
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

export function ConsoleSettings({ id, source, taskId, task, onSaved, onClose }: {
  id: string;
  source: DataSource;
  taskId: string;
  task: Snapshot | null;
  onSaved: () => void;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState(0);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => { tabButtons.current[0]?.focus(); }, []);
  useEffect(() => { content.current?.scrollTo(0, 0); }, [selected]);

  function navigate(event: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabButtons.current[next]?.focus();
  }

  const panels = [
    <StorageSettingsPanel source={source} artifactDir={task?.artifactDir} onSaved={onSaved} />,
    <WorkerSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <RoleModelSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <VerifyThresholdSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <TaskInfo key={taskId} task={task} />,
  ];

  return (
    <section className="vf-settings" id={id} aria-labelledby={`${id}-title`}
      onKeyDown={event => {
        if (event.key !== "Escape" || event.defaultPrevented) return;
        event.stopPropagation();
        onClose();
      }}>
      <header className="vf-settings-header">
        <span className="vf-settings-icon"><Settings2 size={16} /></span>
        <h2 id={`${id}-title`}>控制台设置</h2>
        <button type="button" className="vf-icon-button" aria-label="关闭设置" onClick={onClose}><X size={16} /></button>
      </header>
      <div className="vf-settings-tabs" role="tablist" aria-label="设置分类">
        {tabs.map(({ key, label, Icon }, index) => (
          <button key={key} type="button" role="tab" id={`${id}-tab-${key}`} aria-controls={`${id}-panel-${key}`}
            aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
            ref={button => { tabButtons.current[index] = button; }}
            onClick={() => setSelected(index)} onKeyDown={event => navigate(event, index)}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>
      <div className="vf-settings-content" ref={content}>
        {tabs.map(({ key }, index) => (
          <div key={key} role="tabpanel" className="vf-settings-pane" id={`${id}-panel-${key}`}
            aria-labelledby={`${id}-tab-${key}`} hidden={selected !== index}>
            {panels[index]}
          </div>
        ))}
      </div>
    </section>
  );
}
