import React, { useEffect, useState } from "react";
import type { ConsolePlacement, DataSource } from "./types";
import { isConsolePlacement, placementStore, useConsolePlacement } from "./placement";

export const PLACEMENT_OPTIONS: readonly {
  value: ConsolePlacement;
  title: string;
  desc: string;
}[] = [
  {
    value: "both",
    title: "同时显示（中间对话区 + 右侧边栏）",
    desc: "在对话区上方标签栏（对话 / 轨迹 / 漏洞控制台）与右侧边栏同时保留入口，随时按需切换。",
  },
  {
    value: "center",
    title: "仅中间对话区（上方标签切换）",
    desc: "仅在中间对话区上方标签栏显示「漏洞控制台」，隐藏右侧边栏入口以释放侧栏宽度。",
  },
  {
    value: "sidebar",
    title: "仅右侧边栏",
    desc: "仅保留原有的右侧边栏「漏洞控制台」方案，不在中间对话区上方显示标签。",
  },
];

export function PlacementSettingsPanel({
  source,
  onSaved,
}: {
  source: DataSource;
  onSaved?: () => void;
}) {
  const livePlacement = useConsolePlacement();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    source
      .settings()
      .then((settings) => {
        if (!cancelled && isConsolePlacement(settings.consolePlacement)) {
          placementStore.set(settings.consolePlacement);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [source]);

  const selectPlacement = async (next: ConsolePlacement) => {
    if (saving || next === livePlacement) return;
    const previous = livePlacement;
    setSaving(true);
    setError("");
    setMessage("");
    // Apply optimistically so switching from sidebar <-> center feels instant.
    placementStore.set(next);
    try {
      const result = await source.configurePlacement(next);
      placementStore.set(result.consolePlacement);
      const label = PLACEMENT_OPTIONS.find((item) => item.value === result.consolePlacement)?.title ?? result.consolePlacement;
      setMessage(`已切换为「${label}」，当前界面已即时生效。`);
      onSaved?.();
    } catch (err) {
      placementStore.set(previous);
      setError((err as Error).message || "保存显示位置失败");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vf-settings-form">
      <div className="vf-settings-section-head">
        <h3>控制台显示位置</h3>
      </div>
      <p className="vf-settings-hint">
        选择「漏洞控制台」在 DeepSeek Harness 中的挂载位置。切换后无需重启客户端即可立即生效。
      </p>
      <div className="vf-settings-presets" role="radiogroup" aria-label="控制台显示位置">
        {PLACEMENT_OPTIONS.map((option) => {
          const active = livePlacement === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={saving}
              className={`vf-settings-preset ${active ? "is-active" : ""}`}
              onClick={() => void selectPlacement(option.value)}
            >
              <strong>{option.title}</strong>
              <span>{option.desc}</span>
            </button>
          );
        })}
      </div>
      {message && (
        <p className="vf-settings-success" role="status">
          {message}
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
