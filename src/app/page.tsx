"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/mock-data";
import {
  calculateProjectHealth,
  type ProjectHealthResult,
  type ProjectHealthStatus,
} from "@/lib/project-health";

export default function Home() {
  const activeProjects = projects.filter((project) => project.status === "Active").length;
  const blockedProjects = projects.filter((project) => project.status === "Blocked").length;
  const totalTasks = projects.reduce((count, project) => count + project.tasks.length, 0);
  const [healthFilter, setHealthFilter] = useState<HealthFilter>("ALL");

  const projectsWithHealth = projects
    .map((project) => ({
      project,
      health: calculateProjectHealth(project, project.tasks, project.risks),
    }));
  const activeProjectHealth = projectsWithHealth.filter(({ project }) => project.status === "Active");
  const filteredProjectHealth = activeProjectHealth.filter(({ health }) =>
    healthFilter === "ALL" ? true : health.status === healthFilter
  );
  const topAtRiskProjects = [...projectsWithHealth]
    .sort((left, right) => left.health.score - right.health.score)
    .slice(0, 3);
  const dailyPmTriageProjects = [...projectsWithHealth]
    .filter(({ health }) => health.status !== "ON_TRACK")
    .sort((left, right) => compareTriagePriority(left.health, right.health))
    .slice(0, 3);
  const summaryLine = buildSummaryLine(healthFilter, filteredProjectHealth.length);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_55%,#f8fafc_100%)] p-8 shadow-sm ring-1 ring-black/5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
            Dashboard
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900">
            Keep funnel, content, webinar, and delivery projects moving with fewer hidden blockers.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            This starter uses mock project data so you can shape workflows before wiring a database.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              View projects
            </Link>
            <div className="rounded-full border border-[var(--color-border)] bg-white px-5 py-3 text-sm font-medium text-slate-600">
              Database not connected
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <DashboardCard label="Active Projects" value={String(activeProjects)} helper="Execution in motion" />
          <DashboardCard label="Blocked Projects" value={String(blockedProjects)} helper="Needs PM attention" />
          <DashboardCard label="Open Tasks" value={String(totalTasks)} helper="Across all departments" />
        </div>
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Daily PM Triage
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              Projects that need attention today
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Focus on the highest-risk delivery work first, then use the health view below to triage the rest.
            </p>
          </div>
          <p className="text-sm text-slate-500">Top 3 projects, prioritized by health status and score.</p>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-3">
          {dailyPmTriageProjects.map(({ project, health }) => (
            <div
              key={project.id}
              className={`rounded-3xl p-5 ring-1 ${getTriageCardClassName(health.status)}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-amber-700">{project.client}</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">{project.name}</h3>
                </div>
                <div className="text-right">
                  <HealthBadge status={health.status} />
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{health.score}</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-white/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Top risk reason
                </p>
                <p className="mt-2 text-sm font-medium text-slate-900">
                  {health.riskReasons[0]?.label ?? "No major risk reason"}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {health.riskReasons[0]?.explanation ?? "This project currently has no active deductions."}
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {health.recommendedActions.slice(0, 2).map((action) => (
                  <div key={action.title} className="rounded-2xl bg-white/80 p-4">
                    <p className="text-sm font-medium text-slate-900">{action.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{action.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.95fr]">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Project Snapshot
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Priority pipeline
              </h2>
            </div>
            <Link href="/projects" className="text-sm font-medium text-slate-700 hover:text-slate-950">
              See all
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block rounded-3xl border border-[var(--color-border)] p-5 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-medium text-amber-700">{project.client}</p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">{project.name}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{project.summary}</p>
                  </div>
                  <span className="w-fit rounded-full bg-[var(--color-sidebar)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {project.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-[var(--color-panel)] p-6 shadow-sm ring-1 ring-black/5">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            PM Checklist
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Suggested next actions
          </h2>
          <div className="mt-6 space-y-4">
            {projects[0].nextActions.map((action, index) => (
              <div key={action} className="rounded-3xl bg-white p-4 ring-1 ring-black/5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Action {index + 1}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{action}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Project Health Overview
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Active delivery watchlist
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{summaryLine}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {healthFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setHealthFilter(filter.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    healthFilter === filter.value
                      ? "bg-slate-950 text-white"
                      : "border border-[var(--color-border)] bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {filteredProjectHealth.map(({ project, health }) => (
              <div key={project.id} className="rounded-3xl border border-[var(--color-border)] p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-medium text-amber-700">{project.client}</p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">{project.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
                  </div>
                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <HealthBadge status={health.status} />
                    <p className="text-3xl font-semibold tracking-tight text-slate-950">{health.score}</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {health.riskReasons.slice(0, 2).map((reason) => (
                    <div key={reason.type} className="rounded-2xl bg-[var(--color-panel)] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {reason.label}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">{reason.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {filteredProjectHealth.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-panel)] p-6 text-sm leading-6 text-slate-600">
                No active projects match the selected health status today.
              </div>
            ) : null}
          </div>
        </div>

        <div className="rounded-[2rem] bg-[var(--color-panel)] p-6 shadow-sm ring-1 ring-black/5">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Top At-Risk Projects
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Lowest health scores
          </h2>
          <div className="mt-6 space-y-4">
            {topAtRiskProjects.map(({ project, health }) => (
              <div key={project.id} className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-amber-700">{project.client}</p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900">{project.name}</h3>
                  </div>
                  <div className="text-right">
                    <HealthBadge status={health.status} />
                    <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{health.score}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {health.recommendedActions.slice(0, 2).map((action) => (
                    <div key={action.title} className="rounded-2xl bg-[var(--color-panel)] p-3">
                      <p className="text-sm font-medium text-slate-900">{action.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{action.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

type HealthFilter = "ALL" | ProjectHealthStatus;

const healthFilters: Array<{ label: string; value: HealthFilter }> = [
  { label: "All", value: "ALL" },
  { label: "On Track", value: "ON_TRACK" },
  { label: "Watch", value: "WATCH" },
  { label: "At Risk", value: "AT_RISK" },
  { label: "Critical", value: "CRITICAL" },
];

type DashboardCardProps = {
  label: string;
  value: string;
  helper: string;
};

function DashboardCard({ label, value, helper }: DashboardCardProps) {
  return (
    <div className="rounded-[1.75rem] bg-white p-5 shadow-sm ring-1 ring-black/5">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{helper}</p>
    </div>
  );
}

type HealthBadgeProps = {
  status: ProjectHealthResult["status"];
};

function HealthBadge({ status }: HealthBadgeProps) {
  const className = {
    ON_TRACK: "bg-emerald-100 text-emerald-800",
    WATCH: "bg-amber-100 text-amber-800",
    AT_RISK: "bg-orange-100 text-orange-800",
    CRITICAL: "bg-rose-100 text-rose-800",
  }[status];

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${className}`}>
      {status.replace("_", " ")}
    </span>
  );
}

function compareTriagePriority(left: ProjectHealthResult, right: ProjectHealthResult) {
  const statusWeight = {
    CRITICAL: 0,
    AT_RISK: 1,
    WATCH: 2,
    ON_TRACK: 3,
  };

  const statusDifference = statusWeight[left.status] - statusWeight[right.status];

  if (statusDifference !== 0) {
    return statusDifference;
  }

  return left.score - right.score;
}

function buildSummaryLine(filter: HealthFilter, count: number) {
  if (filter === "ALL") {
    return `Showing ${count} active projects across all health states.`;
  }

  return `Showing ${count} ${formatHealthLabel(filter).toLowerCase()} projects that need PM follow-up.`;
}

function formatHealthLabel(status: ProjectHealthStatus) {
  return status.replace("_", " ");
}

function getTriageCardClassName(status: ProjectHealthStatus) {
  if (status === "CRITICAL") {
    return "border-rose-200 bg-rose-50/80";
  }

  if (status === "AT_RISK") {
    return "border-orange-200 bg-orange-50/80";
  }

  if (status === "WATCH") {
    return "border-amber-200 bg-amber-50/80";
  }

  return "border-[var(--color-border)] bg-white";
}
