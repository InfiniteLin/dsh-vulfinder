import React, { useEffect, useState } from "react";
import { FolderOpen } from "lucide-react";
import { StorageOverview } from "./StorageOverview";
import type { DataSource, StorageSettings } from "./types";

export function StorageSettingsPanel({
  source,
  artifactDir,
  onSaved,
}: {
  source: DataSource;
  artifactDir?: string;
  onSaved: () => void;
}) {
  const [value, setValue] = useState<StorageSettings | null>(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError("");
    source
      .settings(controller.signal)
      .then((settings) => {
        if (!active) return;
        setValue(settings);
        setDraft(settings.storageDir);
      })
      .catch((e) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [source, retry]);
  const save = async () => {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const next = await source.saveSettings(draft.trim());
      setValue(next);
      setDraft(next.storageDir);
      setMessage(
        source.kind === "demo"
          ? "演示设置已更新，未写入磁盘。"
          : "已保存。新任务立即使用此目录，设置重启后保留。",
      );
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };
  const separator = draft.includes("\\") ? "\\" : "/";
  const trimmedRoot = draft.trim().replace(/[\\/]+$/, "");
  const preview = trimmedRoot ? `${trimmedRoot}${separator}tasks${separator}<task-id>` : "—";
  const cachePreview = trimmedRoot ? `${trimmedRoot}${separator}.vulfinder-cache` : "—";
  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head"><h3>任务产物保存位置</h3></div>
      {loading ? (
        <p className="vf-settings-hint" role="status">正在读取存储设置…</p>
      ) : value && (
        <>
          <label className="vf-settings-label">
            存储根目录
            <span className="vf-settings-path-field">
              <FolderOpen size={15} aria-hidden="true" />
              <input className="vf-settings-input" aria-label="任务产物存储根目录"
                spellCheck={false} autoComplete="off" value={draft} disabled={saving}
                onChange={event => { setDraft(event.target.value); setMessage(""); setError(""); }} />
            </span>
          </label>
          <dl className="vf-settings-paths">
            <div><dt>新任务目录</dt><dd><code aria-label="新任务保存路径">{preview}</code></dd></div>
            <div><dt>运行缓存目录（npm / pip / uv / go）</dt><dd><code>{cachePreview}</code></dd></div>
            {artifactDir && <div><dt>当前任务目录</dt><dd><code aria-label="当前任务保存路径">{artifactDir}</code></dd></div>}
          </dl>
          <p className="vf-settings-hint">新任务数据、子进程临时文件（TMP/TEMP）与工具缓存均保存在存储根目录下，不再占用系统盘。</p>
          <div className="vf-settings-actions">
            <button type="button" className="vf-settings-button" disabled={saving || draft === value.defaultDir}
              onClick={() => { setDraft(value.defaultDir); setMessage(""); setError(""); }}>填入默认路径</button>
            <button type="button" className="vf-settings-button is-primary" onClick={save}
              disabled={saving || !draft.trim() || draft.trim() === value.storageDir}>
              {saving ? "保存中…" : "保存路径"}
            </button>
          </div>
        </>
      )}
      {error && (
        <div role="alert" className="vf-settings-error">
          {error}
          {!value && (
            <button type="button" className="vf-settings-link" onClick={() => setRetry((n) => n + 1)}>重新读取</button>
          )}
        </div>
      )}
      {message && (
        <p role="status" className="vf-settings-success">
          {message}
        </p>
      )}
      {value && !loading && (
        <StorageOverview
          key={value.storageDir}
          source={source}
          value={value}
          onSettingsUpdated={(next) => {
            setValue(next);
            setDraft(next.storageDir);
            onSaved();
          }}
        />
      )}
    </div>
  );
}
