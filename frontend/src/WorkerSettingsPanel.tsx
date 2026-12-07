import React, { useEffect, useRef, useState } from "react";
import type { DataSource, Snapshot } from "./types";

const label = (value: number | null | undefined) => value === null ? "不设上限" : value === undefined ? "—" : String(value);

export function WorkerSettingsPanel({ source, taskId, task, onSaved }: {
  source: DataSource; taskId: string; task: Snapshot | null; onSaved: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState<number | null>(3);
  const [unlimited, setUnlimited] = useState(false);
  const [count, setCount] = useState("3");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const remembered = useRef<Snapshot | null>(null);
  const initialized = useRef(false);
  if (remembered.current?.taskId !== taskId) remembered.current = null;
  if (task?.taskId === taskId) remembered.current = task;
  const current = remembered.current;
  const applicable = !!current && !["done", "cancelled"].includes(current.status);
  const initialize = (value: number | null) => { setUnlimited(value === null); setCount(String(value === null ? 3 : value)); };
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setLoading(true); setLoaded(false); setError(""); setMessage(""); setDirty(false); initialized.current = false;
    source.settings(controller.signal).then(settings => {
      if (!active) return;
      const defaultLimit = settings.defaultWorkerLimit === undefined ? 3 : settings.defaultWorkerLimit;
      setSaved(defaultLimit);
      const selected = remembered.current;
      const value = selected && !["done", "cancelled"].includes(selected.status) && selected.workerLimit !== undefined ? selected.workerLimit : defaultLimit;
      initialize(value); initialized.current = Boolean(selected); setLoaded(true);
    }).catch(e => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, [source, taskId, retry]);
  useEffect(() => {
    if (!loaded || dirty || initialized.current || !current) return;
    if (applicable && current.workerLimit !== undefined) initialize(current.workerLimit);
    initialized.current = true;
  }, [loaded, dirty, current, applicable]);
  const valid = unlimited || (/^[1-9]\d*$/.test(count) && Number.isSafeInteger(Number(count)));
  const proposed = unlimited ? null : Number(count);
  const changed = proposed !== saved || (applicable && current?.workerLimit !== proposed);
  const edit = () => { setDirty(true); setMessage(""); setError(""); };
  const save = async () => {
    if (!valid || busy.current) return;
    busy.current = true; setSaving(true); setError(""); setMessage("");
    try {
      const result = await source.configureWorkers(applicable ? current!.taskId : null, proposed);
      setSaved(result.defaultWorkerLimit); setDirty(false);
      setMessage(source.kind === "demo" ? "演示并发设置已更新，未操作真实任务。"
        : result.appliedToTask ? "已保存，当前任务立即生效，新任务沿用此设置。" : "已保存，新任务将使用此并发设置。");
      onSaved();
    } catch (e) { setError((e as Error).message); }
    finally { busy.current = false; setSaving(false); }
  };
  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head"><h3>Worker 并发上限</h3></div>
      {loading ? <p className="vf-settings-hint" role="status">正在读取并发设置…</p> : loaded ? <>
        <dl className="vf-settings-values">
          {current && <div><dt>当前任务</dt><dd>{label(current.workerLimit)}</dd></div>}
          <div><dt>新任务默认</dt><dd>{label(saved)}</dd></div>
        </dl>
        <div className="vf-settings-worker-controls">
          <label className="vf-settings-label">并发数量
            <input className="vf-settings-input" type="number" aria-label="Worker 并发数量" min="1" step="1"
              value={unlimited ? "" : count} placeholder="—"
              disabled={saving || unlimited}
              onChange={event => { setCount(event.target.value); edit(); }} />
          </label>
          <label className="vf-settings-switch"><input type="checkbox" role="switch" checked={unlimited}
            disabled={saving} onChange={event => { setUnlimited(event.target.checked); edit(); }} />不设上限</label>
        </div>
        <p className="vf-settings-hint">{applicable ? "保存后应用于当前任务和新任务。调低上限时，已运行的 Worker 可继续完成。" : "保存后用于新任务。"}</p>
        {dirty && !valid && <p className="vf-settings-error" role="alert">请输入大于 0 的整数，或选择不设上限。</p>}
        <div className="vf-settings-actions"><button type="button" className="vf-settings-button is-primary"
          onClick={save} disabled={saving || !valid || !changed}>{saving ? "保存中…" : "保存并发设置"}</button></div>
      </> : null}
      {error && <div className="vf-settings-error" role="alert">{error}<button type="button" className="vf-settings-link"
        onClick={loaded ? save : () => setRetry(n => n + 1)} disabled={saving || (loaded && !valid)}>{loaded ? "重试保存" : "重新读取"}</button></div>}
      {message && <p className="vf-settings-success" role="status">{message}</p>}
    </div>
  );
}
