export type BriefInput = {
  clientName: string;
  projectType: string;
  campaignGoal: string;
  targetAudience: string;
  offerProduct: string;
  deadline: string;
  requiredDeliverables: string;
  notes: string;
};

export type GeneratedMilestone = {
  title: string;
  successCriteria: string;
  owner: string;
  targetDate: string;
};

export type GeneratedTask = {
  title: string;
  department: string;
  priority: "High" | "Medium" | "Low";
  estimatedHours: number;
  dependsOn: string;
  risk: string;
};

export type GeneratedRisk = {
  type: "Approval" | "Timeline" | "Messaging" | "Tracking" | "Resourcing";
  severity: "High" | "Medium" | "Low";
  description: string;
  mitigation: string;
};

export type GeneratedProjectPlan = {
  projectSummary: string;
  recommendedSop: string;
  milestones: GeneratedMilestone[];
  tasks: GeneratedTask[];
  risks: GeneratedRisk[];
  questionsForPm: string[];
  nextActions: string[];
};

const fallbackDeliverables = [
  "Landing page update",
  "Email sequence",
  "Creative brief",
];

export function generateMockProjectPlan(input: BriefInput): GeneratedProjectPlan {
  const clientName = normalizeValue(input.clientName, "Client");
  const projectType = normalizeValue(input.projectType, "Marketing campaign");
  const campaignGoal = normalizeValue(input.campaignGoal, "improve qualified conversions");
  const targetAudience = normalizeValue(input.targetAudience, "warm and cold prospects");
  const offerProduct = normalizeValue(input.offerProduct, "core offer");
  const deadline = normalizeValue(input.deadline, "TBD");
  const notes = normalizeValue(
    input.notes,
    "The brief still needs final approval on positioning, timeline, and execution order."
  );
  const deliverables = splitDeliverables(input.requiredDeliverables);
  const recommendedSop = inferSop(projectType);
  const dueDates = buildDueDates(input.deadline);

  return {
    projectSummary: `${clientName} needs a ${projectType.toLowerCase()} focused on ${campaignGoal}. The plan should align offer messaging for ${offerProduct}, speak directly to ${targetAudience}, and organize delivery before ${deadline}. This mock plan assumes the brief will move through strategy, production, QA, and approval in a standard agency workflow.`,
    recommendedSop,
    milestones: [
      {
        title: "Brief alignment confirmed",
        successCriteria: `PM confirms campaign goal, audience, offer positioning, and deliverable scope for ${clientName}.`,
        owner: "PM",
        targetDate: dueDates[0],
      },
      {
        title: "Assets and funnel build completed",
        successCriteria: `${deliverables.length} scoped deliverables are drafted, internally reviewed, and ready for client approval.`,
        owner: primaryOwnerForProjectType(projectType),
        targetDate: dueDates[1],
      },
      {
        title: "Pre-launch QA signed off",
        successCriteria: "Tracking, messaging consistency, and handoff checklist pass internal QA with no blocking issues.",
        owner: "Operations",
        targetDate: dueDates[2],
      },
    ],
    tasks: [
      {
        title: `Translate raw brief into campaign execution outline for ${clientName}`,
        department: "PM",
        priority: "High",
        estimatedHours: 3,
        dependsOn: "Raw brief and success criteria are available",
        risk: "If the brief is ambiguous, downstream departments may build against the wrong scope.",
      },
      {
        title: `Finalize positioning and hook angles for ${offerProduct}`,
        department: "Strategy",
        priority: "High",
        estimatedHours: 4,
        dependsOn: "Campaign goal and target audience are approved",
        risk: "Weak positioning will reduce conversion quality across funnel assets.",
      },
      ...deliverables.map<GeneratedTask>((deliverable, index) => ({
        title: `Produce ${deliverable.toLowerCase()}`,
        department: departmentForDeliverable(deliverable),
        priority: index === 0 ? "High" : "Medium",
        estimatedHours: estimateHours(deliverable),
        dependsOn:
          index === 0
            ? "Positioning and messaging approved"
            : `Initial ${deliverables[0].toLowerCase()} direction approved`,
        risk: `Late revisions to ${deliverable.toLowerCase()} can compress QA time before launch.`,
      })),
      {
        title: "Run launch-readiness QA across funnel flow and reporting",
        department: "Operations",
        priority: "High",
        estimatedHours: 3,
        dependsOn: "All build deliverables are moved to review",
        risk: "Tracking or automation issues may only surface at the end if QA starts too late.",
      },
    ],
    risks: [
      {
        type: "Approval",
        severity: "High",
        description: `Client sign-off may be delayed if ${clientName} has not confirmed the final offer framing or deliverable scope.`,
        mitigation: "Set one approval owner, one approval deadline, and freeze the revision window before production starts.",
      },
      {
        type: "Messaging",
        severity: "Medium",
        description: `The brief notes indicate potential ambiguity in the offer or audience direction: ${notes}`,
        mitigation: "Validate one core promise, one CTA path, and one audience priority before copy and creative production.",
      },
      {
        type: "Timeline",
        severity: "Medium",
        description: `The delivery target of ${deadline} may slip if asset production and QA happen sequentially instead of in parallel.`,
        mitigation: "Lock milestone dates early and start QA preparation before final creative assets are complete.",
      },
      {
        type: "Tracking",
        severity: "Low",
        description: "Funnel, email, or reporting handoff can miss key events if QA is not scoped during planning.",
        mitigation: "Add an explicit event checklist for registration, opt-in, conversion, and reporting validation.",
      },
    ],
    questionsForPm: [
      `Which single KPI matters most for this ${projectType.toLowerCase()}?`,
      `Who has final approval on offer positioning and deliverables for ${clientName}?`,
      `Which deliverable must be completed first to unblock the rest of production?`,
      `Are there any client-sensitive claims, compliance notes, or brand rules that the team must preserve?`,
    ],
    nextActions: [
      `Confirm project scope, goal, and deadline with ${clientName}.`,
      `Prioritize the first production asset from these deliverables: ${deliverables.slice(0, 3).join(", ")}.`,
      "Book an internal review checkpoint for messaging, production, and QA owners.",
    ],
  };
}

