import React, { useEffect, useMemo, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import type { DataSource, HostModelsCatalog, ModelOption, RoleModels, RoleName, Snapshot } from "./types";

const EMPTY_MODELS: RoleModels = {
  planner: null,
  worker: null,
  verifier: null,
  builder: null,
};

const ROLES: { key: RoleName; label: string; hint: string }[] = [
  { key: "planner", label: "Planner（规划）", hint: "全局策略与意图编排" },
  { key: "worker", label: "Worker（探索）", hint: "源码审计与漏洞发掘" },
  { key: "verifier", label: "Verifier（复核）", hint: "独立复现、定级与写报告" },
  { key: "builder", label: "Builder（环境）", hint: "Docker 靶机构建与就绪校验" },
];

function normalize(input?: Partial<RoleModels> | null): RoleModels {
  return {
    planner: input?.planner || null,
    worker: input?.worker || null,
    verifier: input?.verifier || null,
    builder: input?.builder || null,
  };
}

function sameModels(a: RoleModels, b: RoleModels): boolean {
  return a.planner === b.planner && a.worker === b.worker && a.verifier === b.verifier && a.builder === b.builder;
}

export function RoleModelSettingsPanel({ source, taskId, task, onSaved }: {
  source: DataSource; taskId: string; task: Snapshot | null; onSaved: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [catalog, setCatalog] = useState<HostModelsCatalog>({ available: false, defaultModel: null, models: [] });
  const [saved, setSaved] = useState<RoleModels>(EMPTY_MODELS);
  const [draft, setDraft] = useState<RoleModels>(EMPTY_MODELS);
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
    Promise.all([source.settings(controller.signal), source.models(controller.signal)])
      .then(([settings, hostModels]) => {
        if (!active) return;
        const defaults = normalize(settings.defaultRoleModels);
        setCatalog(hostModels);
        setSaved(defaults);
        const selected = remembered.current;
        const initial = selected && !["done", "cancelled"].includes(selected.status) && selected.roleModels
          ? normalize(selected.roleModels)
          : defaults;
        setDraft(initial);
        initialized.current = Boolean(selected);
        setLoaded(true);
      })
      .catch(e => {
        if (active) setError((e as Error).message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; controller.abort(); };
  }, [source, taskId, retry]);

  useEffect(() => {
    if (!loaded || dirty || initialized.current || !current) return;
    if (applicable && current.roleModels) setDraft(normalize(current.roleModels));
    initialized.current = true;
  }, [loaded, dirty, current, applicable]);

  const grouped = useMemo(() => {
    const groups = new Map<string, { label: string; items: ModelOption[] }>();
    for (const item of catalog.models) {
      const key = item.provider;
      let group = groups.get(key);
      if (!group) {
        group = { label: item.providerName || item.provider, items: [] };
        groups.set(key, group);
      }
      group.items.push(item);
    }
    return [...groups.entries()];
  }, [catalog.models]);

  const knownValues = useMemo(() => new Set(catalog.models.map(m => m.value)), [catalog.models]);
  const taskModels = current?.roleModels ? normalize(current.roleModels) : EMPTY_MODELS;
  const changed = !sameModels(draft, saved) || (applicable && !sameModels(draft, taskModels));
  const hasAnyOverride = ROLES.some(r => draft[r.key] !== null);

  const updateRole = (role: RoleName, value: string) => {
    setDraft(prev => ({ ...prev, [role]: value ? value : null }));
    setDirty(true);
    setMessage("");
    setError("");
  };

  const resetAll = () => {
    setDraft(EMPTY_MODELS);
    setDirty(true);
    setMessage("");
    setError("");
  };

  const save = async () => {
    if (busy.current) return;
    busy.current = true;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await source.configureRoleModels(applicable ? current!.taskId : null, draft);
      setSaved(normalize(result.defaultRoleModels));
      setDraft(normalize(result.roleModels));
      setDirty(false);
      setMessage(
        source.kind === "demo"
          ? "演示角色模型已更新，未操作真实任务。"
          : result.appliedToTask
            ? "已保存，当前任务后续轮次与新派发角色立即生效，新任务沿用此配置。"
            : "已保存，新任务将使用此角色模型配置。"
      );
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  const defaultOptionLabel = catalog.defaultModel
    ? `跟随默认模型（${catalog.defaultModel}）`
    : "跟随默认模型";

  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head">
        <h3>角色模型配置</h3>
        <button
          className="vf-settings-button"
          type="button"
          disabled={loading || saving}
          onClick={() => setRetry(n => n + 1)}
        >
          <RefreshCw size={13} className={loading ? "vf-spin" : undefined} /> 刷新列表
        </button>
      </div>
      {loading ? (
        <p className="vf-settings-hint" role="status">正在读取 Harness 模型列表…</p>
      ) : loaded ? (
        <>
          {!catalog.available ? (
            <p className="vf-settings-hint">当前环境未连接到 Harness 模型服务。</p>
          ) : catalog.models.length === 0 ? (
            <p className="vf-settings-hint">暂无可用模型，请在 Harness 设置中配置模型提供商。</p>
          ) : null}
          <div className="vf-settings-models">
            {ROLES.map(({ key, label, hint }) => {
              const currentValue = draft[key] ?? "";
              const isUnknownSaved = Boolean(currentValue && !knownValues.has(currentValue));
              return (
                <label className="vf-settings-model-row" key={key} title={hint}>
                  <span>{label}</span>
                  <select
                    className="vf-settings-input"
                    aria-label={`${label}模型`}
                    value={currentValue}
                    disabled={saving || (!catalog.available && !currentValue)}
                    onChange={event => updateRole(key, event.target.value)}
                  >
                    <option value="">{defaultOptionLabel}</option>
                    {isUnknownSaved && (
                      <option value={currentValue}>{currentValue}（已保存 · 不在当前列表）</option>
                    )}
                    {grouped.map(([providerId, group]) => (
                      <optgroup key={providerId} label={group.label}>
                        {group.items.map(item => (
                          <option key={item.value} value={item.value}>
                            {item.name === item.id ? item.id : `${item.name} (${item.id})`}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
              );
            })}
          </div>
          <p className="vf-settings-hint">
            {applicable
              ? "保存后用于 Planner 下一轮、当前任务新派发的 Agent 和新任务。"
              : "保存后用于新任务。"}
          </p>
          <div className="vf-settings-actions">
            {hasAnyOverride && (
              <button type="button" className="vf-settings-button" onClick={resetAll} disabled={saving}>
                全部跟随默认
              </button>
            )}
            <button type="button" className="vf-settings-button is-primary" onClick={save} disabled={saving || !changed}>
              {saving ? "保存中…" : "保存模型配置"}
            </button>
          </div>
        </>
      ) : null}
      {error && (
        <div className="vf-settings-error" role="alert">
          {error}
          <button type="button" className="vf-settings-link" onClick={loaded ? save : () => setRetry(n => n + 1)} disabled={saving}>
            {loaded ? "重试保存" : "重新读取"}
          </button>
        </div>
      )}
      {message && <p className="vf-settings-success" role="status">{message}</p>}
    </div>
  );
}
