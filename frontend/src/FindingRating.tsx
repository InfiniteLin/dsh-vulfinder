import React from "react";
import type { Finding } from "./types";

const tiers: Record<string, string> = {
  critical: "危急", high: "高危", medium: "中危", low: "低危", info: "信息",
};

const exclusions: Record<string, string> = {
  not_exploitable: "不可利用",
  public_poc: "已有公开 PoC",
  theoretical: "纯理论",
  not_reproducible: "不可复现",
  rejected: "独立复核未通过",
};

export function FindingRating({ finding }: { finding: Finding }) {
  const { rating, severity, estimate, verification } = finding;
  if (rating && "score" in rating) {
    return (
      <span className={`vf-severity sev-${severity}`} title={rating.vector}>
        {tiers[severity ?? ""]} · CVSS 3.1 {rating.score.toFixed(1)}
      </span>
    );
  }
  if (rating && "exclusion" in rating) {
    return <span className="vf-severity sev-neutral">不计 · {exclusions[rating.exclusion] ?? "已排除"}</span>;
  }
  if (verification?.status === "skipped") {
    return (
      <span className="vf-severity sev-neutral" title={estimate?.vector ?? verification.notes ?? undefined}>
        {estimate ? `预估 ${estimate.score.toFixed(1)} · 未复核` : "低价值 · 未复核"}
      </span>
    );
  }
  if (estimate) {
    return (
      <span className="vf-severity sev-neutral" title={estimate.vector}>
        未评级 · 预估 {estimate.score.toFixed(1)}
      </span>
    );
  }
  const legacyTier = tiers[severity ?? ""];
  return <span className="vf-severity sev-neutral">{legacyTier ? `旧评级 · ${legacyTier}` : "未评级"}</span>;
}
