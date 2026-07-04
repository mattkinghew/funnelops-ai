import type { Project, TaskItem } from "@/lib/mock-data";

export type ProjectHealthStatus = "ON_TRACK" | "WATCH" | "AT_RISK" | "CRITICAL";

export type ProjectRiskReason = {
  type:
    | "OVERDUE_TASKS"
    | "BLOCKED_TASKS"
    | "HIGH_SEVERITY_RISKS"
    | "MEDIUM_SEVERITY_RISKS"
    | "CLIENT_REVIEW_TASKS";
  label: string;
  count: number;
  impact: number;
  explanation: string;
};

export type RecommendedPmAction = {
  title: string;
  explanation: string;
};

export type ProjectHealthResult = {
  score: number;
  status: ProjectHealthStatus;
  riskReasons: ProjectRiskReason[];
  recommendedActions: RecommendedPmAction[];
};

type SupportedRisk = string | { severity?: "High" | "Medium" | "Low"; description?: string };

export function calculateProjectHealth(
  project: Project,
  tasks: TaskItem[],
  risks: SupportedRisk[]
): ProjectHealthResult {
  const overdueTasks = tasks.filter((task) => isOverdue(task));
  const blockedTasks = tasks.filter((task) => task.status === "Blocked");
  const clientReviewTasks = tasks.filter(
    (task) => task.status === "Client Review" || task.status === "Pending Approval"
  );

  const normalizedRisks = risks.map(normalizeRisk);
  const highSeverityRisks = normalizedRisks.filter((risk) => risk.severity === "High");
  const mediumSeverityRisks = normalizedRisks.filter((risk) => risk.severity === "Medium");

  const riskReasons: ProjectRiskReason[] = [];

  if (overdueTasks.length > 0) {
    riskReasons.push({
      type: "OVERDUE_TASKS",
      label: "Overdue tasks",
      count: overdueTasks.length,
      impact: overdueTasks.length * -10,
      explanation: `${overdueTasks.length} tasks are past due and may compress the remaining delivery timeline.`,
    });
  }

  if (blockedTasks.length > 0) {
    riskReasons.push({
      type: "BLOCKED_TASKS",
      label: "Blocked tasks",
      count: blockedTasks.length,
      impact: blockedTasks.length * -15,
      explanation: `${blockedTasks.length} tasks are blocked and may delay downstream delivery.`,
    });
  }

  if (highSeverityRisks.length > 0) {
    riskReasons.push({
      type: "HIGH_SEVERITY_RISKS",
      label: "High severity risks",
      count: highSeverityRisks.length,
      impact: highSeverityRisks.length * -12,
      explanation: `${highSeverityRisks.length} high severity risks need escalation before the project can stabilize.`,
    });
  }

  if (mediumSeverityRisks.length > 0) {
    riskReasons.push({
      type: "MEDIUM_SEVERITY_RISKS",
      label: "Medium severity risks",
      count: mediumSeverityRisks.length,
      impact: mediumSeverityRisks.length * -6,
      explanation: `${mediumSeverityRisks.length} medium severity risks should be reviewed before they expand into blockers.`,
    });
  }

  if (clientReviewTasks.length > 0) {
    riskReasons.push({
      type: "CLIENT_REVIEW_TASKS",
      label: "Pending approvals",
      count: clientReviewTasks.length,
      impact: clientReviewTasks.length * -8,
      explanation: `${clientReviewTasks.length} tasks are waiting on client review or approval and may stall execution.`,
    });
  }

  let score = 100 + riskReasons.reduce((total, reason) => total + reason.impact, 0);

  if (project.status === "Blocked" && blockedTasks.length === 0) {
    score -= 15;
    riskReasons.push({
      type: "BLOCKED_TASKS",
      label: "Project blocked",
      count: 1,
      impact: -15,
      explanation: "The overall project is marked blocked, so PM follow-up is required even if task-level blockers are incomplete.",
    });
  }

  score = clamp(score, 0, 100);

  return {
    score,
    status: mapHealthStatus(score),
    riskReasons: sortRiskReasons(riskReasons),
    recommendedActions: buildRecommendedActions(riskReasons),
  };
}

function normalizeRisk(risk: SupportedRisk) {
  if (typeof risk !== "string") {
    return {
      severity: risk.severity ?? "Medium",
      description: risk.description ?? "Unspecified risk",
    };
  }

  const normalized = risk.toLowerCase();

  if (
    normalized.includes("block") ||
    normalized.includes("pending") ||
    normalized.includes("delay") ||
    normalized.includes("not yet frozen")
  ) {
    return { severity: "High" as const, description: risk };
  }

  if (
    normalized.includes("slip") ||
    normalized.includes("incomplete") ||
    normalized.includes("inconsistency") ||
    normalized.includes("gap")
  ) {
    return { severity: "Medium" as const, description: risk };
  }

  return { severity: "Medium" as const, description: risk };
}

function isOverdue(task: TaskItem) {
  if (!task.dueDate) {
    return false;
  }

  if (task.status === "Done") {
    return false;
  }

  const today = new Date().toISOString().slice(0, 10);

  return task.dueDate < today;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function mapHealthStatus(score: number): ProjectHealthStatus {
  if (score >= 80) {
    return "ON_TRACK";
  }

  if (score >= 60) {
    return "WATCH";
  }

  if (score >= 40) {
    return "AT_RISK";
  }

  return "CRITICAL";
}

function sortRiskReasons(riskReasons: ProjectRiskReason[]) {
  return [...riskReasons].sort((left, right) => left.impact - right.impact);
}

function buildRecommendedActions(riskReasons: ProjectRiskReason[]): RecommendedPmAction[] {
  const actions: RecommendedPmAction[] = [];
  const reasonTypes = new Set(riskReasons.map((reason) => reason.type));

  if (reasonTypes.has("BLOCKED_TASKS")) {
    actions.push({
      title: "Clear blockers by end of day",
      explanation: "Review blocked work, assign one owner, and confirm the unblock path in writing.",
    });
  }

  if (reasonTypes.has("OVERDUE_TASKS")) {
    actions.push({
      title: "Reprioritize overdue tasks",
      explanation: "Confirm which overdue tasks still matter, then reset deadlines and owners before the next review.",
    });
  }

  if (reasonTypes.has("HIGH_SEVERITY_RISKS")) {
    actions.push({
      title: "Escalate high severity risks",
      explanation: "Surface the highest-impact risks to the project owner and agree on a decision deadline.",
    });
  }

  if (reasonTypes.has("CLIENT_REVIEW_TASKS")) {
    actions.push({
      title: "Follow up on pending approvals",
      explanation: "Send one concise client follow-up with required decisions, approver name, and due date.",
    });
  }

  if (reasonTypes.has("MEDIUM_SEVERITY_RISKS") && actions.length < 4) {
    actions.push({
      title: "Stabilize medium risks before they grow",
      explanation: "Review open assumptions in the next PM checkpoint and convert them into explicit owners and dates.",
    });
  }

  if (actions.length === 0) {
    actions.push({
      title: "Maintain current delivery rhythm",
      explanation: "Keep weekly PM check-ins and monitor approvals, QA, and scope changes.",
    });
  }

  return actions.slice(0, 4);
}
