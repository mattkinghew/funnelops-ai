"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { projects } from "@/lib/mock-data";
import {
  generateWeeklyReport,
  type WeeklyReportResult,
  type WeeklyReportScope,
} from "@/lib/report-generator";

export default function ReportsPage() {
  const [scope, setScope] = useState<WeeklyReportScope>("ALL_PROJECTS");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id ?? "");
  const [report, setReport] = useState<WeeklyReportResult | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">("idle");
  const [copyMessage, setCopyMessage] = useState("");

  const projectOptions = useMemo(
    () => projects.map((project) => ({ value: project.id, label: `${project.client} - ${project.name}` })),
    []
  );

  useEffect(() => {
    if (copyState !== "success") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopyState("idle");
      setCopyMessage("");
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [copyState]);

  function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextReport = generateWeeklyReport({
      scope,
      projects,
      selectedProjectId: scope === "SINGLE_PROJECT" ? selectedProjectId : undefined,
    });

    setReport(nextReport);
    setCopyState("idle");
    setCopyMessage("");
  }

  async function handleCopyMarkdown() {
    if (!report) {
      return;
    }

    try {
      await navigator.clipboard.writeText(report.markdown);
      setCopyState("success");
      setCopyMessage("Copied");
    } catch {
      setCopyState("error");
      setCopyMessage("Clipboard copy failed");
    }
  }

  function handleDownloadMarkdown() {
    if (!report) {
      return;
    }

    const blob = new Blob([report.markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const selectedProject = projects.find((project) => project.id === selectedProjectId);
    const fileLabel =
      scope === "SINGLE_PROJECT" && selectedProject
        ? `-${sanitizeFilePart(selectedProject.name)}`
        : "";

    link.href = url;
    link.download = `funnelops-weekly-report${fileLabel}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
          Weekly Report Generator
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          Turn project health signals into a weekly PM operations report
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Generate a readable weekly report from current project health, risks, blockers, approvals,
          and recommended PM actions using the existing mock delivery data.
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <form
          onSubmit={handleGenerate}
          className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5"
        >
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">Report Scope</h2>
          <p className="mt-2 text-sm text-slate-600">
            Choose the project scope, then generate a weekly operations summary for PM review.
          </p>

          <div className="mt-6 space-y-4">
            <ScopeButtonGroup value={scope} onChange={setScope} />

            {scope === "SINGLE_PROJECT" ? (
              <div>
                <label className="text-sm font-medium text-slate-700">Project</label>
                <select
                  value={selectedProjectId}
                  onChange={(event) => setSelectedProjectId(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400"
                >
                  {projectOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Generate weekly report
          </button>
        </form>

        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          {!report ? (
            <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-panel)] p-8 text-sm leading-7 text-slate-600">
              Generate a weekly report from project health, risks, blockers and PM actions.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">{report.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Generated at {new Date(report.generatedAt).toLocaleString("en-US", { hour12: false })}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                  >
                    Copy Markdown
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Download Markdown
                  </button>
                </div>
              </div>

              {copyMessage ? (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm ${
                    copyState === "error"
                      ? "bg-rose-50 text-rose-700 ring-1 ring-rose-100"
                      : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                  }`}
                >
                  {copyMessage}
                </div>
              ) : null}

              <ReportSection title="Executive Summary">
                <p className="text-sm leading-7 text-slate-700">{report.summary}</p>
              </ReportSection>

              <ReportSection title="Project Highlights">
                {report.projectHighlights.length > 0 ? (
                  <div className="grid gap-4">
                    {report.projectHighlights.map((highlight) => (
                      <div key={highlight.projectId} className="rounded-3xl border border-[var(--color-border)] p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div>
                            <p className="text-sm font-medium text-amber-700">{highlight.clientName}</p>
                            <h3 className="mt-1 text-lg font-semibold text-slate-900">{highlight.projectName}</h3>
                          </div>
                          <div className="flex flex-col items-start gap-2 md:items-end">
                            <StatusBadge status={highlight.healthStatus} />
                            <p className="text-2xl font-semibold tracking-tight text-slate-950">
                              {highlight.healthScore}
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-slate-700">{highlight.topRiskReason}</p>
                        <div className="mt-4 rounded-2xl bg-[var(--color-panel)] p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                            Next priority
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-700">{highlight.nextPriority}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptySectionMessage message="No projects are included in this report scope yet." />
                )}
              </ReportSection>

              <ReportSection title="Risk Summary">
                {report.riskSummary.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {report.riskSummary.map((risk, index) => (
                      <div key={`${risk.projectName}-${risk.label}-${index}`} className="rounded-3xl bg-[var(--color-panel)] p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-900">{risk.projectName}</p>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                              risk.severity === "High"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {risk.severity}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-medium text-slate-900">{risk.label}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{risk.explanation}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptySectionMessage message="No major risk signals were found for this scope." />
                )}
              </ReportSection>

              <ReportSection title="Blocked / Pending Items">
                {report.blockedItems.length > 0 ? (
                  <div className="space-y-3">
                    {report.blockedItems.map((item, index) => (
                      <div
                        key={`${item.projectName}-${item.title}-${index}`}
                        className="rounded-3xl border border-[var(--color-border)] p-4"
                      >
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="text-sm font-medium text-amber-700">{item.projectName}</p>
                            <p className="mt-1 text-sm font-semibold text-slate-900">{item.title}</p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-[var(--color-panel)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
                              {item.itemType}
                            </span>
                            <span className="rounded-full bg-[var(--color-sidebar)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
                              {item.status}
                            </span>
                            {item.department ? (
                              <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                                {item.department}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptySectionMessage message="No blocked or pending items need PM escalation right now." />
                )}
              </ReportSection>

              <ReportSection title="Recommended PM Actions">
                {report.recommendedPmActions.length > 0 ? (
                  <div className="space-y-3">
                    {report.recommendedPmActions.map((action) => (
                      <div key={action.title} className="rounded-3xl bg-[var(--color-panel)] p-4">
                        <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{action.explanation}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptySectionMessage message="No PM actions are required for the selected scope." />
                )}
              </ReportSection>

              <ReportSection title="Markdown Preview">
                <pre className="max-h-[28rem] overflow-auto rounded-3xl bg-slate-950 p-5 text-xs leading-6 text-slate-100">
                  {report.markdown}
                </pre>
              </ReportSection>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

type ScopeButtonGroupProps = {
  value: WeeklyReportScope;
  onChange: (scope: WeeklyReportScope) => void;
};

function ScopeButtonGroup({ value, onChange }: ScopeButtonGroupProps) {
  const options: Array<{ label: string; value: WeeklyReportScope }> = [
    { label: "All Projects", value: "ALL_PROJECTS" },
    { label: "At-Risk Only", value: "AT_RISK_ONLY" },
    { label: "Single Project", value: "SINGLE_PROJECT" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            value === option.value
              ? "bg-slate-950 text-white"
              : "border border-[var(--color-border)] bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

type ReportSectionProps = {
  title: string;
  children: ReactNode;
};

function ReportSection({ title, children }: ReportSectionProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StatusBadge({ status }: { status: string }) {
  const className = {
    ON_TRACK: "bg-emerald-100 text-emerald-800",
    WATCH: "bg-amber-100 text-amber-800",
    AT_RISK: "bg-orange-100 text-orange-800",
    CRITICAL: "bg-rose-100 text-rose-800",
  }[status] ?? "bg-slate-100 text-slate-800";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${className}`}>
      {status.replace("_", " ")}
    </span>
  );
}

function EmptySectionMessage({ message }: { message: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-panel)] p-5 text-sm leading-6 text-slate-600">
      {message}
    </div>
  );
}

function sanitizeFilePart(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "weekly-report";
}
