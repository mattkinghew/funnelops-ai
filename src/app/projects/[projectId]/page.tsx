import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/mock-data";
import { calculateProjectHealth, type ProjectHealthStatus } from "@/lib/project-health";

type ProjectDetailPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { projectId } = await params;
  const project = getProjectById(projectId);

  if (!project) {
    notFound();
  }

  const health = calculateProjectHealth(project, project.tasks, project.risks);

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
        <Link href="/projects" className="text-sm font-medium text-slate-500 hover:text-slate-900">
          Back to projects
        </Link>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
              {project.client}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {project.name}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{project.summary}</p>
          </div>
          <div className="rounded-3xl bg-[var(--color-panel)] px-4 py-3 text-sm font-medium text-slate-700">
            Status: {project.status}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Panel title="Milestones">
            <div className="space-y-4">
              {project.milestones.map((milestone) => (
                <div key={milestone.name} className="rounded-3xl border border-[var(--color-border)] p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">{milestone.name}</h2>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {milestone.successCriteria}
                      </p>
                    </div>
                    <div className="text-sm text-slate-500">
                      <p>{milestone.status}</p>
                      <p className="mt-1">Due {milestone.dueDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Task List">
            <div className="grid gap-3">
              {project.tasks.map((task) => (
                <div
                  key={task.title}
                  className="flex flex-col gap-2 rounded-3xl border border-[var(--color-border)] p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{task.title}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {task.department}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-[var(--color-sidebar)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Health">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-3xl bg-[var(--color-panel)] px-4 py-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Project Health Score</p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">{health.score}</p>
                </div>
                <HealthBadge status={health.status} />
              </div>

              <div className="grid gap-3">
                {health.riskReasons.map((reason) => (
                  <div key={reason.type} className="rounded-3xl border border-[var(--color-border)] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-slate-900">{reason.label}</p>
                      <span className="text-sm font-medium text-rose-600">{reason.impact}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{reason.explanation}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Recommended PM Actions
                </h3>
                <div className="mt-3 grid gap-3">
                  {health.recommendedActions.map((action) => (
                    <div key={action.title} className="rounded-3xl bg-[var(--color-panel)] px-4 py-3">
                      <p className="text-sm font-medium text-slate-900">{action.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{action.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Department Ownership">
            <p className="text-sm leading-6 text-slate-700">{project.departmentOwner}</p>
          </Panel>

          <Panel title="Dependencies">
            <List items={project.dependencies} />
          </Panel>

          <Panel title="Risks">
            <List items={project.risks} />
          </Panel>

          <Panel title="Questions for the PM">
            <List items={project.questions} />
          </Panel>

          <Panel title="Suggested Next 3 Actions">
            <List items={project.nextActions} />
          </Panel>
        </div>
      </section>
    </div>
  );
}

type PanelProps = {
  title: string;
  children: ReactNode;
};

function Panel({ title, children }: PanelProps) {
  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

type ListProps = {
  items: string[];
};

function List({ items }: ListProps) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="rounded-3xl bg-[var(--color-panel)] px-4 py-3 text-sm leading-6 text-slate-700">
          {item}
        </li>
      ))}
    </ul>
  );
}

type HealthBadgeProps = {
  status: ProjectHealthStatus;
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
