import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  CopyCheck,
  FileWarning,
  History,
  LoaderCircle,
  MessageSquareText,
  Send,
  Wrench,
  XCircle,
} from "lucide-react";
import type { Finding, HumanReview, HumanReviewStatus } from "./types";

export interface HumanReviewOption {
  value: HumanReviewStatus;
  label: string;
  shortLabel: string;
  description: string;
  tone: "neutral" | "success" | "danger" | "muted" | "warning" | "indigo" | "info";
}

export const HUMAN_REVIEW_OPTIONS: readonly HumanReviewOption[] = [
  {
    value: "pending",
    label: "待人工复核",
    shortLabel: "待复核",
    description: "尚未进行人工判断",
    tone: "neutral",
  },
  {
    value: "confirmed",
    label: "人工确认",
    shortLabel: "人工确认",
    description: "已确认结论",
    tone: "success",
  },
  {
    value: "false_positive",
    label: "误报",
    shortLabel: "误报",
    description: "人工判断结论不成立",
    tone: "danger",
  },
  {
    value: "duplicate",
    label: "重复",
    shortLabel: "重复",
    description: "与已有记录重复",
    tone: "muted",
  },
  {
    value: "insufficient_evidence",
    label: "证据不足",
    shortLabel: "证据不足",
    description: "当前材料不足以判断",
    tone: "warning",
  },
  {
    value: "fixed",
    label: "已修复",
    shortLabel: "已修复",
    description: "问题已经修复",
    tone: "indigo",
  },
  {
    value: "submitted",
    label: "已提交",
    shortLabel: "已提交",
    description: "已提交给维护者",
    tone: "info",
  },
] as const;

export const HUMAN_REVIEW_META: Record<HumanReviewStatus, HumanReviewOption> =
  Object.fromEntries(HUMAN_REVIEW_OPTIONS.map((o) => [o.value, o])) as Record<
    HumanReviewStatus,
    HumanReviewOption
  >;

export const HUMAN_REVIEW_RANK: Record<HumanReviewStatus, number> = {
  confirmed: 0,
  submitted: 1,
  fixed: 2,
  pending: 3,
  insufficient_evidence: 4,
  duplicate: 5,
  false_positive: 6,
};

export function getHumanReview(finding: Finding): HumanReview {
  if (finding.humanReview) {
    return finding.humanReview;
  }
  if (finding.humanVerified) {
    return {
      status: "confirmed",
      note: "",
      reviewedAt: finding.humanVerifiedAt ?? null,
      history: finding.humanVerifiedAt
        ? [
            {
              at: finding.humanVerifiedAt,
              fromStatus: "pending",
              toStatus: "confirmed",
              note: "",
            },
          ]
        : [],
    };
  }
  return {
    status: "pending",
    note: "",
    reviewedAt: null,
    history: [],
  };
}

export function HumanReviewIcon({ status, size = 12 }: { status: HumanReviewStatus; size?: number }) {
  switch (status) {
    case "confirmed":
      return <CheckCircle2 size={size} />;
    case "false_positive":
      return <XCircle size={size} />;
    case "duplicate":
      return <CopyCheck size={size} />;
    case "insufficient_evidence":
      return <FileWarning size={size} />;
    case "fixed":
      return <Wrench size={size} />;
    case "submitted":
      return <Send size={size} />;
    default:
      return <Clock size={size} />;
  }
}

export function HumanReviewBadge({ review }: { review: HumanReview }) {
  const meta = HUMAN_REVIEW_META[review.status] ?? HUMAN_REVIEW_META.pending;
  const timeText =
    review.reviewedAt && !Number.isNaN(Date.parse(review.reviewedAt))
      ? new Date(review.reviewedAt).toLocaleString("zh-CN")
      : null;
  return (
    <span
      className={`vf-hr-badge is-${review.status}`}
      title={timeText ? `${meta.label} · 审核时间：${timeText}` : `${meta.label} · ${meta.description}`}
    >
      <HumanReviewIcon status={review.status} size={11} />
      {meta.label}
    </span>
  );
}

export function HumanReviewSummaryBar({ findings }: { findings: readonly Finding[] }) {
  if (!findings.length) return null;
  const counts: Record<HumanReviewStatus, number> = {
    pending: 0,
    confirmed: 0,
    false_positive: 0,
    duplicate: 0,
    insufficient_evidence: 0,
    fixed: 0,
    submitted: 0,
  };
  for (const f of findings) {
    const st = getHumanReview(f).status;
    counts[st] = (counts[st] ?? 0) + 1;
  }
  const reviewed = findings.length - counts.pending;
  const validConfirmed = counts.confirmed + counts.fixed + counts.submitted;
  const fpRate = reviewed > 0 ? `${((counts.false_positive / reviewed) * 100).toFixed(1)}%` : "—";
  const confirmRate = reviewed > 0 ? `${((validConfirmed / reviewed) * 100).toFixed(1)}%` : "—";

  return (
    <div className="vf-hr-stats" aria-label="人工审核统计">
      <div className="vf-hr-stat">
        <span>已人工复核</span>
        <strong>
          {reviewed} / {findings.length}
        </strong>
      </div>
      <div className="vf-hr-stat is-success">
        <span>有效确认</span>
        <strong>
          {validConfirmed}
          <small>{confirmRate}</small>
        </strong>
      </div>
      <div className="vf-hr-stat is-danger">
        <span>误报率</span>
        <strong>
          {fpRate}
          <small>{counts.false_positive} 条误报</small>
        </strong>
      </div>
      <div className="vf-hr-stat is-info">
        <span>已提交 / 已修复</span>
        <strong>
          {counts.submitted} / {counts.fixed}
        </strong>
      </div>
    </div>
  );
}

