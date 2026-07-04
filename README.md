# FunnelOps AI

AI project operations dashboard for turning messy marketing briefs into structured execution plans, health signals, and PM-ready reports.

## Problem Statement

Marketing agencies that manage personal IP, funnels, webinars, content, ads, and client delivery often run planning and reporting across scattered docs, chat threads, and manual follow-ups. PMs can lose time translating messy briefs into clear tasks, spotting at-risk projects, and preparing weekly summaries for stakeholders.

FunnelOps AI is a prototype that demonstrates how an AI PM-oriented internal tool can:

- structure inbound briefs into operational plans
- surface project health with rule-based scoring
- highlight blockers and approvals that need follow-up
- generate reusable weekly reporting outputs

## Target Users

- Marketing Executive
- AI Project Manager
- Agency Operations Lead
- Founder-led marketing team coordinator

## Key Features

- AI Brief Builder for converting a raw brief into a structured project plan
- JSON export for handing a generated plan to PM workflows or future automation
- Project Health Score with risk reasons and recommended PM actions
- Daily PM Triage view for highlighting which projects need attention today
- Weekly Report Generator with Markdown preview, copy, and download

## Product Workflow

1. A PM opens `AI Brief Builder` and enters a client brief, campaign goal, deliverables, and notes.
2. The app generates a structured mock project plan using rule-based logic.
3. The PM exports the result as JSON for future automation, database insertion, or agent workflows.
4. Existing projects are monitored through health scoring based on overdue work, blocked tasks, approval delays, and risk severity.
5. The dashboard highlights urgent work in `Daily PM Triage` and filtered health views.
6. The PM generates a weekly operations report from project health, blockers, and recommended actions.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- React 19
- Tailwind CSS v4
- Mock data stored in local TypeScript files
- Rule-based utilities for AI brief generation, health scoring, and reporting

## Pages / Routes

- `/`: Dashboard with project snapshot, daily PM triage, health overview, and top at-risk projects
- `/projects`: Projects list with health score and status
- `/projects/[projectId]`: Project detail view with milestones, tasks, dependencies, risks, and health diagnostics
- `/ai-brief`: AI Brief Builder with mock project-plan generation and JSON export
- `/reports`: Weekly Report Generator with scope selection and Markdown export

## Screenshots

Screenshots have not been added to the repository yet. They are optional presentation assets for GitHub, portfolio reviews, and LinkedIn sharing, and are not required for local development or app validation. When image assets are available in `docs/assets/`, this section should highlight the core product story for portfolio reviewers.

## To Add Later

- `docs/assets/dashboard-overview.png`: Shows project health signals and Daily PM Triage for fast PM prioritization.
- `docs/assets/project-health-detail.png`: Shows project-level risk reasons and recommended PM actions.
- `docs/assets/ai-brief-builder.png`: Shows how a messy client brief is turned into a structured project plan.
- `docs/assets/json-export.png`: Shows machine-readable project output for PM handoff or future automation.
- `docs/assets/weekly-report-generator.png`: Shows stakeholder-ready weekly reporting from project health and blockers.
- `docs/assets/markdown-preview.png`: Shows exportable report output for internal updates and operational review.

## How To Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation Commands

```bash
npm run lint
npx next build --webpack
```

Note: `npx next build --webpack` is the validated build command used for this prototype workflow. The default `npm run build` may behave differently depending on local environment or Turbopack constraints.

## Current Limitations

- Uses mock project data only
- No database persistence
- No authentication or team permissions
- No real AI API integration
- AI Brief Builder uses rule-based generation, not LLM output
- Health scoring is deterministic and based on the current mock task/risk schema
- Weekly reporting is generated from local utility logic, not live operational systems

## Current Status

- Current documentation milestone: `v0.5.3.1`
- `v0.5.3.1` completed screenshot naming alignment only
- No product features or app logic changed in `v0.5.3.1`
- `project-detail-health.png` no longer appears in `README.md` or `docs/`
- Canonical screenshot filename is `docs/assets/project-health-detail.png`
- Actual screenshot PNG files are still not added to the repository
- The current version still uses mock data and rule-based logic only, with no real AI API, database, or authentication

## Roadmap

- repo migration: make `funnelops-ai` the Git repository root, then push to a dedicated GitHub repo
- portfolio packaging: add real screenshots under `docs/assets/` after repo migration
- deployment: deploy to Vercel after the dedicated repo is ready
- v0.6: Shared health filters, reusable status components, and richer report exports
- v0.7: Real project schema with persistent storage and audit-friendly data model
- v0.8: Real AI brief parsing with structured validation and approval checkpoints
- v0.9: Role-based access, collaboration notes, and deployment-ready environment setup

## Portfolio Positioning

FunnelOps AI is positioned as an AI PM / AI project operations portfolio project rather than a production SaaS app. It demonstrates:

- product thinking around workflow clarity, triage, and reporting
- PM logic for health scoring, blocker escalation, and structured outputs
- practical frontend implementation in Next.js and TypeScript
- MVP discipline by using mock data and rule-based logic before adding infrastructure

It is useful in interviews to discuss how to move from a planning assistant prototype toward a real internal operations platform.
