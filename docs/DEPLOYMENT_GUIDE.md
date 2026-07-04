# FunnelOps AI Deployment Guide

## Local Run Instructions

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation Commands

```bash
npm run lint
npx next build --webpack
```

## Build Note

Use `npx next build --webpack` as the validated build command for this project workflow.

`npm run build` uses the default `next build` script and may fail in the sandbox because of Turbopack-related port binding behavior. Treat that as an environment limitation, not as the primary validation path for this prototype.

## Environment Variables

- None required in the current version
- No database connection string
- No authentication secrets
- No AI API keys

## Suggested Vercel Deployment Steps

1. Reinitialize or migrate Git so `funnelops-ai` is the repository root.
2. Push the project to a dedicated GitHub repository.
3. Confirm the repository root structure exposes `README.md`, `docs/`, `src/`, and `package.json` at the top level.
4. Create a new Vercel project and import that dedicated repository.
5. Let Vercel detect `Next.js` automatically.
6. Keep the default framework settings unless the repository setup changes later.
7. Confirm that no environment variables are required for the current version.
8. Trigger the first deployment.
9. Open the deployment URL and run the smoke checks below.

## Pre-Deployment Checklist

- `npm run lint` passes locally
- `npx next build --webpack` passes locally
- the repository is no longer nested under a broader parent Git root unless a monorepo is intentional
- README reflects the current routes and limitations
- docs reference mock data and rule-based logic accurately
- no `.env` or secret files are required
- no accidental claims of real AI integration remain in the UI or docs
- documentation does not claim screenshots already exist if the PNG files are still missing

## Post-Deployment Smoke Test Checklist

- open `/` and confirm Dashboard, Daily PM Triage, and Project Health Overview render
- open `/projects` and confirm project cards show health score and status
- open one `/projects/[projectId]` route and confirm the Health section renders
- open `/ai-brief` and confirm the form and empty state appear
- generate a plan on `/ai-brief` and confirm JSON preview, copy, and download buttons appear
- open `/reports` and confirm the report scope selector renders
- generate a report on `/reports` and confirm Markdown preview, copy, and download buttons work
- confirm sidebar navigation works for `Dashboard`, `Projects`, `AI Brief`, and `Reports`

## Portfolio Deployment Notes

- This deployment should be framed as a prototype demo, not a production internal system.
- Because the app uses mock data only, any generated output will reset on refresh.
- There is still no real AI API, database, or authentication in the deployed version.
- Screenshot assets are optional presentation files and may be added after the dedicated GitHub repo is in place.
- If used in interviews, pair the live demo with screenshots and the case study docs to explain the product logic clearly.

## Documentation Validation Note

- `v0.5.3.1` was a documentation-only update for screenshot naming alignment and repo-structure guidance.
- No product features, routes, or app logic were changed in that step.
- `project-detail-health.png` was confirmed to have no matches in `README.md` or `docs/`.
- `project-health-detail.png` is the canonical screenshot filename for the project health detail view.