export function HumanReviewEditor({
  finding,
  readOnly = false,
  saving = false,
  onSave,
}: {
  finding: Finding;
  readOnly?: boolean;
  saving?: boolean;
  onSave: (update: { status: HumanReviewStatus; note: string }) => Promise<void> | void;
}) {
  const review = getHumanReview(finding);
  const [status, setStatus] = useState<HumanReviewStatus>(review.status);
  const [note, setNote] = useState(review.note);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setStatus(review.status);
    setNote(review.note);
  }, [finding.id, review.status, review.note, review.reviewedAt]);

  const dirty = status !== review.status || note.trim() !== review.note.trim();
  const selectedMeta = HUMAN_REVIEW_META[status] ?? HUMAN_REVIEW_META.pending;

  const handleSave = async () => {
    if (readOnly || saving || !dirty) return;
    await onSave({ status, note: note.trim() });
  };

  return (
    <section className="vf-hr-editor" aria-label="人工审核管理">
      <div className="vf-hr-top-bar">
        <div className="vf-hr-select-group">
          <label className="vf-hr-field-label" htmlFor={`hr-status-${finding.id}`}>
            审核状态
          </label>
          <div className={`vf-hr-select-wrap is-${status}`}>
            <span className="vf-hr-select-icon" aria-hidden="true">
              <HumanReviewIcon status={status} size={13} />
            </span>
            <select
              id={`hr-status-${finding.id}`}
              className="vf-hr-select"
              disabled={readOnly || saving}
              value={status}
              onChange={(e) => setStatus(e.target.value as HumanReviewStatus)}
            >
              {HUMAN_REVIEW_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}（{opt.description}）
                </option>
              ))}
            </select>
          </div>
          <span className="vf-hr-status-desc">{selectedMeta.description}</span>
        </div>

        {review.reviewedAt && (
          <time className="vf-hr-reviewed-at" dateTime={review.reviewedAt}>
            上次审核：{new Date(review.reviewedAt).toLocaleString("zh-CN")}
          </time>
        )}
      </div>

      {readOnly && (
        <p className="vf-hr-readonly-note">
          <AlertTriangle size={12} /> 归档只读模式，不可修改人工审核状态与备注。
        </p>
      )}

      <div className="vf-hr-note-field">
        <label className="vf-hr-field-label" htmlFor={`hr-note-${finding.id}`}>
          <MessageSquareText size={12} /> 人工备注
        </label>
        <textarea
          id={`hr-note-${finding.id}`}
          rows={3}
          disabled={readOnly || saving}
          placeholder="记录复现结果、误报理由、关联重复编号、Issue/CVE 提交单号或修复 commit…（Ctrl+Enter 快捷保存）"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && dirty && !readOnly && !saving) {
              e.preventDefault();
              void handleSave();
            }
          }}
        />
      </div>

      <div className="vf-hr-editor-footer">
        <button
          type="button"
          className="vf-text-button"
          onClick={() => setShowHistory((v) => !v)}
        >
          <History size={12} />
          修改历史 ({review.history.length})
        </button>

        {!readOnly && (
          <div className="vf-hr-editor-actions">
            {dirty && (
              <button
                type="button"
                className="vf-hr-cancel-btn"
                disabled={saving}
                onClick={() => {
                  setStatus(review.status);
                  setNote(review.note);
                }}
              >
                还原
              </button>
            )}
            <button
              type="button"
              className="vf-hr-save-btn"
              disabled={saving || !dirty}
              onClick={() => void handleSave()}
            >
              {saving ? <LoaderCircle size={12} className="vf-spin" /> : <CheckCircle2 size={12} />}
              {saving ? "保存中…" : "保存审核"}
            </button>
          </div>
        )}
      </div>

      {showHistory && (
        <div className="vf-hr-history">
          {!review.history.length ? (
            <p className="vf-muted">暂无人工审核修改记录。</p>
          ) : (
            [...review.history].reverse().map((entry, idx) => (
              <div className="vf-hr-history-item" key={`${entry.at}-${idx}`}>
                <div className="vf-hr-history-top">
                  <span>
                    <b>{HUMAN_REVIEW_META[entry.fromStatus]?.label ?? entry.fromStatus}</b>
                    {" → "}
                    <b>{HUMAN_REVIEW_META[entry.toStatus]?.label ?? entry.toStatus}</b>
                  </span>
                  <time>{new Date(entry.at).toLocaleString("zh-CN")}</time>
                </div>
                {entry.note && <p>{entry.note}</p>}
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
