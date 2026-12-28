import React, { useEffect, useRef, useState } from "react";
import { Archive, Cpu, FolderOpen, Layers3, PanelTop, Settings2, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { PlacementSettingsPanel } from "./PlacementSettingsPanel";
import { StorageSettingsPanel } from "./StorageSettingsPanel";
import { WorkerSettingsPanel } from "./WorkerSettingsPanel";
import { RoleModelSettingsPanel } from "./RoleModelSettingsPanel";
import { VerifyThresholdSettingsPanel } from "./VerifyThresholdSettingsPanel";
import { RuntimePolicySettingsPanel } from "./RuntimePolicySettingsPanel";
import { TaskDataPanel } from "./TaskDataPanel";
import type { DataSource, Snapshot } from "./types";

const tabs = [
  { key: "display", label: "显示", Icon: PanelTop },
  { key: "storage", label: "存储", Icon: FolderOpen },
  { key: "workers", label: "并发", Icon: Layers3 },
  { key: "models", label: "模型", Icon: Cpu },
  { key: "verify", label: "复核", Icon: ShieldCheck },
  { key: "policy", label: "策略", Icon: SlidersHorizontal },
  { key: "task", label: "归档", Icon: Archive },
] as const;

export type SettingsTabKey = (typeof tabs)[number]["key"];

export function ConsoleSettings({ id, source, taskId, task, initialTab = "display", onImported, onSaved, onClose }: {
  id: string;
  source: DataSource;
  taskId: string;
  task: Snapshot | null;
  initialTab?: SettingsTabKey;
  onImported?: (taskId: string) => void;
  onSaved: () => void;
  onClose: () => void;
}) {
  const initialIndex = Math.max(0, tabs.findIndex((t) => t.key === initialTab));
  const [selected, setSelected] = useState(initialIndex);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const idx = tabs.findIndex((t) => t.key === initialTab);
    if (idx >= 0) setSelected(idx);
  }, [initialTab]);
  useEffect(() => { tabButtons.current[selected]?.focus(); }, []);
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
    <PlacementSettingsPanel source={source} onSaved={onSaved} />,
    <StorageSettingsPanel source={source} artifactDir={task?.artifactDir} onSaved={onSaved} />,
    <WorkerSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <RoleModelSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <VerifyThresholdSettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    <RuntimePolicySettingsPanel key={taskId} source={source} taskId={taskId} task={task} onSaved={onSaved} />,
    tabs[selected].key === "task" && <TaskDataPanel key={taskId} source={source} task={task} onSaved={onSaved} onImported={onImported} />,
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
