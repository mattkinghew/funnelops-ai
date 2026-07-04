"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  BriefInput,
  GeneratedProjectPlan,
  GeneratedRisk,
  GeneratedTask,
  generateMockProjectPlan,
} from "@/lib/ai-brief-generator";

const initialForm: BriefInput = {
  clientName: "",
  projectType: "",
  campaignGoal: "",
  targetAudience: "",
  offerProduct: "",
  deadline: "",
  requiredDeliverables: "",
  notes: "",
};

type ExportPayload = {
  schemaVersion: string;
  generatedAt: string;
  sourceBrief: {
    clientName: string;
    projectType: string;
    campaignGoal: string;
    targetAudience: string;
    offer: string;
    deadline: string;
    deliverables: string;
    notes: string;
  };
  projectPlan: GeneratedProjectPlan;
};

export default function AiBriefPage() {
  const [form, setForm] = useState<BriefInput>(initialForm);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedProjectPlan | null>(null);
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">("idle");
  const [copyMessage, setCopyMessage] = useState("");

  function handleChange(field: keyof BriefInput, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneratedPlan(generateMockProjectPlan(form));
    setGeneratedAt(new Date().toISOString());
    setCopyState("idle");
    setCopyMessage("");
  }

  const exportPayload: ExportPayload | null =
    !generatedPlan || !generatedAt
      ? null
      : {
          schemaVersion: "funnelops.plan.v0.2.1",
          generatedAt,
          sourceBrief: {
            clientName: form.clientName,
            projectType: form.projectType,
            campaignGoal: form.campaignGoal,
            targetAudience: form.targetAudience,
            offer: form.offerProduct,
            deadline: form.deadline,
            deliverables: form.requiredDeliverables,
            notes: form.notes,
          },
          projectPlan: generatedPlan,
        };

  const jsonPreview = exportPayload ? JSON.stringify(exportPayload, null, 2) : "";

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

  async function handleCopyJson() {
    if (!jsonPreview) {
      return;
    }

    try {
      await navigator.clipboard.writeText(jsonPreview);
      setCopyState("success");
      setCopyMessage("Copied");
    } catch {
      setCopyState("error");
      setCopyMessage("Clipboard copy failed");
    }
  }

  function handleDownloadJson() {
    if (!exportPayload) {
      return;
    }

    const blob = new Blob([jsonPreview], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const fileLabel = sanitizeFilePart(form.clientName || form.projectType || "project-plan");

    link.href = url;
    link.download = `funnelops-plan-${fileLabel}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
          AI Brief Builder
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          Turn a messy marketing brief into a structured execution plan
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Enter the brief details, generate a mock structured plan, and use it to align PM, funnel,
          content, ads, and operations teams before any real API or database is connected.
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form
          onSubmit={handleGenerate}
          className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Brief Input</h2>
              <p className="mt-2 text-sm text-slate-600">
                Capture the minimum planning inputs before generating a structured mock plan.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <FormField
              label="Client name"
              value={form.clientName}
              onChange={(value) => handleChange("clientName", value)}
              placeholder="Northstar Coaching"
            />
            <FormField
              label="Project type"
              value={form.projectType}
              onChange={(value) => handleChange("projectType", value)}
              placeholder="Webinar funnel refresh"
            />
            <FormField
              label="Campaign goal"
              value={form.campaignGoal}
              onChange={(value) => handleChange("campaignGoal", value)}
              placeholder="Increase qualified webinar registrations"
            />
            <FormField
              label="Target audience"
              value={form.targetAudience}
              onChange={(value) => handleChange("targetAudience", value)}
              placeholder="Coaches and consultants with warm email list"
            />
            <FormField
              label="Offer / product"
              value={form.offerProduct}
              onChange={(value) => handleChange("offerProduct", value)}
              placeholder="High-ticket group coaching program"
            />
            <FormField
              label="Deadline"
              type="date"
              value={form.deadline}
              onChange={(value) => handleChange("deadline", value)}
            />
            <TextAreaField
              label="Required deliverables"
              value={form.requiredDeliverables}
              onChange={(value) => handleChange("requiredDeliverables", value)}
              placeholder={"Landing page update\nReminder email sequence\nAd creative brief"}
            />
            <TextAreaField
              label="Notes / raw brief"
              value={form.notes}
              onChange={(value) => handleChange("notes", value)}
              placeholder="Paste client notes, approval context, blockers, and raw project brief here."
              rows={6}
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Generate structured plan
          </button>
        </form>

        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          {!generatedPlan ? (
            <EmptyState />
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">Structured Output</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Export this plan as valid JSON for PM handoff, automation, or future database use.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                  >
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Download JSON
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

              <SectionBlock title="Project Summary">
                <p className="text-sm leading-7 text-slate-700">{generatedPlan.projectSummary}</p>
              </SectionBlock>

              <SectionBlock title="Recommended SOP">
                <div className="rounded-3xl bg-[var(--color-panel)] px-4 py-3 text-sm font-medium text-slate-800">
                  {generatedPlan.recommendedSop}
                </div>
              </SectionBlock>

              <SectionBlock title="Milestones">
                <div className="grid gap-3">
                  {generatedPlan.milestones.map((milestone) => (
                    <div key={milestone.title} className="rounded-3xl border border-[var(--color-border)] p-4">
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">{milestone.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {milestone.successCriteria}
                          </p>
                        </div>
                        <div className="text-sm text-slate-500">
                          <p>{milestone.owner}</p>
                          <p className="mt-1">{milestone.targetDate}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionBlock>

              <SectionBlock title="Tasks">
                <div className="grid gap-3">
                  {generatedPlan.tasks.map((task) => (
                    <TaskCard key={`${task.department}-${task.title}`} task={task} />
                  ))}
                </div>
              </SectionBlock>

              <SectionBlock title="Risks">
                <div className="grid gap-3">
                  {generatedPlan.risks.map((risk) => (
                    <RiskCard key={`${risk.type}-${risk.description}`} risk={risk} />
                  ))}
                </div>
              </SectionBlock>

              <SectionBlock title="Questions for PM">
                <BulletList items={generatedPlan.questionsForPm} />
              </SectionBlock>

              <SectionBlock title="Next 3 Actions">
                <BulletList items={generatedPlan.nextActions} />
              </SectionBlock>

              <SectionBlock title="JSON Preview">
                <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-slate-950">
                  <div className="border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                    funnelops.plan.v0.2.1
                  </div>
                  <pre className="max-h-[26rem] overflow-auto px-4 py-4 text-xs leading-6 text-slate-100">
                    {jsonPreview}
                  </pre>
                </div>
              </SectionBlock>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "date";
};

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: FormFieldProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
      />
    </label>
  );
}

type TextAreaFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
};

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
      />
    </label>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full min-h-[32rem] flex-col items-center justify-center rounded-[1.75rem] bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_60%,#f8fafc_100%)] px-8 text-center ring-1 ring-black/5">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">Empty State</p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
        Turn client chaos into an execution-ready plan
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
        This tool helps PMs convert raw notes, loose client requests, and incomplete campaign
        briefs into a structured plan with milestones, tasks, risks, and next actions.
      </p>
    </div>
  );
}

type SectionBlockProps = {
  title: string;
  children: ReactNode;
};

function SectionBlock({ title, children }: SectionBlockProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

type TaskCardProps = {
  task: GeneratedTask;
};

function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="rounded-3xl border border-[var(--color-border)] p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            {task.department}
          </p>
        </div>
        <div className="rounded-full bg-[var(--color-sidebar)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
          {task.priority}
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <TaskMeta label="Estimated Hours" value={String(task.estimatedHours)} />
        <TaskMeta label="Depends On" value={task.dependsOn} />
        <TaskMeta label="Risk" value={task.risk} />
      </div>
    </div>
  );
}

type TaskMetaProps = {
  label: string;
  value: string;
};

function TaskMeta({ label, value }: TaskMetaProps) {
  return (
    <div className="rounded-2xl bg-[var(--color-panel)] p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  );
}

type RiskCardProps = {
  risk: GeneratedRisk;
};

function RiskCard({ risk }: RiskCardProps) {
  return (
    <div className="rounded-3xl border border-[var(--color-border)] p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{risk.type}</p>
          <h3 className="mt-2 text-sm font-semibold text-slate-900">{risk.severity} severity</h3>
        </div>
        <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
          {risk.severity}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-700">{risk.description}</p>
      <div className="mt-4 rounded-2xl bg-[var(--color-panel)] p-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Mitigation</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{risk.mitigation}</p>
      </div>
    </div>
  );
}

type BulletListProps = {
  items: string[];
};

function BulletList({ items }: BulletListProps) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <div key={item} className="rounded-3xl bg-[var(--color-panel)] px-4 py-3 text-sm leading-6 text-slate-700">
          {item}
        </div>
      ))}
    </div>
  );
}

function sanitizeFilePart(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "project-plan";
}
