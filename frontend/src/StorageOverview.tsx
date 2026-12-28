import React, { useEffect, useRef, useState } from "react";
import { Archive, FolderSync, HardDrive, Trash2 } from "lucide-react";
import type { DataSource, StorageSettings, StorageUsage } from "./types";

const reminderKey = "vulfinder.storage.reminderDays";
const choices = [0, 7, 30, 90, 180];
const displaySize = (bytes: number, partial: boolean) => {
  if (partial && !bytes) return "未能统计";
  const power = bytes > 0 ? Math.min(4, Math.floor(Math.log(bytes) / Math.log(1024))) : 0;
  const amount = (bytes / 1024 ** power).toLocaleString("zh-CN", { maximumFractionDigits: 1 });
  return (partial ? "至少 " : "") + amount + " " + ["B", "KiB", "MiB", "GiB", "TiB"][power];
};

function RetentionList({ usage, demo }: { usage: StorageUsage; demo: boolean }) {
  const [days, setDays] = useState(() => {
    if (demo) return 30;
    try {
      const saved = Number(localStorage.getItem(reminderKey) ?? 30);
      if (choices.includes(saved)) return saved;
    } catch { /* Private browsing can disable preferences. */ }
    return 30;
  });
  const [temporary, setTemporary] = useState(false);
  const { trash } = usage;
  const cutoff = usage.measuredAt - days * 86400000;
  const changeReminder = (next: number) => {
    setDays(next);
    if (!demo) {
      try { localStorage.setItem(reminderKey, String(next)); setTemporary(false); }
      catch { setTemporary(true); }
    }
  };
  return (
    <div className="vf-retention">
      <label>保留提醒
        <select className="vf-settings-input" value={days} onChange={e => changeReminder(Number(e.target.value))}>
          {choices.map(n => <option key={n} value={n}>{n ? n + " 天" : "关闭"}</option>)}
        </select>
      </label>
      <p className="vf-settings-hint">按回收目录的最后修改时间标记，实际移入时间可能不同。{demo || temporary ? "设置仅在此页面生效。" : "偏好保存在此浏览器。"}不会自动清理文件。</p>
      {trash.records.length > 0 && (
        <details>
          <summary>查看回收记录（{trash.records.length}{trash.count > trash.records.length ? " 条，按修改时间截取" : " 条"}）</summary>
          <ul aria-label="回收记录">
            {trash.records.map((row, index) => (
              <li key={index}>
                <code>{row.taskId}</code>
                <span>{displaySize(row.bytes, row.partial)}</span>
                <small>修改于 {new Date(row.modifiedAt).toLocaleDateString("zh-CN")}</small>
                {days > 0 && row.modifiedAt <= cutoff && <strong>已满 {days} 天</strong>}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export function StorageOverview({
  source,
  value,
  onSettingsUpdated,
}: {
  source: DataSource;
  value: StorageSettings;
  onSettingsUpdated?: (next: StorageSettings) => void;
}) {
  const roots = value.storageRoots?.length ? value.storageRoots : [value.storageDir];
  const [index, setIndex] = useState(Math.max(0, roots.indexOf(value.storageDir)));
  const [usage, setUsage] = useState<StorageUsage | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [busyAction, setBusyAction] = useState<"" | "trash" | "cache" | "migrate">("");
  const [confirmAction, setConfirmAction] = useState<"" | "trash" | "migrate">("");
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (index >= roots.length) {
      setIndex(Math.max(0, roots.indexOf(value.storageDir)));
    }
  }, [index, roots, value.storageDir]);

  const safeIndex = index < roots.length ? index : 0;
  const root = roots[safeIndex] ?? value.storageDir;
  useEffect(() => { setConfirmAction(""); setUsage(null); }, [root, value.storageDir]);
  const isCurrentRoot = root === value.storageDir;
  const separator = root.includes("\\") ? "\\" : "/";
  const isBusy = measuring || Boolean(busyAction);

  async function measure(targetIndex = safeIndex, targetRoot = root) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setMeasuring(true);
    setUsage(null);
    setError("");
    try {
      const next = await source.storageUsage(targetIndex, controller.signal);
      if (next.root !== targetRoot) throw new Error("目录列表已变更，请重新打开设置。");
      if (!controller.signal.aborted) setUsage(next);
    } catch (e) {
      if (!controller.signal.aborted) setError((e as Error).message);
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setMeasuring(false);
    }
  }

  async function handleEmptyTrash() {
    if (!source.emptyTrash || isBusy) return;
    setBusyAction("trash");
    setConfirmAction("");
    setError("");
    setStatusMessage("");
    try {
      const res = await source.emptyTrash(safeIndex, root);
      setStatusMessage(
        res.removedCount > 0
          ? `已清空 ${res.removedCount} 项回收记录，释放 ${displaySize(res.freedBytes, false)}。`
          : "该目录回收站为空，无需清理。",
      );
      await measure(safeIndex, root);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyAction("");
    }
  }

  async function handleClearCache() {
    if (!source.clearStorageCache || isBusy) return;
    setBusyAction("cache");
    setConfirmAction("");
    setError("");
    setStatusMessage("");
    try {
      const res = await source.clearStorageCache(safeIndex, root);
      setStatusMessage(
        res.freedBytes > 0
          ? `已清理工具缓存，释放 ${displaySize(res.freedBytes, false)}。`
          : "该目录暂无工具缓存文件。",
      );
      await measure(safeIndex, root);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyAction("");
    }
  }

  async function handleMigrateRoot() {
    if (!source.migrateStorageRoot || isBusy || isCurrentRoot) return;
    setBusyAction("migrate");
    setConfirmAction("");
    setError("");
    setStatusMessage("");
    try {
      const res = await source.migrateStorageRoot(safeIndex, root, value.storageDir, true);
      const parts: string[] = [];
      if (res.migratedTasks.length > 0) parts.push(`已迁移 ${res.migratedTasks.length} 个历史任务`);
      if (res.removedTrashCount > 0) parts.push(`清理 ${res.removedTrashCount} 项回收记录`);
      if (res.freedBytes > 0) parts.push(`释放 ${displaySize(res.freedBytes, false)}`);
      if (res.unregistered) parts.push("已从已登记目录中移除");
      if (res.skippedTasks.length > 0) {
        parts.push(`跳过 ${res.skippedTasks.length} 个任务（${res.skippedTasks.map(s => `${s.taskId}: ${s.reason}`).join("；")}）`);
      }
      setStatusMessage(parts.length > 0 ? `${parts.join("，")}。` : "旧目录已完成检查与清理。");
      setUsage(null);
      if (res.settings) {
        const nextIdx = Math.max(0, res.settings.storageRoots.indexOf(res.settings.storageDir));
        setIndex(nextIdx);
        onSettingsUpdated?.(res.settings);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyAction("");
    }
  }

  return (
    <section className="vf-storage-overview" aria-label="存储占用与回收站">
      <h3><HardDrive size={15} aria-hidden="true"/>存储占用与回收站</h3>
      <p className="vf-settings-hint">清理仅针对插件专用缓存 .vulfinder-cache，保留原有 .cache。请先停止该目录下的任务。</p>
      <details>
        <summary>查看保存位置（{roots.length} 个目录）</summary>
        <dl className="vf-settings-paths">
          {roots.map(dir => <div key={dir}><dt>{dir === value.storageDir ? "新任务当前使用" : "其他已登记目录"}</dt><dd><code>{dir}</code></dd></div>)}
          <div><dt>引导配置文件（&lt;1 KB，重启时用于定位根目录）</dt><dd><code>{value.settingsFile}</code></dd></div>
        </dl>
      </details>
      <label className="vf-settings-label">管理目录
        <select className="vf-settings-input" disabled={isBusy} value={safeIndex}
          onChange={e => {
            setUsage(null);
            setError("");
            setStatusMessage("");
            setConfirmAction("");
            setIndex(Number(e.target.value));
          }}>
          {roots.map((dir, i) => <option key={dir} value={i}>{dir === value.storageDir ? "当前" : "旧目录"} · {dir}</option>)}
        </select>
      </label>
      <div className="vf-trash-location">
        <Archive size={14} aria-hidden="true" />
        <code>{root.replace(/[\\/]+$/, "")}{separator}.trash</code>
      </div>
      <p className="vf-settings-hint">{source.kind === "demo" ? "演示统计使用示例数据。" : "仅在点击后统计任务、回收站与缓存目录大小，不读取文件正文。"}</p>

      <div className="vf-storage-actions">
        <button type="button" className="vf-settings-button" disabled={isBusy} onClick={() => measure()}>
          {measuring ? "统计中…" : usage ? "重新统计" : "统计存储占用"}
        </button>
        {source.emptyTrash && (
          <button
            type="button"
            className="vf-settings-button"
            disabled={isBusy}
            onClick={() => setConfirmAction(confirmAction === "trash" ? "" : "trash")}
          >
            <Trash2 size={13} aria-hidden="true" />
            {busyAction === "trash" ? "清空中…" : "清空回收站"}
          </button>
        )}
        {source.clearStorageCache && (
          <button
            type="button"
            className="vf-settings-button"
            disabled={isBusy}
            onClick={handleClearCache}
          >
            {busyAction === "cache" ? "清理中…" : "清理工具缓存"}
          </button>
        )}
        {!isCurrentRoot && source.migrateStorageRoot && (
          <button
            type="button"
            className="vf-settings-button is-primary"
            disabled={isBusy}
            onClick={() => setConfirmAction(confirmAction === "migrate" ? "" : "migrate")}
          >
            <FolderSync size={13} aria-hidden="true" />
            {busyAction === "migrate" ? "迁移清理中…" : "迁移到当前根目录并清理"}
          </button>
        )}
      </div>

      {confirmAction === "trash" && (
        <div className="vf-storage-confirm" role="alertdialog" aria-label="确认清空回收站">
          <p>将永久删除 <code>{root.replace(/[\\/]+$/, "")}{separator}.trash</code> 中所有已归档任务，释放磁盘空间且无法恢复。</p>
          <div className="vf-storage-confirm-actions">
            <button type="button" className="vf-settings-button is-danger" disabled={isBusy} onClick={handleEmptyTrash}>确认永久清空</button>
            <button type="button" className="vf-settings-button" disabled={isBusy} onClick={() => setConfirmAction("")}>取消</button>
          </div>
        </div>
      )}

      {confirmAction === "migrate" && !isCurrentRoot && (
        <div className="vf-storage-confirm" role="alertdialog" aria-label="确认迁移并清理旧目录">
          <p>
            将把 <code>{root}</code> 中的未运行历史任务迁移到当前根目录 <code>{value.storageDir}</code>，同时清空旧目录回收站，全部任务迁出后清理插件缓存，并在清空后移出已登记目录。
          </p>
          <div className="vf-storage-confirm-actions">
            <button type="button" className="vf-settings-button is-primary" disabled={isBusy} onClick={handleMigrateRoot}>确认迁移并清理</button>
            <button type="button" className="vf-settings-button" disabled={isBusy} onClick={() => setConfirmAction("")}>取消</button>
          </div>
        </div>
      )}

      {error && <p role="alert" className="vf-settings-error">{error}</p>}
      {statusMessage && <p role="status" className="vf-settings-success">{statusMessage}</p>}
      {usage && (
        <>
          <dl className="vf-settings-values vf-settings-values-3">
            <div><dt>任务目录 · {usage.tasks.partial ? "部分统计" : usage.tasks.count + " 项"}</dt><dd>{displaySize(usage.tasks.bytes, usage.tasks.partial)}</dd></div>
            <div><dt>回收站 · {usage.trash.partial ? "部分统计" : usage.trash.count + " 项"}</dt><dd>{displaySize(usage.trash.bytes, usage.trash.partial)}</dd></div>
            {usage.cache && (
              <div><dt>工具缓存（.vulfinder-cache）</dt><dd>{displaySize(usage.cache.bytes, usage.cache.partial)}</dd></div>
            )}
          </dl>
          <p role="status" className="vf-settings-hint">
            {usage.tasks.partial || usage.trash.partial || usage.cache?.partial ? "部分统计。已跳过链接、不可读项或超出统计上限的文件。" : "统计完成。"}
            显示文件大小之和，实际磁盘占用可能不同。
          </p>
          <RetentionList usage={usage} demo={source.kind === "demo"} />
        </>
      )}
    </section>
  );
}
