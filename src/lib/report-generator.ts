import type { Project } from "@/lib/mock-data";
import {
  calculateProjectHealth,
  type ProjectHealthResult,
  type ProjectHealthStatus,
  type ProjectRiskReason,
  type RecommendedPmAction,
} from "@/lib/project-health";

export type WeeklyReportScope = "ALL_PROJECTS" | "AT_RISK_ONLY" | "SINGLE_PROJECT";

export type WeeklyReportInput = {
  scope: WeeklyReportScope;
  projects: Project[];
  selectedProjectId?: string;
};

export type WeeklyReportResult = {
  title: string;
  generatedAt: string;
  summary: string;
  projectHighlights: Array<{
    projectId: string;
    projectName: string;
    clientName: string;
    projectStatus: Project["status"];
    healthScore: number;
    healthStatus: ProjectHealthStatus;
    topRiskReason: string;
    nextPriority: string;
  }>;
  riskSummary: Array<{
    projectName: string;
    label: string;
    severity: "High" | "Medium";
    count: number;
    explanation: string;
  }>;
  blockedItems: Array<{
    projectName: string;
    itemType: "Project" | "Task";
    title: string;
    status: string;
    department?: string;
  }>;
  recommendedPmActions: RecommendedPmAction[];
  markdown: string;
};

type ProjectWithHealth = {
  project: Project;
  health: ProjectHealthResult;
};

export function generateWeeklyReport(input: WeeklyReportInput): WeeklyReportResult {
  const generatedAt = new Date().toISOString();
  const scopedProjects = selectProjectsByScope(input);
  const projectsWithHealth = scopedProjects
    .map((project) => ({
      project,
      health: calculateProjectHealth(project, project.tasks, project.risks),
    }))
    .sort((left, right) => left.health.score - right.health.score);

  const title = buildTitle(input.scope, projectsWithHealth[0]?.project.name);
  const summary = buildSummary(input.scope, projectsWithHealth);
  const projectHighlights = buildProjectHighlights(projectsWithHealth);
  const riskSummary = buildRiskSummary(projectsWithHealth);
  const blockedItems = buildBlockedItems(projectsWithHealth);
  const recommendedPmActions = buildRecommendedPmActions(projectsWithHealth);
  const nextWeekPriorities = buildNextWeekPriorities(projectsWithHealth);
  const markdown = buildMarkdown({
    title,
    summary,
    projectHighlights,
    riskSummary,
    blockedItems,
    recommendedPmActions,
    nextWeekPriorities,
    generatedAt,
  });

  return {
    title,
    generatedAt,
    summary,
    projectHighlights,
    riskSummary,
    blockedItems,
    recommendedPmActions,
    markdown,
  };
}

function selectProjectsByScope(input: WeeklyReportInput) {
  const projectsWithHealth = input.projects.map((project) => ({
    project,
    health: calculateProjectHealth(project, project.tasks, project.risks),
  }));

  if (input.scope === "SINGLE_PROJECT") {
    return projectsWithHealth
      .filter(({ project }) => project.id === input.selectedProjectId)
      .map(({ project }) => project);
  }

  if (input.scope === "AT_RISK_ONLY") {
    return projectsWithHealth
      .filter(({ health }) => health.status === "AT_RISK" || health.status === "CRITICAL")
      .map(({ project }) => project);
  }

  return input.projects;
}

function buildTitle(scope: WeeklyReportScope, projectName?: string) {
  if (scope === "SINGLE_PROJECT") {
    return projectName ? `Weekly Report - ${projectName}` : "Weekly Report - Single Project";
  }

  if (scope === "AT_RISK_ONLY") {
    return "Weekly Report - At-Risk Projects";
  }

  return "Weekly Operations Report";
}

function buildSummary(scope: WeeklyReportScope, projectsWithHealth: ProjectWithHealth[]) {
  if (projectsWithHealth.length === 0) {
    return "No projects matched the selected report scope this week.";
  }

  const criticalCount = projectsWithHealth.filter(({ health }) => health.status === "CRITICAL").length;
  const atRiskCount = projectsWithHealth.filter(({ health }) => health.status === "AT_RISK").length;
  const blockedCount = projectsWithHealth.filter(({ project }) => project.status === "Blocked").length;
  const averageHealthScore = Math.round(
    projectsWithHealth.reduce((total, item) => total + item.health.score, 0) / projectsWithHealth.length
  );
  const scopeLabel = {
    ALL_PROJECTS: "all active and review-stage delivery work",
    AT_RISK_ONLY: "projects that already need PM intervention",
    SINGLE_PROJECT: "the selected project",
  }[scope];

  return `This week's report covers ${scopeLabel}. ${projectsWithHealth.length} projects are included, with an average health score of ${averageHealthScore}. ${criticalCount} critical projects, ${atRiskCount} at-risk projects, and ${blockedCount} blocked projects need close PM follow-up.`;
}

