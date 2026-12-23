import React, { useEffect, useRef, useState } from "react";
import type { DataSource, Snapshot } from "./types";

const DEFAULT_THRESHOLD = 4.0;

const PRESETS: { value: number; label: string; desc: string }[] = [
  { value: 0, label: "不限（全部复核）", desc: "所有发现均自动送 Verifier 复测" },
  { value: 0.1, label: "低危及以上（≥ 0.1）", desc: "跳过预估 0.0 分条目" },
  { value: 4.0, label: "中危及以上（≥ 4.0，默认）", desc: "跳过预估低危条目，节省 Verifier 开销" },
  { value: 7.0, label: "高危及以上（≥ 7.0）", desc: "仅自动复核预估高危与危急条目" },
];

export function formatVerifyThreshold(value: number | undefined): string {
  if (value === undefined) return "—";
  if (value <= 0) return "不限（全部）";
  if (value === 0.1) return "低危 ≥ 0.1";
  if (value === 4.0) return "中危 ≥ 4.0";
  if (value === 7.0) return "高危 ≥ 7.0";
  return `CVSS ≥ ${value.toFixed(1)}`;
}

export function VerifyThresholdSettingsPanel({ source, taskId, task, onSaved }: {
  source: DataSource; taskId: string; task: Snapshot | null; onSaved: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState<number>(DEFAULT_THRESHOLD);
  const [valueStr, setValueStr] = useState<string>(DEFAULT_THRESHOLD.toFixed(1));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);
  const busy = useRef(false);
  const remembered = useRef<Snapshot | null>(null);
  const initialized = useRef(false);

  if (remembered.current?.taskId !== taskId) remembered.current = null;
  if (task?.taskId === taskId) remembered.current = task;
  const current = remembered.current;
  const applicable = !!current && !["done", "cancelled"].includes(current.status);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setLoading(true);
    setLoaded(false);
    setError("");
    setMessage("");
    setDirty(false);
    initialized.current = false;
    source.settings(controller.signal).then(settings => {
      if (!active) return;
      const defaultScore = typeof settings.defaultVerifyMinScore === "number"
        ? settings.defaultVerifyMinScore
        : DEFAULT_THRESHOLD;
      setSaved(defaultScore);
      const selected = remembered.current;
      const initial = selected && !["done", "cancelled"].includes(selected.status) && typeof selected.verifyMinScore === "number"
        ? selected.verifyMinScore
        : defaultScore;
      setValueStr(String(initial));
      initialized.current = Boolean(selected);
      setLoaded(true);
    }).catch(e => {
      if (active) setError((e as Error).message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; controller.abort(); };
  }, [source, taskId, retry]);

  useEffect(() => {
    if (!loaded || dirty || initialized.current || !current) return;
    if (applicable && typeof current.verifyMinScore === "number") {
      setValueStr(String(current.verifyMinScore));
    }
    initialized.current = true;
  }, [loaded, dirty, current, applicable]);

  const parsed = Number(valueStr);
  const valid = valueStr.trim() !== "" && Number.isFinite(parsed) && parsed >= 0 && parsed <= 10;
  const normalized = valid ? Math.round(parsed * 10) / 10 : DEFAULT_THRESHOLD;
  const currentTaskScore = typeof current?.verifyMinScore === "number" ? current.verifyMinScore : saved;
  const changed = normalized !== saved || (applicable && currentTaskScore !== normalized);

  const pick = (next: number) => {
    setValueStr(String(next));
    setDirty(true);
    setMessage("");
    setError("");
  };

  const save = async () => {
    if (!valid || busy.current) return;
    busy.current = true;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await source.configureVerifyThreshold(applicable ? current!.taskId : null, normalized);
      setSaved(result.defaultVerifyMinScore ?? normalized);
      setValueStr(String(result.verifyMinScore));
      setDirty(false);
      setMessage(
        source.kind === "demo"
          ? "演示复核阈值已更新，未操作真实任务。"
          : result.appliedToTask
            ? "已保存，当前任务后续发现与新任务均按此阈值分流。"
            : "已保存，新任务将使用此复核阈值。",
      );
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head"><h3>自动复核最低档位</h3></div>
      {loading ? <p className="vf-settings-hint" role="status">正在读取复核阈值…</p> : loaded ? <>
        <dl className="vf-settings-values">
          {current && <div><dt>当前任务</dt><dd>{formatVerifyThreshold(current.verifyMinScore)}</dd></div>}
          <div><dt>新任务默认</dt><dd>{formatVerifyThreshold(saved)}</dd></div>
        </dl>
        <div className="vf-settings-presets" role="radiogroup" aria-label="快捷复核档位">
          {PRESETS.map(preset => {
            const active = valid && normalized === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                role="radio"
                aria-checked={active}
                className={`vf-settings-preset ${active ? "is-active" : ""}`}
                disabled={saving}
                onClick={() => pick(preset.value)}
              >
                <strong>{preset.label}</strong>
                <span>{preset.desc}</span>
              </button>
            );
          })}
        </div>
        <label className="vf-settings-label">自定义最低 CVSS 分数（0.0 – 10.0）
          <input
            className="vf-settings-input"
            type="number"
            aria-label="自定义最低复核 CVSS 分数"
            min="0"
            max="10"
            step="0.1"
            value={valueStr}
            disabled={saving}
            onChange={event => {
              setValueStr(event.target.value);
              setDirty(true);
              setMessage("");
              setError("");
            }}
          />
        </label>
        <p className="vf-settings-hint">
          低于阈值或需管理员权限（PR:H）的发现会默认折叠、不自动消耗 Verifier；本地权限（AV:L）不受此限制。若该条目是攻击链环节，仍可在发现列表点击「仍要复核」或由 Planner 强制送验。
        </p>
        {dirty && !valid && <p className="vf-settings-error" role="alert">请输入 0 到 10 之间的数字（0 表示不设阈值、全部复核）。</p>}
        <div className="vf-settings-actions">
          <button
            type="button"
            className="vf-settings-button is-primary"
            onClick={save}
            disabled={saving || !valid || !changed}
          >
            {saving ? "保存中…" : "保存复核阈值"}
          </button>
        </div>
      </> : null}
      {error && (
        <div className="vf-settings-error" role="alert">
          {error}
          <button
            type="button"
            className="vf-settings-link"
            onClick={loaded ? save : () => setRetry(n => n + 1)}
            disabled={saving || (loaded && !valid)}
          >
            {loaded ? "重试保存" : "重新读取"}
          </button>
        </div>
      )}
      {message && <p className="vf-settings-success" role="status">{message}</p>}
    </div>
  );
}
