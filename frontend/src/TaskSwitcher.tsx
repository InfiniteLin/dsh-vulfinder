import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Lock, Search, Trash2, Upload, X } from "lucide-react";
import type { TaskSummary } from "./types";

function displayTitle(task?: TaskSummary) {
  if (!task) return "";
  const explicit = task.title?.replace(/\s+/g, " ").trim();
  if (explicit) return explicit;
  const cleanGoal = (task.goal || "").replace(/\s+/g, " ").trim();
  if (!cleanGoal) return "未命名任务";
  const firstClause = cleanGoal.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim() || cleanGoal;
  const candidate = firstClause.length >= 6 ? firstClause : cleanGoal;
  return candidate.length <= 32 ? candidate : `${candidate.slice(0, 31).trimEnd()}…`;
}

function updatedAt(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return "";
  return new Date(value).toLocaleString("zh-CN", {
    month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  });
}

export function TaskSwitcher({ tasks, taskId, onChange, onDelete, onOpenImport, renderStatus, disabled = false }: {
  tasks: TaskSummary[];
  taskId: string;
  onChange: (id: string) => void;
  onDelete: (task: TaskSummary) => void;
  onOpenImport?: () => void;
  renderStatus: (status: string) => React.ReactNode;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const selected = tasks.find((task) => task.taskId === taskId);
  const filtered = tasks.filter((task) =>
    `${task.title ?? ""} ${task.goal} ${task.taskId}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const close = () => { setOpen(false); trigger.current?.focus(); };
  useEffect(() => {
    if (!open) return;
    setQuery("");
    search.current?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => { setOpen(false); }, [taskId, disabled]);

  return (
    <div className="vf-task-switcher" ref={root} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button ref={trigger} className="vf-task-trigger" aria-label="切换审计任务"
        aria-haspopup="dialog" aria-expanded={open} aria-controls={id}
        disabled={disabled || !tasks.length} title={selected?.goal}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault(); setOpen(true);
          }
        }}>
        <span className="vf-task-title">{displayTitle(selected) || (tasks.length ? "选择任务" : "暂无任务")}</span>
        {selected?.archived && (
          <span className="vf-archive-pill" title="归档只读任务">
            <Lock size={10} /> 只读
          </span>
        )}
        {selected && renderStatus(selected.status)}
        <ChevronDown size={14} className={open ? "is-open" : ""} />
      </button>
      {open && (
        <div className="vf-task-popover" role="dialog" aria-label="切换审计任务" id={id}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(); return; }
            const options = [...(list.current?.querySelectorAll<HTMLButtonElement>(".vf-task-option") ?? [])];
            if (!options.length) return;
            const index = options.indexOf(document.activeElement as HTMLButtonElement);
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const next = index < 0
                ? (event.key === "ArrowDown" ? 0 : options.length - 1)
                : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
              options[next].focus();
            } else if (index >= 0 && (event.key === "Home" || event.key === "End")) {
              event.preventDefault(); options[event.key === "Home" ? 0 : options.length - 1].focus();
            }
          }}>
          <div className="vf-task-search">
            <Search size={14} />
            <input ref={search} aria-label="搜索任务" placeholder="搜索任务名称或 ID" value={query}
              onChange={(event) => setQuery(event.target.value)} />
            {query && <button aria-label="清除任务搜索" onClick={() => { setQuery(""); search.current?.focus(); }}><X size={13} /></button>}
            <span>{filtered.length} / {tasks.length}</span>
          </div>
          <div ref={list} className="vf-task-options" aria-label="审计任务列表">
            {filtered.map((task) => (
              <div key={task.taskId} className={`vf-task-row ${task.taskId === taskId ? "is-selected" : ""}`}>
              <button className={`vf-task-option ${task.taskId === taskId ? "is-selected" : ""}`}
                data-task-id={task.taskId} aria-current={task.taskId === taskId ? "true" : undefined}
                title={task.goal} onClick={() => { onChange(task.taskId); close(); }}>
                <span className="vf-task-option-heading">
                  <span>{displayTitle(task)}</span>
                  {task.taskId === taskId && <Check size={14} aria-label="当前任务" />}
                </span>
                <span className="vf-task-option-meta">
                  {renderStatus(task.status)}
                  {task.archived && (
                    <span className="vf-archive-pill">
                      <Lock size={9} /> 归档只读
                    </span>
                  )}
                  <code title={task.taskId}>{task.taskId}</code>
                  {updatedAt(task.updatedAt) && <time dateTime={task.updatedAt}>{updatedAt(task.updatedAt)}</time>}
                </span>
              </button>
              <button className="vf-task-delete" aria-label={`移入回收站 ${displayTitle(task)}`} title="移入回收站，文件仍会保留"
                onClick={() => { close(); onDelete(task); }}><Trash2 size={14} /></button>
              </div>
            ))}
            {!filtered.length && <div className="vf-task-no-results" role="status">没有匹配的任务，试试其他名称或 ID</div>}
          </div>
          {onOpenImport && (
            <div className="vf-task-popover-footer">
              <button
                type="button"
                className="vf-text-button"
                onClick={() => { close(); onOpenImport(); }}
              >
                <Upload size={12} /> 导入历史任务 (ZIP)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
