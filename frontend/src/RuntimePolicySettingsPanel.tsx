import React, { useEffect, useRef, useState } from "react";
import type { DataSource, RuntimePolicy, Snapshot } from "./types";

export const DEFAULT_RUNTIME_POLICY: RuntimePolicy = {
  maxWorkerExploreSteps: 200,
  workerWrapupGraceSeconds: 120,
  coldDebounceRounds: 3,
};

function normalizePolicyOrDefault(policy?: Partial<RuntimePolicy> | null): RuntimePolicy {
  return {
    maxWorkerExploreSteps: policy && Object.hasOwn(policy, "maxWorkerExploreSteps")
      ? (policy.maxWorkerExploreSteps ?? null)
      : DEFAULT_RUNTIME_POLICY.maxWorkerExploreSteps,
    workerWrapupGraceSeconds: typeof policy?.workerWrapupGraceSeconds === "number"
      ? policy.workerWrapupGraceSeconds
      : DEFAULT_RUNTIME_POLICY.workerWrapupGraceSeconds,
    coldDebounceRounds: policy && Object.hasOwn(policy, "coldDebounceRounds")
      ? (policy.coldDebounceRounds ?? null)
      : DEFAULT_RUNTIME_POLICY.coldDebounceRounds,
  };
}

export function formatRuntimePolicySummary(policy?: Partial<RuntimePolicy> | null): string {
  const p = normalizePolicyOrDefault(policy);
  const steps = p.maxWorkerExploreSteps === null ? "步数不限" : `${p.maxWorkerExploreSteps}步/${p.workerWrapupGraceSeconds}秒抢救`;
  const cold = p.coldDebounceRounds === null ? "不折叠" : `${p.coldDebounceRounds}轮冷折叠`;
  return `${steps} · ${cold}`;
}

export function formatExploreSteps(policy?: Partial<RuntimePolicy> | null): string {
  if (!policy) return "—";
  const p = normalizePolicyOrDefault(policy);
  return p.maxWorkerExploreSteps === null
    ? "不设上限"
    : `${p.maxWorkerExploreSteps} 步（宽限 ${p.workerWrapupGraceSeconds} 秒）`;
}

export function formatColdDebounce(policy?: Partial<RuntimePolicy> | null): string {
  if (!policy) return "—";
  const p = normalizePolicyOrDefault(policy);
  return p.coldDebounceRounds === null ? "不自动折叠" : `静默 ≥ ${p.coldDebounceRounds} 轮`;
}

function policiesEqual(a: RuntimePolicy, b: RuntimePolicy): boolean {
  return a.maxWorkerExploreSteps === b.maxWorkerExploreSteps
    && a.workerWrapupGraceSeconds === b.workerWrapupGraceSeconds
    && a.coldDebounceRounds === b.coldDebounceRounds;
}

