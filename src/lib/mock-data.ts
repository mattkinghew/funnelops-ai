export type Milestone = {
  name: string;
  successCriteria: string;
  dueDate: string;
  status: "Planned" | "In Progress" | "At Risk" | "Completed";
};

export type TaskItem = {
  title: string;
  department: string;
  status: "Queued" | "Working" | "Blocked" | "Done" | "Client Review" | "Pending Approval";
  dueDate?: string;
};

export type Project = {
  id: string;
  name: string;
  client: string;
  status: "Planning" | "Active" | "Review" | "Blocked";
  departmentOwner: string;
  summary: string;
  sopTemplate: string;
  dependencies: string[];
  risks: string[];
  questions: string[];
  nextActions: string[];
  milestones: Milestone[];
  tasks: TaskItem[];
};

export const projects: Project[] = [
  {
    id: "evergreen-webinar-funnel",
    name: "Evergreen Webinar Funnel Refresh",
    client: "Northstar Coaching",
    status: "Active",
    departmentOwner: "Funnel",
    summary:
      "Refresh the webinar registration funnel, update email logic, and align creative with the new offer positioning.",
    sopTemplate: "Webinar Funnel Launch",
    dependencies: [
      "Client approval on revised webinar promise",
      "Ads team delivery of new hooks and thumbnails",
      "CRM export for audience segmentation validation",
    ],
    risks: [
      "Offer messaging is still pending founder sign-off",
      "Tracking QA can slip if landing page changes arrive late",
    ],
    questions: [
      "Has the PM confirmed the final webinar date strategy?",
      "Which audience segments need separate reminder sequences?",
    ],
    nextActions: [
      "Lock the revised funnel copy deck for client review",
      "Schedule QA window with funnel and automation teams",
      "Confirm budget split between retargeting and cold traffic",
    ],
    milestones: [
      {
        name: "Messaging approved",
        successCriteria: "Client signs off on the core promise, CTA, and headline stack.",
        dueDate: "2026-06-30",
        status: "In Progress",
      },
      {
        name: "Funnel QA completed",
        successCriteria: "Registration, email triggers, and attribution events pass end-to-end testing.",
        dueDate: "2026-07-03",
        status: "Planned",
      },
      {
        name: "Launch ready",
        successCriteria: "Ads, pages, automations, and reporting dashboard are approved for go-live.",
        dueDate: "2026-07-07",
        status: "Planned",
      },
    ],
    tasks: [
      {
        title: "Revise landing page hero and CTA stack",
        department: "Content",
        status: "Working",
        dueDate: "2026-06-26",
      },
      {
        title: "Update webinar registration page sections",
        department: "Funnel",
        status: "Pending Approval",
        dueDate: "2026-06-24",
      },
      {
        title: "Validate reminder email logic in staging",
        department: "Automation",
        status: "Queued",
        dueDate: "2026-06-27",
      },
      {
        title: "Prepare ad hook variations for cold traffic",
        department: "Ads",
        status: "Working",
        dueDate: "2026-06-26",
      },
    ],
  },
  {
    id: "personal-ip-content-engine",
    name: "Personal IP Content Engine",
    client: "Avery Lin",
    status: "Review",
    departmentOwner: "Content",
    summary:
      "Build a repeatable weekly content engine for founder-led personal branding across short-form, email, and webinar invitations.",
    sopTemplate: "Personal IP Weekly Content Sprint",
    dependencies: [
      "Founder availability for voice note capture",
      "Approval on new editorial themes and CTA hierarchy",
    ],
    risks: [
      "Content batching may stall if source material is incomplete",
      "Cross-channel CTA inconsistency can reduce conversion quality",
    ],
    questions: [
      "What is the top conversion event for the next 30 days?",
      "Does the PM want one approval round or two per weekly batch?",
    ],
    nextActions: [
      "Finalize the weekly editorial calendar",
      "Record source-material capture checklist with founder",
      "Define content scorecard for hooks, CTA, and reuse potential",
    ],
    milestones: [
      {
        name: "Content framework approved",
        successCriteria: "PM and founder approve themes, pillars, and CTA matrix.",
        dueDate: "2026-06-28",
        status: "At Risk",
      },
      {
        name: "First batch published",
        successCriteria: "At least 5 assets go live across priority channels with approved copy.",
        dueDate: "2026-07-02",
        status: "Planned",
      },
    ],
    tasks: [
      {
        title: "Draft weekly short-form script batch",
        department: "Content",
        status: "Working",
        dueDate: "2026-06-24",
      },
      {
        title: "Map CTA by platform and funnel stage",
        department: "Strategy",
        status: "Client Review",
        dueDate: "2026-06-23",
      },
      {
        title: "Review webinar invitation sequence",
        department: "Automation",
        status: "Blocked",
        dueDate: "2026-06-22",
      },
    ],
  },
  {
    id: "client-delivery-reporting-rebuild",
    name: "Client Delivery Reporting Rebuild",
    client: "Harbor Growth",
    status: "Blocked",
    departmentOwner: "Client Success",
    summary:
      "Standardize reporting handoff so account managers can review funnel, ads, and delivery metrics in one place.",
    sopTemplate: "Monthly Client Delivery Review",
    dependencies: [
      "Final KPI definitions from account lead",
      "Historical source-of-truth mapping from analytics team",
    ],
    risks: [
      "Metric definitions are not yet frozen",
      "Approval delay from account lead blocks template rollout",
    ],
    questions: [
      "Which metrics are mandatory for every monthly client review?",
      "Who owns final approval on the dashboard structure?",
    ],
    nextActions: [
      "Resolve KPI definition gaps with account lead",
      "Document metric source mapping before dashboard build",
      "Set approval SLA for reporting template sign-off",
    ],
    milestones: [
      {
        name: "KPI framework locked",
        successCriteria: "All recurring metrics have owner, definition, and reporting source.",
        dueDate: "2026-07-01",
        status: "At Risk",
      },
    ],
    tasks: [
      {
        title: "Document source mapping for paid media metrics",
        department: "Analytics",
        status: "Working",
        dueDate: "2026-06-24",
      },
      {
        title: "Define account-manager review checklist",
        department: "Client Success",
        status: "Queued",
        dueDate: "2026-06-28",
      },
      {
        title: "Approve reporting template structure",
        department: "PM",
        status: "Blocked",
        dueDate: "2026-06-21",
      },
    ],
  },
];

export function getProjectById(projectId: string) {
  return projects.find((project) => project.id === projectId);
}