function buildProjectHighlights(projectsWithHealth: ProjectWithHealth[]) {
  return projectsWithHealth.map(({ project, health }) => ({
    projectId: project.id,
    projectName: project.name,
    clientName: project.client,
    projectStatus: project.status,
    healthScore: health.score,
    healthStatus: health.status,
    topRiskReason: health.riskReasons[0]?.explanation ?? "No major risk reason identified this week.",
    nextPriority: project.nextActions[0] ?? "Maintain the current delivery cadence and monitor approvals.",
  }));
}

function buildRiskSummary(projectsWithHealth: ProjectWithHealth[]) {
  return projectsWithHealth.flatMap(({ project, health }) =>
    health.riskReasons.slice(0, 2).map((reason) => ({
      projectName: project.name,
      label: reason.label,
      severity: mapRiskSeverity(reason),
      count: reason.count,
      explanation: reason.explanation,
    }))
  );
}

function buildBlockedItems(projectsWithHealth: ProjectWithHealth[]) {
  return projectsWithHealth.flatMap(({ project }) => {
    const blockedProjectItems =
      project.status === "Blocked"
        ? [
            {
              projectName: project.name,
              itemType: "Project" as const,
              title: "Overall project delivery is blocked",
              status: project.status,
            },
          ]
        : [];

    const blockedTaskItems = project.tasks
      .filter(
        (task) =>
          task.status === "Blocked" ||
          task.status === "Client Review" ||
          task.status === "Pending Approval"
      )
      .map((task) => ({
        projectName: project.name,
        itemType: "Task" as const,
        title: task.title,
        status: task.status,
        department: task.department,
      }));

    return [...blockedProjectItems, ...blockedTaskItems];
  });
}

function buildRecommendedPmActions(projectsWithHealth: ProjectWithHealth[]) {
  const deduped = new Map<string, RecommendedPmAction>();

  for (const { health } of projectsWithHealth) {
    for (const action of health.recommendedActions) {
      if (!deduped.has(action.title)) {
        deduped.set(action.title, action);
      }
    }
  }

  return Array.from(deduped.values()).slice(0, 6);
}

function buildNextWeekPriorities(projectsWithHealth: ProjectWithHealth[]) {
  return projectsWithHealth
    .flatMap(({ project }) => project.nextActions.map((action) => `${project.name}: ${action}`))
    .slice(0, 6);
}

function buildMarkdown({
  title,
  summary,
  projectHighlights,
  riskSummary,
  blockedItems,
  recommendedPmActions,
  nextWeekPriorities,
  generatedAt,
}: {
  title: string;
  summary: string;
  projectHighlights: WeeklyReportResult["projectHighlights"];
  riskSummary: WeeklyReportResult["riskSummary"];
  blockedItems: WeeklyReportResult["blockedItems"];
  recommendedPmActions: WeeklyReportResult["recommendedPmActions"];
  nextWeekPriorities: string[];
  generatedAt: string;
}) {
  const healthLines =
    projectHighlights.length > 0
      ? projectHighlights
          .map(
            (highlight) =>
              `- **${highlight.projectName}** (${highlight.clientName}) - ${highlight.healthStatus} / ${highlight.healthScore}. ${highlight.topRiskReason}`
          )
          .join("\n")
      : "- No project highlights available for this scope.";

  const riskLines =
    riskSummary.length > 0
      ? riskSummary
          .map(
            (risk) =>
              `- **${risk.projectName}**: ${risk.label} (${risk.severity}, ${risk.count}) - ${risk.explanation}`
          )
          .join("\n")
      : "- No major risk reasons were identified this week.";

  const blockedLines =
    blockedItems.length > 0
      ? blockedItems
          .map(
            (item) =>
              `- **${item.projectName}**: ${item.title} [${item.status}]${item.department ? ` - ${item.department}` : ""}`
          )
          .join("\n")
      : "- No blocked or pending items need escalation right now.";

  const actionLines =
    recommendedPmActions.length > 0
      ? recommendedPmActions
          .map((action) => `- **${action.title}** - ${action.explanation}`)
          .join("\n")
      : "- No PM actions recommended.";

  const priorityLines =
    nextWeekPriorities.length > 0
      ? nextWeekPriorities.map((priority) => `- ${priority}`).join("\n")
      : "- No next-week priorities available.";

  return [
    "# Weekly Operations Report",
    "",
    `Generated: ${generatedAt}`,
    `Report Title: ${title}`,
    "",
    "## Executive Summary",
    summary,
    "",
    "## Project Health Overview",
    healthLines,
    "",
    "## Top Risks",
    riskLines,
    "",
    "## Blocked / Pending Items",
    blockedLines,
    "",
    "## Recommended PM Actions",
    actionLines,
    "",
    "## Next Week Priorities",
    priorityLines,
  ].join("\n");
}

function mapRiskSeverity(reason: ProjectRiskReason) {
  if (reason.type === "BLOCKED_TASKS" || reason.type === "HIGH_SEVERITY_RISKS") {
    return "High" as const;
  }

  return "Medium" as const;
}
