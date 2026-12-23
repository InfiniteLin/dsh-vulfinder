import React, { useEffect, useRef, useState } from "react";
import { Download, LoaderCircle, X } from "lucide-react";
import type { DataSource, Finding, ReportKind } from "./types";
import { FindingRating } from "./FindingRating";

export function hasSettledVerification(finding?: Finding | null): boolean {
  const status = finding?.verification?.status;
  return status === "verified" || status === "rejected" || status === "inconclusive";
}

// Render the generated report's small Markdown subset as React text nodes.
// HTML from findings and evidence is never interpreted as markup.
function reportBlocks(content: string) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const key = index;
    if (!line.trim()) { index++; continue; }
    const fence = line.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);
    if (fence) {
      const code: string[] = [];
      index++;
      while (index < lines.length && lines[index] !== fence[1]) code.push(lines[index++]);
      index++;
      blocks.push(<pre key={key}>{code.join("\n")}</pre>);
    } else if (line.startsWith("# ")) {
      blocks.push(<h1 key={key}>{line.slice(2)}</h1>); index++;
    } else if (line.startsWith("## ")) {
      blocks.push(<h2 key={key}>{line.slice(3)}</h2>); index++;
    } else if (line.startsWith("### ")) {
      blocks.push(<h3 key={key}>{line.slice(4)}</h3>); index++;
    } else if (line.startsWith("> ")) {
      blocks.push(<blockquote key={key}>{line.slice(2)}</blockquote>); index++;
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].startsWith("- ")) items.push(lines[index++].slice(2));
      blocks.push(<ul key={key}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>);
    } else if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index++].replace(/^\d+\.\s+/, ""));
      }
      blocks.push(<ol key={key}>{items.map((item, i) => <li key={i}>{item}</li>)}</ol>);
    } else {
      blocks.push(<p key={key}>{line}</p>); index++;
    }
  }
  return blocks;
}

export function FindingReportPanel({
  source,
  taskId,
  finding,
  kind = "vulnerability",
  onChangeKind,
  onClose,
}: {
  source: DataSource;
  taskId: string;
  finding: Finding;
  kind?: ReportKind;
  onChangeKind?: (kind: ReportKind) => void;
  onClose: () => void;
}) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const rating = finding.rating;
  const ratingKey = rating && ("vector" in rating ? rating.vector : rating.exclusion);
  const verKey = `${finding.verification?.status ?? "unverified"}:${finding.verification?.verifiedAt ?? ""}`;
  const canShowVerification = hasSettledVerification(finding);
  const activeKind: ReportKind = kind === "verification" && canShowVerification ? "verification" : "vulnerability";
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    return () => { if (previous?.isConnected) previous.focus(); };
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setContent(""); setError(""); setLoading(true);
    const request = activeKind === "verification"
      ? source.verificationReport(taskId, finding.id, controller.signal)
      : source.report(taskId, finding.id, controller.signal);
    request
      .then(value => { if (active) setContent(value); })
      .catch(e => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, [source, taskId, finding.id, activeKind, retry, ratingKey, verKey]);
  const download = () => {
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = activeKind === "verification" ? `${finding.id}-verification.md` : `${finding.id}.md`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };
  const displayPath = activeKind === "verification"
    ? (finding.report?.verificationReportPath ?? `artifacts/verifications/${finding.id}.md`)
    : (finding.report?.path ?? `${finding.id}.md`);
  return (
    <section
      className="vf-report-panel"
      aria-label={activeKind === "verification" ? "验证报告" : "漏洞报告"}
      tabIndex={-1}
      ref={panel}
      onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); onClose(); } }}
    >
      <div className="vf-section-heading">
        <span>
          {activeKind === "verification" ? "验证报告" : "漏洞报告"}{" "}
          <small>
            {activeKind === "verification"
              ? (finding.verification?.status === "verified"
                  ? "Verifier 独立复现步骤"
                  : finding.verification?.status === "rejected"
                    ? "Verifier 未通过理由"
                    : "Verifier 复测记录")
              : `${finding.report?.origin === "verifier" ? "Verifier 复核撰写 · "
                  : finding.report?.origin === "worker" ? "Worker 撰写 · "
                    : finding.report?.origin === "draft" ? "探索初始草稿 · "
                      : finding.report?.origin === "legacy-template" ? "历史模板草稿 · "
                        : ""}标准格式`}
          </small>
        </span>
        <div className="vf-report-actions">
          {canShowVerification && onChangeKind && (
            <div className="vf-report-switch" role="tablist" aria-label="切换报告类型">
              <button
                type="button"
                role="tab"
                aria-selected={activeKind === "vulnerability"}
                className={activeKind === "vulnerability" ? "is-active" : ""}
                onClick={() => onChangeKind("vulnerability")}
              >
                漏洞报告
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeKind === "verification"}
                className={activeKind === "verification" ? "is-active" : ""}
                onClick={() => onChangeKind("verification")}
              >
                验证报告
              </button>
            </div>
          )}
          <button className="vf-text-button" disabled={loading || !!error || !content} onClick={download}>
            <Download size={13} /> 下载 Markdown
          </button>
          <button className="vf-icon-button" aria-label="关闭报告面板" onClick={onClose}><X size={15} /></button>
        </div>
      </div>
      <p className="vf-report-path" title={displayPath}>{displayPath}</p>
      <p className="vf-context-note">自动生成的内容仍需人工核实。</p>
      {!/^> 漏洞评级：/m.test(content) && <FindingRating finding={finding} />}
      {source.kind === "demo" && <p className="vf-muted">演示报告 · 不对应真实漏洞</p>}
      {loading ? <p role="status"><LoaderCircle size={14} className="vf-spin" /> 正在读取报告…</p>
        : error ? <div role="alert"><p>{error}</p><button className="vf-text-button" onClick={() => setRetry(n => n + 1)}>重试读取报告</button></div>
        : <article className="vf-report-content">{reportBlocks(content)}</article>}
    </section>
  );
}
