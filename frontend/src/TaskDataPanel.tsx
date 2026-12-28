import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Archive,
  CheckCheck,
  CheckCircle2,
  Copy,
  Download,
  FileArchive,
  LoaderCircle,
  Lock,
  ShieldCheck,
  Unlock,
  Upload,
  XCircle,
} from "lucide-react";
import { countOrNull, duration } from "./usage";
import { formatVerifyThreshold } from "./VerifyThresholdSettingsPanel";
import { formatColdDebounce, formatExploreSteps } from "./RuntimePolicySettingsPanel";
import type { ArchiveImportResult, ArchiveIntegrityReport, DataSource, Snapshot } from "./types";

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx += 1;
  }
  return `${val >= 100 || idx === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}

function TimeBudget({ task }: { task: Snapshot }) {
  const budget = task.timeBudget;
  const limit = countOrNull(budget?.maxSeconds);
  const elapsed = countOrNull(budget?.elapsedSeconds);
  const paused = task.status === "paused_budget";
  if (!budget) {
    return <p className="vf-settings-hint">{paused ? "已因预算暂停。" : ""}当前快照没有本轮计时信息。</p>;
  }
  const percent = limit && elapsed !== null ? Math.floor((elapsed / limit) * 100) : null;
  return (
    <div className="vf-budget" data-warning={paused || limit === null || (percent ?? 0) >= 80}>
      <div className="vf-settings-section-head">
        <h3>本轮时间预算</h3>
        <strong>
          {paused
            ? "预算暂停"
            : budget.maxSeconds === null
              ? "未设置上限"
              : percent !== null
                ? percent + "%"
                : "—"}
        </strong>
      </div>
      {percent !== null && (
        <progress aria-label="时间预算使用率" max={100} value={Math.min(100, percent)} />
      )}
      <div className="vf-budget-time">
        {elapsed !== null && <span>已用 {duration(elapsed)}</span>}
        {limit !== null && <span>上限 {duration(limit)}</span>}
      </div>
      <p className="vf-settings-hint">
        {paused
          ? "任务已暂停，等待人工决定。"
          : budget.maxSeconds === null
            ? "此轮没有时间上限，请留意资源消耗。"
            : "计时从本轮启动开始。达到上限后，系统在预算检查时暂停。"}
      </p>
    </div>
  );
}

export function TaskDataPanel({
  source,
  task,
  onSaved,
  onImported,
}: {
  source: DataSource;
  task: Snapshot | null;
  onSaved: () => void;
  onImported?: (taskId: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [exportMode, setExportMode] = useState<"full" | "reports">("full");
  const [checking, setChecking] = useState(false);
  const [integrity, setIntegrity] = useState<ArchiveIntegrityReport | null>(null);
  const [exporting, setExporting] = useState(false);
  const [archiveBusy, setArchiveBusy] = useState(false);
  const [archiveMsg, setArchiveMsg] = useState("");

  // Import state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importReadOnly, setImportReadOnly] = useState(true);
  const [renameOnConflict, setRenameOnConflict] = useState(true);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<ArchiveImportResult | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    setIntegrity(null);
    setArchiveMsg("");
    setError("");
  }, [task?.taskId, exportMode]);

  const display = (value: unknown) => countOrNull(value)?.toLocaleString("zh-CN") ?? "—";
  const stats = task
    ? [
        ["Worker 上限", task.workerLimit === null ? "不设上限" : task.workerLimit ?? "—"],
        ["复核阈值", formatVerifyThreshold(task.verifyMinScore)],
        ["单意图步数", formatExploreSteps(task.runtimePolicy)],
        ["冷分支折叠", formatColdDebounce(task.runtimePolicy)],
        ["排队 Worker", task.workerQueueDepth ?? 0],
        ["模型调用", display(task.usage?.calls)],
        ["工具调用", display(task.stats?.toolCalls)],
        ["输入 Token", display(task.usage?.inputTokens)],
        ["输出 Token", display(task.usage?.outputTokens)],
      ]
    : [];

  const copy = async () => {
    if (!task) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(task, null, 2));
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError("复制失败，请检查浏览器剪贴板权限。");
    }
  };

  const runIntegrityCheck = async () => {
    if (!task || typeof source.checkArchive !== "function") return null;
    setChecking(true);
    setError("");
    try {
      const report = await source.checkArchive(task.taskId, exportMode);
      setIntegrity(report);
      return report;
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setChecking(false);
    }
  };

  const triggerExport = async () => {
    if (!task || exporting) return;
    setExporting(true);
    setError("");
    setArchiveMsg("");
    try {
      let report = integrity;
      if (!report || report.taskId !== task.taskId || report.mode !== exportMode) {
        report = await runIntegrityCheck();
      }
      if (report && !report.ok) {
        setError("完整性检查发现严重缺失项，请先查看下方检查结果后再决定是否处理。");
        return;
      }
      if (source.kind === "demo" || typeof source.exportArchiveUrl !== "function") {
        setArchiveMsg("演示模式已完成完整性检查（仅实时控制台支持下载真实 ZIP 文件）。");
        return;
      }
      const url = source.exportArchiveUrl(task.taskId, exportMode);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${task.taskId}-${exportMode}.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setArchiveMsg(
        exportMode === "full"
          ? "已开始下载完整任务 ZIP 归档（含事件日志、图谱、报告与费用快照）。"
          : "已开始下载仅报告 ZIP 归档（含汇总 Markdown、漏洞与验证报告）。",
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setExporting(false);
    }
  };

  const toggleArchive = async () => {
    if (!task || archiveBusy || typeof source.setTaskArchived !== "function") return;
    setArchiveBusy(true);
    setError("");
    setArchiveMsg("");
    try {
      const next = !task.archived;
      await source.setTaskArchived(task.taskId, next);
      setArchiveMsg(next ? "任务已设为归档只读模式。" : "已解除归档只读保护。");
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setArchiveBusy(false);
    }
  };

  const handleImport = async () => {
    if (!selectedFile || importing || typeof source.importArchive !== "function") return;
    setImporting(true);
    setError("");
    setImportResult(null);
    try {
      const res = await source.importArchive(selectedFile, {
        readOnly: importReadOnly,
        conflict: renameOnConflict ? "rename" : "reject",
      });
      setImportResult(res);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="vf-settings-form">
      {task ? (
        <>
          <div className="vf-settings-section-head">
            <h3>任务信息与归档保护</h3>
            {task.archived && (
              <span className="vf-archive-pill">
                <Lock size={11} /> 归档只读
              </span>
            )}
          </div>
          <div className="vf-settings-task-id">
            <span>任务 ID</span>
            <code title={task.taskId}>{task.taskId}</code>
          </div>

          <div className="vf-archive-card">
            <div className="vf-archive-card-head">
              <div>
                <strong>{task.archived ? "当前为归档只读模式" : "当前为可编辑任务"}</strong>
                <p className="vf-settings-hint">
                  {task.archived
                    ? `仅支持只读浏览、查看报告与导出${task.archiveMeta?.source === "imported" ? "（来自 ZIP 导入）" : ""}。`
                    : "归档后将锁定状态与审核记录，防止误操作修改实验数据。"}
                </p>
              </div>
              <button
                type="button"
                className="vf-settings-button"
                disabled={archiveBusy || (!task.archived && task.status === "running")}
                title={!task.archived && task.status === "running" ? "请先暂停或等待运行结束后再归档" : undefined}
                onClick={() => void toggleArchive()}
              >
                {archiveBusy ? (
                  <LoaderCircle size={13} className="vf-spin" />
                ) : task.archived ? (
                  <Unlock size={13} />
                ) : (
                  <Lock size={13} />
                )}
                {task.archived ? "解除归档" : "设为归档只读"}
              </button>
            </div>
          </div>

          <div className="vf-archive-card">
            <div className="vf-settings-section-head">
              <h3>
                <FileArchive size={13} /> 导出任务归档 (ZIP)
              </h3>
            </div>
            <div className="vf-archive-modes" role="radiogroup" aria-label="导出内容范围">
              <label className={exportMode === "full" ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="vf-export-mode"
                  checked={exportMode === "full"}
                  onChange={() => setExportMode("full")}
                />
                <span>
                  <b>完整任务数据</b>
                  <small>包含 state.json、events.jsonl、报告、证据与费用快照，可跨机重新导入</small>
                </span>
              </label>
              <label className={exportMode === "reports" ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="vf-export-mode"
                  checked={exportMode === "reports"}
                  onChange={() => setExportMode("reports")}
                />
                <span>
                  <b>仅导出报告</b>
                  <small>仅包含 SUMMARY.md、漏洞/验证报告 Markdown、人工审核与时间线</small>
                </span>
              </label>
            </div>

            <div className="vf-settings-actions">
              <button
                type="button"
                className="vf-settings-button"
                disabled={checking || exporting}
                onClick={() => void runIntegrityCheck()}
              >
                {checking ? <LoaderCircle size={13} className="vf-spin" /> : <ShieldCheck size={13} />}
                {checking ? "检查中…" : "导出前完整性检查"}
              </button>
              <button
                type="button"
                className="vf-settings-button is-primary"
                disabled={checking || exporting}
                onClick={() => void triggerExport()}
              >
                {exporting ? <LoaderCircle size={13} className="vf-spin" /> : <Download size={13} />}
                {exporting ? "正在打包…" : exportMode === "full" ? "导出完整 ZIP" : "导出报告 ZIP"}
              </button>
            </div>

            {integrity && (
              <div className={`vf-integrity-box ${integrity.ok ? "is-ok" : "is-fail"}`}>
                <div className="vf-integrity-head">
                  <strong>
                    {integrity.ok ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {integrity.ok ? "完整性检查通过" : "完整性检查存在错误"}
                  </strong>
                  <span>
                    约 {integrity.summary.fileCount} 个文件 · {formatBytes(integrity.summary.totalBytes)}
                  </span>
                </div>
                <ul className="vf-integrity-list">
                  {integrity.checks.map((c) => (
                    <li key={c.key} className={`st-${c.status}`}>
                      <span>
                        {c.status === "pass" ? (
                          <CheckCircle2 size={11} />
                        ) : c.status === "warn" ? (
                          <AlertTriangle size={11} />
                        ) : (
                          <XCircle size={11} />
                        )}
                        {c.label}
                      </span>
                      <small>{c.detail}</small>
                    </li>
                  ))}
                </ul>
                {integrity.warnings.length > 0 && (
                  <p className="vf-settings-hint">{integrity.warnings.join(" ")}</p>
                )}
              </div>
            )}
          </div>

          <TimeBudget task={task} />
          <dl className="vf-settings-values">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="vf-settings-actions">
            <button type="button" className="vf-settings-button" onClick={copy}>
              {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
              {copied ? "已复制完整 JSON" : "复制任务快照 (JSON)"}
            </button>
          </div>
        </>
      ) : (
        <p className="vf-settings-hint">尚未选中任务。你可以直接在下方导入历史任务 ZIP 归档。</p>
      )}

      <div className="vf-archive-card">
        <div className="vf-settings-section-head">
          <h3>
            <Archive size={13} /> 导入历史任务 (ZIP)
          </h3>
        </div>
        <p className="vf-settings-hint">
          支持导入「完整任务数据」ZIP 包。文件将直接解压到当前存储根目录（不占用 C 盘空间）。
        </p>
        <div className="vf-import-picker">
          <input
            ref={fileInputRef}
            type="file"
            accept=".zip,application/zip"
            aria-label="选择任务归档 ZIP 文件"
            onChange={(e) => {
              setSelectedFile(e.target.files?.[0] ?? null);
              setImportResult(null);
              setError("");
            }}
          />
        </div>
        <div className="vf-import-options">
          <label>
            <input
              type="checkbox"
              checked={importReadOnly}
              onChange={(e) => setImportReadOnly(e.target.checked)}
            />
            导入后设为归档只读浏览（推荐）
          </label>
          <label>
            <input
              type="checkbox"
              checked={renameOnConflict}
              onChange={(e) => setRenameOnConflict(e.target.checked)}
            />
            若任务 ID 冲突自动重命名保留
          </label>
        </div>
        <div className="vf-settings-actions">
          <button
            type="button"
            className="vf-settings-button is-primary"
            disabled={!selectedFile || importing}
            onClick={() => void handleImport()}
          >
            {importing ? <LoaderCircle size={13} className="vf-spin" /> : <Upload size={13} />}
            {importing ? "正在导入并校验…" : "导入历史任务"}
          </button>
        </div>

        {importResult && (
          <div className="vf-import-success" role="status">
            <div>
              <b>导入成功：{importResult.title}</b>
              <p>
                任务 ID：<code>{importResult.taskId}</code>
                {importResult.renamed ? "（冲突已自动重命名）" : ""} · {importResult.findingsCount} 条发现 ·{" "}
                {importResult.archived ? "归档只读" : "可编辑"}
              </p>
            </div>
            {onImported && (
              <button
                type="button"
                className="vf-settings-button"
                onClick={() => onImported(importResult.taskId)}
              >
                打开此任务
              </button>
            )}
          </div>
        )}
      </div>

      {archiveMsg && (
        <p className="vf-settings-success" role="status">
          {archiveMsg}
        </p>
      )}
      {error && (
        <p className="vf-settings-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
