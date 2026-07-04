# FunnelOps AI Next Steps

## Immediate Repo Actions

1. reinitialize or migrate Git so `funnelops-ai` itself is the repository root
2. push the project to a dedicated GitHub repository
3. add the actual screenshot PNG files under `docs/assets/`
4. import that dedicated repository into Vercel and deploy after screenshots are ready

Repository note:

- Preferred portfolio repository root should contain `README.md`, `docs/`, `src/`, and `package.json`.
- Avoid publishing `funnelops-ai` as a nested folder under a broader parent repo unless you intentionally want a monorepo.
- The current app remains a mock-data, rule-based prototype with no real AI API, database, or authentication yet.

## Recommended v0.6 Improvements

- extract shared health badges, status chips, and summary helpers into reusable components
- add report export in structured JSON alongside Markdown
- add project list filtering aligned with dashboard health filters
- improve mock data coverage with more varied project states and edge cases

## What Not To Build Yet

- full authentication flow
- multi-user collaboration
- database migrations without a finalized schema
- real AI prompt orchestration without structured validation rules
- notification systems or background jobs

These should wait until the data model, workflow states, and reporting requirements are more stable.

## Future Real AI API Integration Plan

1. keep the existing brief input schema as the contract
2. add server-side API route for AI brief generation
3. require structured JSON output validation before saving or displaying results
4. log fallback states when AI output is incomplete
5. preserve explainability by showing missing fields and PM review questions

## Future Supabase / Database Plan

Recommended order:

1. define normalized tables for projects, tasks, milestones, risks, and reports
2. store source brief and generated structured output separately
3. version report snapshots for auditability
4. support project history rather than mutating current state only
5. add seed data that mirrors the current mock schema

## Future Authentication Plan

Recommended order:

1. add simple PM-only auth first
2. separate internal operator roles from client-facing access
3. gate write actions and report exports by role if needed
4. add audit trail requirements before broader team rollout

## Future Deployment Plan

- deploy frontend to Vercel or equivalent managed Next.js host after Git is migrated to the correct repo root
- keep environment setup minimal until real APIs and database are introduced
- add production-safe build validation and preview workflow
- add monitoring only after persistence and authentication exist

## Portfolio Polish Checklist

- capture 3 to 5 clean screenshots across dashboard, AI Brief Builder, and reports
- use `docs/assets/project-health-detail.png` as the canonical project health detail screenshot filename
- record a short 3 to 5 minute walkthrough using the demo script
- prepare resume bullets focused on PM logic and structured workflow design
- prepare interview talking points on MVP scope decisions
- keep documentation consistent with actual current functionality
- avoid claiming real AI automation or production data integrations that do not exist yet
- do not imply screenshots already exist in the repository until the PNG files are actually added
