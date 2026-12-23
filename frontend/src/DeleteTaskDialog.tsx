import React, { useEffect, useId, useRef } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import type { TaskSummary } from "./types";

export function DeleteTaskDialog({ task, demo, busy, error, onConfirm, onClose }: {
  task: TaskSummary; demo: boolean; busy: boolean; error: string; onConfirm: () => void; onClose: () => void;
}) {
  const title = useId(), description = useId();
  const panel = useRef<HTMLDivElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    cancel.current?.focus();
    return () => { if (previous?.isConnected) previous.focus(); };
  }, []);
  return <div className="vf-dialog-backdrop" onClick={event => { if (event.target === event.currentTarget && !busy) onClose(); }}>
    <div ref={panel} className="vf-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby={title} aria-describedby={description}
      aria-busy={busy} onKeyDown={event => {
        if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); if (!busy) onClose(); }
        if (event.key === "Tab") {
          const buttons = [...(panel.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])];
          if (!buttons.length) { event.preventDefault(); return; }
          const first = buttons[0], last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }}>
      <h3 id={title}>移入回收站？</h3>
      <p className="vf-delete-task-name">{task.title || task.goal || "未命名任务"}</p>
      <p id={description}>{demo ? "只移除演示记录，不更改磁盘文件。" : "将终止该任务及其关联会话，并从列表移除。整个任务目录会移入原存储位置的 .trash，文件仍占用磁盘空间。外部工作区和会话历史会保留。"}</p>
      {error && <p className="vf-delete-error" role="alert">{error}</p>}
      <div className="vf-dialog-actions">
        <button ref={cancel} disabled={busy} onClick={onClose}>取消</button>
        <button className="vf-danger-button" disabled={busy} onClick={onConfirm}>
          {busy ? <LoaderCircle size={13} className="vf-spin" /> : <Trash2 size={13} />}{busy ? "正在移入…" : error ? "重试移入" : "移入回收站"}
        </button>
      </div>
    </div>
  </div>;
}
