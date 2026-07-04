# FunnelOps AI Task Log

## Version Timeline

Note:

- Versions through `v0.5.3` were previously completed in the local project history.
- This file now records the confirmed `v0.5.3.1` documentation-only follow-up based on the current repository state.

### v0.1

Added:

- Next.js + TypeScript + Tailwind CSS app shell
- Dashboard page
- Projects page
- Project detail page
- Local mock project data

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.2

Added:

- `AI Brief Builder` page at `/ai-brief`
- Sidebar navigation entry for `AI Brief`
- `src/lib/ai-brief-generator.ts`
- Rule-based structured project-plan generation

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.2.1

Added:

- `Copy JSON`
- `Download JSON`
- formatted JSON preview
- export payload with `schemaVersion`, `generatedAt`, `sourceBrief`, and `projectPlan`

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.3

Added:

- `src/lib/project-health.ts`
- rule-based health score calculation
- health status mapping
- explainable risk reasons
- recommended PM actions
- dashboard, projects page, and project detail health display

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.3.1

Added:

- `Daily PM Triage` section near the top of the dashboard
- health filter controls for the Project Health Overview
- summary line for filtered dashboard results

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.4

Added:

- `Reports` page at `/reports`
- Sidebar navigation entry for `Reports`
- `src/lib/report-generator.ts`
- scope-based weekly report generation
- Markdown preview
- `Copy Markdown`
- `Download Markdown`

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.5

Added:

- rewritten root `README.md`
- `docs/PORTFOLIO_CASE_STUDY.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/DEMO_SCRIPT.md`
- `docs/NEXT_STEPS.md`

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

### v0.5.1

Added:

- `docs/CONTEXT_SUMMARY.md`
- `docs/TASK_LOG.md`
- `docs/RESUME_BULLETS.md`
- `docs/DEPLOYMENT_GUIDE.md`
- `docs/SCREENSHOT_CHECKLIST.md`

Validation status:

- `npm run lint`: pending current run
- `npx next build --webpack`: pending current run

### v0.5.3.1

Added:

- screenshot naming alignment recorded across project documentation
- confirmed `project-detail-health.png` has no matches in `README.md` or `docs/`
- confirmed canonical screenshot filename is `project-health-detail.png`
- documented that no product features, routes, or app logic changed in this step
- documented that actual screenshot PNG files are still not added to the repository
- documented repo-structure decision to treat `funnelops-ai` as an independent portfolio repository

Validation status:

- `npm run lint`: passed
- `npx next build --webpack`: passed

## Known Technical Notes

- The prototype uses mock data only and does not persist changes.
- Health scoring is intentionally deterministic so PM logic stays explainable.
- AI Brief Builder uses local rule-based logic rather than a live LLM integration.
- Weekly reports are generated client-side from the current mock data and health utility.
- `npm run build` may fail in the sandbox because of Turbopack port binding behavior, so `npx next build --webpack` is the validated build path for this project workflow.

## Decisions Made

- Start with a frontend prototype instead of full-stack infrastructure.
- Use explicit structured outputs before adding real AI API orchestration.
- Keep health logic separate in `src/lib/project-health.ts` for reuse and future testing.
- Use JSON and Markdown exports as early handoff formats because they are practical for PM workflows.
- Preserve simple React state flows instead of adding database, auth, or server actions too early.
- Treat `funnelops-ai` as the intended repository root for GitHub publication, with top-level files such as `README.md`, `docs/`, `src/`, and `package.json`.
- Avoid publishing this project as a nested folder inside a broader parent repository unless a monorepo structure is explicitly intended and documented.

## Deferred Features And Why

- Database persistence:
  Deferred because the schema and workflow states should be validated first using mock data.

- Authentication and roles:
  Deferred because the project is still a single-user portfolio prototype, not a team-ready internal tool.

- Real AI API integration:
  Deferred because output structure, validation rules, and fallback behavior should be designed before model integration.

- File upload or document ingestion:
  Deferred because the current goal is to validate planning logic and PM workflow, not build a full intake pipeline.

- Notifications, automations, and background jobs:
  Deferred because they depend on persistence, clearer ownership data, and more stable approval workflows.