export function RuntimePolicySettingsPanel({ source, taskId, task, onSaved }: {
  source: DataSource;
  taskId: string;
  task: Snapshot | null;
  onSaved: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState<RuntimePolicy>(DEFAULT_RUNTIME_POLICY);

  const [stepsUnlimited, setStepsUnlimited] = useState(false);
  const [stepsStr, setStepsStr] = useState(String(DEFAULT_RUNTIME_POLICY.maxWorkerExploreSteps));
  const [graceStr, setGraceStr] = useState(String(DEFAULT_RUNTIME_POLICY.workerWrapupGraceSeconds));
  const [coldDisabled, setColdDisabled] = useState(false);
  const [coldStr, setColdStr] = useState(String(DEFAULT_RUNTIME_POLICY.coldDebounceRounds));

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

  const applyForm = (value: RuntimePolicy) => {
    setStepsUnlimited(value.maxWorkerExploreSteps === null);
    setStepsStr(String(value.maxWorkerExploreSteps ?? DEFAULT_RUNTIME_POLICY.maxWorkerExploreSteps));
    setGraceStr(String(value.workerWrapupGraceSeconds));
    setColdDisabled(value.coldDebounceRounds === null);
    setColdStr(String(value.coldDebounceRounds ?? DEFAULT_RUNTIME_POLICY.coldDebounceRounds));
  };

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
      const defaultPolicy = normalizePolicyOrDefault(settings.defaultRuntimePolicy);
      setSaved(defaultPolicy);
      const selected = remembered.current;
      const initial = selected && !["done", "cancelled"].includes(selected.status) && selected.runtimePolicy
        ? normalizePolicyOrDefault(selected.runtimePolicy)
        : defaultPolicy;
      applyForm(initial);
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
    if (applicable && current.runtimePolicy) {
      applyForm(normalizePolicyOrDefault(current.runtimePolicy));
    }
    initialized.current = true;
  }, [loaded, dirty, current, applicable]);

  const parsedSteps = Number(stepsStr);
  const stepsValid = stepsUnlimited || (/^[1-9]\d*$/.test(stepsStr.trim()) && Number.isInteger(parsedSteps) && parsedSteps >= 1 && parsedSteps <= 100000);

  const parsedGrace = Number(graceStr);
  const graceValid = /^[1-9]\d*$/.test(graceStr.trim()) && Number.isInteger(parsedGrace) && parsedGrace >= 5 && parsedGrace <= 3600;

  const parsedCold = Number(coldStr);
  const coldValid = coldDisabled || (/^[1-9]\d*$/.test(coldStr.trim()) && Number.isInteger(parsedCold) && parsedCold >= 1 && parsedCold <= 100);

  const valid = stepsValid && graceValid && coldValid;

  const proposed: RuntimePolicy = {
    maxWorkerExploreSteps: stepsUnlimited ? null : (stepsValid ? parsedSteps : 200),
    workerWrapupGraceSeconds: graceValid ? parsedGrace : 120,
    coldDebounceRounds: coldDisabled ? null : (coldValid ? parsedCold : 3),
  };

  const currentPolicy = current?.runtimePolicy ? normalizePolicyOrDefault(current.runtimePolicy) : saved;
  const changed = !policiesEqual(proposed, saved) || (applicable && !policiesEqual(proposed, currentPolicy));

  const markEdit = () => {
    setDirty(true);
    setMessage("");
    setError("");
  };

  const restoreDefaults = () => {
    applyForm(DEFAULT_RUNTIME_POLICY);
    markEdit();
  };

  const save = async () => {
    if (!valid || busy.current) return;
    busy.current = true;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await source.configureRuntimePolicy(applicable ? current!.taskId : null, proposed);
      const persistedDefault = normalizePolicyOrDefault(result.defaultRuntimePolicy ?? result.runtimePolicy);
      setSaved(persistedDefault);
      applyForm(normalizePolicyOrDefault(result.runtimePolicy));
      setDirty(false);
      setMessage(
        source.kind === "demo"
          ? "演示运行策略已更新，未操作真实任务。"
          : result.appliedToTask
            ? "已保存，当前任务与新任务均按此运行策略执行。"
            : "已保存，新任务将使用此运行策略。",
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
      <div className="vf-settings-section-head">
        <h3>临终抢救与图谱记忆</h3>
      </div>
      {loading ? <p className="vf-settings-hint" role="status">正在读取策略设置…</p> : loaded ? <>
        <dl className="vf-settings-values">
          {current && <div><dt>当前任务</dt><dd>{formatRuntimePolicySummary(current.runtimePolicy ?? saved)}</dd></div>}
          <div><dt>新任务默认</dt><dd>{formatRuntimePolicySummary(saved)}</dd></div>
        </dl>

        <div className="vf-settings-worker-controls">
          <label className="vf-settings-label">单意图探索步数上限（1 – 100000）
            <input
              className="vf-settings-input"
              type="number"
              aria-label="单意图探索步数上限"
              min="1"
              max="100000"
              step="10"
              value={stepsUnlimited ? "" : stepsStr}
              placeholder="—"
              disabled={saving || stepsUnlimited}
              onChange={event => { setStepsStr(event.target.value); markEdit(); }}
            />
          </label>
          <label className="vf-settings-switch">
            <input
              type="checkbox"
              role="switch"
              checked={stepsUnlimited}
              disabled={saving}
              onChange={event => { setStepsUnlimited(event.target.checked); markEdit(); }}
            />
            不设上限
          </label>
        </div>

        <label className="vf-settings-label">临终抢救宽限时长（秒，5 – 3600）
          <input
            className="vf-settings-input"
            type="number"
            aria-label="临终抢救宽限时长（秒）"
            min="5"
            max="3600"
            step="10"
            value={graceStr}
            disabled={saving}
            onChange={event => { setGraceStr(event.target.value); markEdit(); }}
          />
        </label>
        <p className="vf-settings-hint">
          单个 Worker 达到探索步数后自动进入「禁探测、只写回」阶段，在宽限时间内把已发现的事实与线索写回图谱；超时仅结算该意图，不中断整场任务。
        </p>

        <div className="vf-settings-worker-controls">
          <label className="vf-settings-label">冷分支折叠防抖轮次（1 – 100）
            <input
              className="vf-settings-input"
              type="number"
              aria-label="冷分支折叠防抖轮次"
              min="1"
              max="100"
              step="1"
              value={coldDisabled ? "" : coldStr}
              placeholder="—"
              disabled={saving || coldDisabled}
              onChange={event => { setColdStr(event.target.value); markEdit(); }}
            />
          </label>
          <label className="vf-settings-switch">
            <input
              type="checkbox"
              role="switch"
              checked={coldDisabled}
              disabled={saving}
              onChange={event => { setColdDisabled(event.target.checked); markEdit(); }}
            />
            不自动折叠
          </label>
        </div>
        <p className="vf-settings-hint">
          已完结、无活跃下游且无有效漏洞的分支静默满该轮数后自动折叠为摘要；攻击面与高危 Sink 热锚点始终置顶常驻，引用后自动复活。
        </p>

        {dirty && !stepsValid && (
          <p className="vf-settings-error" role="alert">探索步数上限请输入 1 – 100000 的整数，或开启不设上限。</p>
        )}
        {dirty && !graceValid && (
          <p className="vf-settings-error" role="alert">抢救宽限时长请输入 5 – 3600 秒之间的整数。</p>
        )}
        {dirty && !coldValid && (
          <p className="vf-settings-error" role="alert">冷分支折叠轮次请输入 1 – 100 的整数，或开启不自动折叠。</p>
        )}

        <div className="vf-settings-actions">
          <button
            type="button"
            className="vf-settings-button"
            onClick={restoreDefaults}
            disabled={saving || policiesEqual(proposed, DEFAULT_RUNTIME_POLICY)}
          >
            恢复默认
          </button>
          <button
            type="button"
            className="vf-settings-button is-primary"
            onClick={save}
            disabled={saving || !valid || !changed}
          >
            {saving ? "保存中…" : "保存策略设置"}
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
