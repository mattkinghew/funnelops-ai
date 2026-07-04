# FunnelOps AI Demo Script

## Opening Pitch

FunnelOps AI is a prototype for marketing agency project operations. It helps a PM turn messy client briefs into structured plans, identify at-risk delivery work, and generate weekly reports without needing a database or a real AI backend yet.

## Problem Explanation

Many marketing teams manage projects across documents, chat threads, and manual updates. That makes it hard to:

- standardize project intake
- see which work is blocked or waiting on approval
- explain project health clearly
- produce weekly PM reports quickly

This prototype demonstrates a structured solution to that workflow problem.

## Demo Flow

Target length: 3 to 5 minutes.

1. Start on the dashboard.
2. Show `Daily PM Triage`.
3. Show `Project Health Overview`.
4. Open one project detail page.
5. Open `AI Brief Builder`.
6. Generate a structured plan.
7. Show JSON export and copy/download actions.
8. Open `Reports`.
9. Generate a weekly report and show Markdown export.
10. Close with product and portfolio framing.

## What To Click First

Start at `/` and explain that the dashboard is designed for a PM’s first five minutes of the day.

Point to:

- top projects needing attention today
- health score and risk reasons
- actionable PM follow-up

## How To Explain AI Brief Builder

Say:

"This page is designed for the messy intake problem. Instead of keeping a raw brief in notes or chat only, the PM can enter core project information and generate a structured plan with milestones, tasks, risks, PM questions, and next actions."

Then note:

- current generation is mock and rule-based
- output structure is intentionally reusable
- this creates a clean handoff format for future automation

## How To Explain JSON Export

Say:

"The JSON export matters because it turns the planning output into a machine-readable object. That could later feed a database insert, an automation workflow, or another AI agent without forcing the PM to rewrite the plan."

Show:

- `Copy JSON`
- `Download JSON`
- JSON preview section

## How To Explain Project Health Score

Say:

"The health score is explainable and rule-based. It starts from 100, then deducts points for blocked tasks, overdue work, approval delays, and risk severity. The goal is not perfect prediction. The goal is fast operational prioritization."

Highlight:

- score
- status badge
- risk reasons
- recommended PM actions

## How To Explain Daily PM Triage

Say:

"This section answers a simple PM question: what needs attention today? It prioritizes critical and at-risk projects first, so the user does not need to manually inspect every record before starting follow-up."

Point out:

- top 3 priority projects
- top risk reason
- 1 to 2 suggested PM actions

## How To Explain Weekly Report Generator

Say:

"Once the PM has reviewed project health, they can generate a weekly report with one scope selector. The output summarizes health, risks, blocked work, PM actions, and next priorities in Markdown, which is a practical format for internal reporting."

Show:

- all projects vs at-risk vs single project scope
- executive summary
- risk and blocker sections
- `Copy Markdown`
- `Download Markdown`

## Closing Statement For AI PM Interviews

FunnelOps AI is a deliberate MVP. I focused on workflow structure, explainable scoring, and reusable exports before adding real AI infrastructure, a database, or auth. That let me validate the PM logic first and build a clearer path toward a production internal tool.
