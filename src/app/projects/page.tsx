import Link from "next/link";
import { projects } from "@/lib/mock-data";
import { calculateProjectHealth, type ProjectHealthStatus } from "@/lib/project-health";

export default function ProjectsPage() {
  const projectsWithHealth = projects.map((project) => ({
    project,
    health: calculateProjectHealth(project, project.tasks, project.risks),
  }));

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
          Projects
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          Marketing operations queue
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Review every project by status, owner, template, and execution risks before connecting real data sources.
        </p>
      </section>

      <section className="grid gap-4">
        {projectsWithHealth.map(({ project, health }) => {
          const cardTone = getProjectCardTone(health.status);

          return (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className={`rounded-[2rem] bg-white p-6 shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-md ${cardTone}`}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[var(--color-sidebar)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
                    {project.status}
                  </span>
                  <HealthBadge status={health.status} />
                  <span className="text-sm font-medium text-slate-500">{project.client}</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                  {project.name}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{project.summary}</p>
              </div>

              <div className="grid gap-3 rounded-3xl bg-[var(--color-panel)] p-4 text-sm text-slate-700 sm:grid-cols-4 lg:w-[32rem] lg:grid-cols-1">
                <InfoRow label="Health Score" value={String(health.score)} />
                <InfoRow label="Health Status" value={health.status.replace("_", " ")} />
                <InfoRow label="Owner" value={project.departmentOwner} />
                <InfoRow label="SOP" value={project.sopTemplate} />
                <InfoRow label="Top Risk" value={health.riskReasons[0]?.label ?? "None"} />
              </div>
            </div>
          </Link>
          );
        })}
      </section>
    </div>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-900">{value}</p>
    </div>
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
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${className}`}>
      {status.replace("_", " ")}
    </span>
  );
}

function getProjectCardTone(status: ProjectHealthStatus) {
  if (status === "CRITICAL") {
    return "ring-rose-200";
  }

  if (status === "AT_RISK") {
    return "ring-orange-200";
  }

  return "ring-black/5";
}
