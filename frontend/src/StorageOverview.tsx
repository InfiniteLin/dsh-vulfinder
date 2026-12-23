import React, { useEffect, useRef, useState } from "react";
import { Archive, HardDrive } from "lucide-react";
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

export function StorageOverview({ source, value }: { source: DataSource; value: StorageSettings }) {
  const roots = value.storageRoots?.length ? value.storageRoots : [value.storageDir];
  const [index, setIndex] = useState(Math.max(0, roots.indexOf(value.storageDir)));
  const [usage, setUsage] = useState<StorageUsage | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  const root = roots[index];
  const separator = root.includes("\\") ? "\\" : "/";
  async function measure() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setMeasuring(true);
    setUsage(null);
    setError("");
    try {
      const next = await source.storageUsage(index, controller.signal);
      if (next.root !== root) throw new Error("目录列表已变更，请重新打开设置。");
      if (!controller.signal.aborted) setUsage(next);
    } catch (e) {
      if (!controller.signal.aborted) setError((e as Error).message);
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setMeasuring(false);
    }
  }
  return (
    <section className="vf-storage-overview" aria-label="存储占用与回收站">
      <h3><HardDrive size={15} aria-hidden="true"/>存储占用与回收站</h3>
      <p className="vf-settings-hint">更改路径不会搬迁历史数据。移入回收站后文件仍占用磁盘空间。</p>
      <details>
        <summary>查看保存位置（{roots.length} 个目录）</summary>
        <dl className="vf-settings-paths">
          {roots.map(dir => <div key={dir}><dt>{dir === value.storageDir ? "新任务当前使用" : "其他已登记目录"}</dt><dd><code>{dir}</code></dd></div>)}
          <div><dt>设置文件</dt><dd><code>{value.settingsFile}</code></dd></div>
        </dl>
      </details>
      <label className="vf-settings-label">统计目录
        <select className="vf-settings-input" disabled={measuring} value={index}
          onChange={e => { setUsage(null); setError(""); setIndex(Number(e.target.value)); }}>
          {roots.map((dir, i) => <option key={dir} value={i}>{dir === value.storageDir ? "当前" : "已登记"} · {dir}</option>)}
        </select>
      </label>
      <div className="vf-trash-location">
        <Archive size={14} aria-hidden="true" />
        <code>{root.replace(/[\\/]+$/, "")}{separator}.trash</code>
      </div>
      <p className="vf-settings-hint">{source.kind === "demo" ? "演示统计使用示例数据。" : "仅在点击后统计任务和回收站的文件大小，不读取文件正文。"}</p>
      <button type="button" className="vf-settings-button" disabled={measuring} onClick={measure}>
        {measuring ? "统计中…" : usage ? "重新统计" : "统计存储占用"}
      </button>
      {error && <p role="alert" className="vf-settings-error">{error}</p>}
      {usage && (
        <>
          <dl className="vf-settings-values">
            <div><dt>任务目录 · {usage.tasks.partial ? "部分统计" : usage.tasks.count + " 项"}</dt><dd>{displaySize(usage.tasks.bytes, usage.tasks.partial)}</dd></div>
            <div><dt>回收站 · {usage.trash.partial ? "部分统计" : usage.trash.count + " 项"}</dt><dd>{displaySize(usage.trash.bytes, usage.trash.partial)}</dd></div>
          </dl>
          <p role="status" className="vf-settings-hint">
            {usage.tasks.partial || usage.trash.partial ? "部分统计。已跳过链接、不可读项或超出统计上限的文件。" : "统计完成。"}
            显示文件大小之和，实际磁盘占用可能不同。
          </p>
          <RetentionList usage={usage} demo={source.kind === "demo"} />
        </>
      )}
    </section>
  );
}