function normalizeValue(value: string, fallback: string) {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function splitDeliverables(value: string) {
  const parsed = value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);

  return parsed.length > 0 ? parsed : fallbackDeliverables;
}

function inferSop(projectType: string) {
  const normalized = projectType.toLowerCase();

  if (normalized.includes("webinar")) {
    return "Webinar Funnel Launch SOP";
  }

  if (normalized.includes("content")) {
    return "Personal IP Content Sprint SOP";
  }

  if (normalized.includes("ads")) {
    return "Paid Campaign Build and QA SOP";
  }

  if (normalized.includes("funnel")) {
    return "Offer Funnel Build SOP";
  }

  return "Integrated Campaign Delivery SOP";
}

function primaryOwnerForProjectType(projectType: string) {
  const normalized = projectType.toLowerCase();

  if (normalized.includes("content")) {
    return "Content";
  }

  if (normalized.includes("ads")) {
    return "Ads";
  }

  return "Funnel";
}

function departmentForDeliverable(deliverable: string) {
  const normalized = deliverable.toLowerCase();

  if (normalized.includes("email") || normalized.includes("automation")) {
    return "Automation";
  }

  if (normalized.includes("ad") || normalized.includes("creative")) {
    return "Ads";
  }

  if (normalized.includes("copy") || normalized.includes("script") || normalized.includes("content")) {
    return "Content";
  }

  return "Funnel";
}

function estimateHours(deliverable: string) {
  const normalized = deliverable.toLowerCase();

  if (normalized.includes("landing") || normalized.includes("page") || normalized.includes("funnel")) {
    return 6;
  }

  if (normalized.includes("email")) {
    return 4;
  }

  if (normalized.includes("ad") || normalized.includes("creative")) {
    return 5;
  }

  return 3;
}

function buildDueDates(deadline: string) {
  const parsed = new Date(deadline);

  if (Number.isNaN(parsed.getTime())) {
    return ["TBD", "TBD", "TBD"];
  }

  const second = new Date(parsed);
  second.setDate(parsed.getDate() - 5);

  const first = new Date(parsed);
  first.setDate(parsed.getDate() - 10);

  return [formatDate(first), formatDate(second), formatDate(parsed)];
}

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
