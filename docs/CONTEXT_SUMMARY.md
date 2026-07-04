# FunnelOps AI Context Summary

## Project Name

FunnelOps AI

## One-Line Summary

AI PM and project operations dashboard prototype for turning messy marketing briefs into structured plans, rule-based health signals, and PM-ready reports.

## Product Goal

Help a Marketing Executive or AI Project Manager structure inbound project briefs, identify delivery risk early, prioritize daily PM follow-up, and generate reusable reporting outputs without requiring a database or real AI backend in the MVP stage.

## Current Version Status

- Current documentation milestone: `v0.5.3.1`
- Product state: working prototype
- Data mode: mock data only
- AI mode: rule-based generation only
- Infrastructure: no database, no authentication, no real AI API
- Screenshot asset state: actual PNG files not added yet

## Completed Features

- `v0.1`: Dashboard, Projects page, Project detail page, shared app shell
- `v0.2`: AI Brief Builder with structured mock plan generation
- `v0.2.1`: JSON export, copy, download, and preview for generated plans
- `v0.3`: Project health scoring, risk reasons, and recommended PM actions
- `v0.3.1`: Daily PM Triage and dashboard health filtering
- `v0.4`: Weekly Report Generator with Markdown copy and download
- `v0.5`: README, case study, PRD, demo script, and next-step documentation
- `v0.5.1`: Handoff, resume, deployment, and screenshot packaging docs
- `v0.5.3.1`: Screenshot naming alignment and repo-structure documentation update with no app logic changes

## Current Routes

- `/`: Dashboard with project snapshot, Daily PM Triage, Project Health Overview, and Top At-Risk Projects
- `/projects`: Project list with health score and health status
- `/projects/[projectId]`: Project detail page with milestones, tasks, dependencies, risks, and health diagnostics
- `/ai-brief`: AI Brief Builder with structured mock output and JSON export
- `/reports`: Weekly Report Generator with scope selection and Markdown export

## Key Files

- `src/app/page.tsx`: Dashboard, Daily PM Triage, and Project Health Overview
- `src/app/projects/page.tsx`: Project list with health indicators
- `src/app/projects/[projectId]/page.tsx`: Project detail and health section
- `src/app/ai-brief/page.tsx`: AI Brief Builder UI and JSON export actions
- `src/app/reports/page.tsx`: Weekly Report Generator UI and Markdown export actions
- `src/components/app-shell.tsx`: Sidebar and top navigation shell
- `src/lib/mock-data.ts`: Project, milestone, task, and risk mock data
- `src/lib/ai-brief-generator.ts`: Rule-based project-plan generator
- `src/lib/project-health.ts`: Health scoring logic, risk reasons, PM actions
- `src/lib/report-generator.ts`: Weekly report generation and Markdown formatting

## Data Model Summary

### Project

- `id`
- `name`
- `client`
- `status`
- `departmentOwner`
- `summary`
- `sopTemplate`
- `dependencies`
- `risks`
- `questions`
- `nextActions`
- `milestones`
- `tasks`

### Milestone

- `name`
- `successCriteria`
- `dueDate`
- `status`

### TaskItem

- `title`
- `department`
- `status`
- `dueDate`

### AI Brief Export Payload

- `schemaVersion`
- `generatedAt`
- `sourceBrief`
- `projectPlan`

## Health Scoring Logic Summary

Project health starts at `100` and applies rule-based deductions:

- overdue task: `-10`
- blocked task: `-15`
- high severity risk: `-12`
- medium severity risk: `-6`
- client review or pending approval task: `-8`

The score is clamped between `0` and `100`.

Health status mapping:

- `80-100`: `ON_TRACK`
- `60-79`: `WATCH`
- `40-59`: `AT_RISK`
- `0-39`: `CRITICAL`

The health utility also returns:

- explainable risk reasons
- 2 to 4 recommended PM actions

## Report Generator Summary

The weekly report utility supports three scopes:

- `ALL_PROJECTS`
- `AT_RISK_ONLY`
- `SINGLE_PROJECT`

Generated report output includes:

- title
- generated timestamp
- executive summary
- project highlights
- risk summary
- blocked or pending items
- recommended PM actions
- Markdown output for copy and download

## Known Limitations

- mock project data only
- no persistence or audit history
- no real team accounts or permissions
- no real AI prompt execution
- no real AI API, database, or authentication yet
- no file upload or brief ingestion pipeline
- no shared component library for some repeated dashboard/report UI patterns
- health scoring remains deterministic and simplified for MVP clarity
- screenshot PNG assets referenced for portfolio presentation are still not committed

## Important Constraints

- do not add a database in the current prototype stage
- do not add authentication in the current prototype stage
- do not call a real AI API in the current prototype stage
- do not add external packages unless there is a strong product need
- keep validation based on `npm run lint` and `npx next build --webpack`
- avoid claiming production readiness or live operational integration
- no product features or routes were changed in `v0.5.3.1`; this was documentation-only alignment

## Repository Structure Decision

- Treat `funnelops-ai` as an independent portfolio repository.
- Preferred GitHub repository root structure:
  - `README.md`
  - `docs/`
  - `src/`
  - `package.json`
- Avoid publishing it as a nested folder under a broader parent repository unless a monorepo is intentionally chosen and clearly documented.
- Current local Git history indicates the effective repository root may still be one level above this project folder, so Git should be reinitialized or migrated before public push.

## Recommended Next Tasks

- reinitialize or migrate Git so `funnelops-ai` becomes the repository root
- push the project to a dedicated GitHub repository
- add the actual screenshot PNG files under `docs/assets/`
- deploy to Vercel after the dedicated repo is ready
- continue describing the product honestly as a mock-data, rule-based prototype until real backend work is intentionally added

## Suggested Prompt For Future AI Agents

```text
You are continuing the FunnelOps AI Next.js + TypeScript + Tailwind CSS project.

Current state:
- Mock data only
- No database
- No authentication
- No real AI API
- Dashboard, Projects, Project Detail, AI Brief Builder, and Reports pages exist
- src/lib/project-health.ts contains the current rule-based health scoring logic
- src/lib/report-generator.ts contains the current weekly reporting logic

Task:
- Make the smallest safe change needed
- Do not rewrite unrelated pages
- Keep UI consistent with the existing dashboard
- Use React state only unless persistence is explicitly requested
- Validate with:
  - npm run lint
  - npx next build --webpack

Report:
- Completed items
- Changed files
- Validation results
- Risks / known issues
```
