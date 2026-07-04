# FunnelOps AI Product Requirements

## Product Overview

FunnelOps AI is an internal operations dashboard prototype for marketing teams managing funnel campaigns, personal IP content systems, webinars, and client delivery. It helps transform messy inputs into structured plans, highlight operational risk, and generate PM-friendly reports.

## Objectives

- Reduce time spent turning raw briefs into actionable project plans
- Improve visibility into delivery health and operational blockers
- Help PMs prioritize which projects need attention today
- Standardize weekly reporting outputs for internal review

## Non-Goals

- Real-time collaboration
- Production-grade permissions or user management
- Database-backed persistence
- Real AI model orchestration
- External client portal access

## User Personas

### Marketing Executive

- oversees multiple campaign workstreams
- needs fast visibility into blockers, approvals, and next steps

### AI Project Manager

- structures briefs into plans
- monitors health signals and escalates delivery risks

### Operations Lead

- reviews at-risk projects and reporting outputs across the portfolio

## User Stories

- As a PM, I want to turn a raw brief into a structured plan so that execution starts with clear milestones and tasks.
- As a PM, I want to export structured outputs so they can be reused by future systems.
- As an operations lead, I want to see which projects are at risk so I can intervene early.
- As a PM, I want a weekly report generator so I can summarize health, blockers, and actions quickly.

## Functional Requirements

### Dashboard

- show active project counts and blocked project counts
- show project health overview
- show daily PM triage for the most urgent projects
- allow health status filtering in the overview

### Projects

- list projects with health score and health status
- show project detail with milestones, tasks, dependencies, risks, and PM actions

### AI Brief Builder

- accept brief fields such as client, project type, goal, audience, deliverables, and notes
- generate structured mock plan output
- export generated output as valid JSON

### Weekly Report Generator

- support report scopes for all projects, at-risk only, and single project
- generate a summary, highlights, blockers, and PM actions
- export report as Markdown through copy and download

## Data Model Summary

Current mock data model includes:

- `Project`
  - id
  - name
  - client
  - status
  - departmentOwner
  - summary
  - sopTemplate
  - dependencies
  - risks
  - questions
  - nextActions
  - milestones
  - tasks

- `Milestone`
  - name
  - successCriteria
  - dueDate
  - status

- `TaskItem`
  - title
  - department
  - status
  - dueDate

## Health Scoring Logic

Health starts at 100 and applies rule-based deductions:

- overdue task: -10
- blocked task: -15
- high severity risk: -12
- medium severity risk: -6
- client review or pending approval task: -8

Status mapping:

- `80–100`: `ON_TRACK`
- `60–79`: `WATCH`
- `40–59`: `AT_RISK`
- `0–39`: `CRITICAL`

The system also returns:

- risk reasons with labels, counts, impact, and explanation
- recommended PM actions based on detected delivery conditions

## Reporting Logic

Weekly reporting uses the existing health logic and project/task/risk data to produce:

- executive summary
- project highlights
- risk summary
- blocked or pending items
- recommended PM actions
- next-week priorities
- Markdown output for copy or download

Supported report scopes:

- `ALL_PROJECTS`
- `AT_RISK_ONLY`
- `SINGLE_PROJECT`

## Success Metrics

Prototype success metrics:

- PM can generate a structured brief output in one flow
- PM can identify the top at-risk projects without opening every project detail page
- PM can generate a reusable weekly report without manual rewriting

Future production metrics:

- time saved per brief intake
- time saved per weekly report cycle
- reduction in unnoticed blockers
- approval turnaround visibility

## Risks and Assumptions

### Risks

- mock data may over-simplify real project variability
- rule-based generation may not reflect nuanced client briefs
- health scoring can become misleading if schema quality degrades

### Assumptions

- PMs value structured outputs over freeform notes
- explainable scoring is more useful than opaque automation for early MVP testing
- Markdown and JSON exports are sufficient for early workflow handoff

## Future Enhancements

- real AI brief parsing with validation layer
- database persistence and historical reporting
- collaboration notes and approval logging
- role-based authentication
- deployment-ready environment and team access controls
