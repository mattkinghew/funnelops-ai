# FunnelOps AI Portfolio Launch Checklist

## GitHub Cleanup Checklist

- confirm `README.md` reflects the current product scope and limitations
- confirm all docs describe mock data and rule-based logic accurately
- remove or ignore accidental local-only files before publishing
- verify screenshot placeholder paths match the intended asset names
- make sure no secrets, tokens, or environment files are present
- confirm project title and route list are consistent across docs

## Screenshot Checklist

- screenshots are optional presentation assets and are not required for local development
- capture `docs/assets/dashboard-overview.png`
- capture `docs/assets/project-health-detail.png`
- capture `docs/assets/ai-brief-builder.png`
- capture `docs/assets/json-export.png`
- capture `docs/assets/weekly-report-generator.png`
- capture `docs/assets/markdown-preview.png`
- export screenshots with the canonical filenames above into `docs/assets/`

## Vercel Deployment Checklist

- run `npm run lint`
- run `npx next build --webpack`
- confirm no environment variables are required
- import the repository into Vercel
- confirm Next.js is detected correctly
- deploy and open the live URL
- test the main routes after deployment

## Demo Recording Checklist

- prepare one clean 3 to 5 minute flow using `docs/DEMO_SCRIPT.md`
- start on the dashboard
- show Daily PM Triage and health filtering
- open one project detail page
- generate an AI Brief output
- show JSON export
- generate a weekly report
- end with MVP trade-offs and what would be built next

## LinkedIn Post Checklist

- choose one draft from `docs/LINKEDIN_POST_DRAFTS.md`
- keep wording honest about mock data and rule-based logic
- include 2 to 4 screenshots
- mention product goal and target users
- add GitHub repo link and live demo link if available
- include a short note on what you want feedback on

## CV Update Checklist

- choose the most accurate bullets from `docs/RESUME_BULLETS.md`
- tailor bullets separately for AI PM, AI Project Manager, or Growth Operations roles
- avoid claiming production deployment if not completed
- mention structured outputs, health scoring, PM triage, and reporting
- align wording with the exact project scope shown in GitHub

## Final Validation Checklist

- `npm run lint` passes
- `npx next build --webpack` passes
- README screenshot section stays free of broken image links
- docs folder includes launch, deployment, interview, and resume materials
- no product logic was changed during the launch-pack round
