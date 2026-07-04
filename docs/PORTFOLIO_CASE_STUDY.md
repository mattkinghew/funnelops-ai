# FunnelOps AI Portfolio Case Study

## Background

FunnelOps AI started as a prototype for a marketing agency workflow problem: project managers and marketing executives often receive incomplete client briefs, then have to manually turn them into milestones, tasks, risk notes, approvals, and reporting outputs.

The goal was not to build a full production platform immediately. The goal was to show a practical internal-tool direction that combines AI-style structured output with project operations logic.

## Problem

Agencies handling webinars, funnel launches, personal IP content systems, and client delivery projects face recurring operational friction:

- client briefs arrive in messy formats
- dependencies and approvals are easy to miss
- project risk is often reactive instead of visible early
- weekly PM reports are time-consuming to prepare manually

This creates delays, unclear ownership, and inconsistent delivery quality.

## Users

- Marketing Executive managing multiple active client deliverables
- AI Project Manager translating briefs into execution plans
- Operations lead reviewing risk, approvals, and weekly delivery health

## Product Goal

Create a lightweight internal dashboard that helps a PM:

1. turn a raw brief into a structured plan
2. identify health and risk signals across projects
3. prioritize daily PM follow-up
4. generate a reusable weekly report

## Core User Journey

1. Open the dashboard to see which projects need attention today.
2. Review project health, risk reasons, and recommended PM actions.
3. Open `AI Brief Builder` to structure a new or messy inbound brief.
4. Export the brief output as JSON for future automation or storage.
5. Open `Reports` to generate a weekly operations summary in Markdown.

## Feature Breakdown

### AI Brief Builder

- captures a client brief with campaign and delivery context
- produces structured plan sections such as milestones, tasks, risks, and PM questions
- exports valid JSON for downstream use

### Project Health Score

- scores projects from 0 to 100
- explains deductions through risk reasons
- translates project state into `ON_TRACK`, `WATCH`, `AT_RISK`, or `CRITICAL`

### Daily PM Triage

- surfaces the top projects needing attention today
- prioritizes critical and at-risk work before lower urgency work

### Weekly Report Generator

- summarizes project health, blockers, risks, and PM actions
- supports all projects, at-risk only, or single-project report scope
- exports Markdown for reporting workflows

## AI PM Thinking

This project is framed as an AI PM portfolio piece because it focuses on operational structure rather than just UI features. The core value is not "chat with AI." The core value is:

- structuring ambiguous inputs
- exposing decision points
- reducing PM follow-up latency
- making project risk legible and repeatable

## Project Management Logic

The prototype models PM behavior in a rule-based way:

- every generated task belongs to a department
- milestones require success criteria
- project health deductions explain why attention is needed
- recommended PM actions are derived from blockers, overdue work, and approval delays
- weekly reports summarize action-oriented outputs instead of raw data dumps

## Risk Management Logic

Risk is treated as an operating signal, not just a passive note.

- blocked tasks have higher health impact than medium risks
- approval delays and client review states are treated as delivery friction
- risk reasons are surfaced in both project detail and dashboard views
- weekly reports aggregate blockers and top risk explanations for PM follow-up

## Data / Schema Thinking

Even though the app uses mock data, the structure is intentional:

- projects have milestones, tasks, dependencies, risks, questions, and next actions
- tasks include department ownership and status
- health utilities consume project, task, and risk inputs separately
- report generation consumes a structured project list plus scope selection

This creates a clean path toward a future real schema in Supabase or another backend.

## MVP Scope Decisions

The prototype deliberately avoids:

- real database integration
- authentication
- LLM API integration
- collaboration workflows
- file ingestion

Those were excluded to keep the MVP focused on proving product logic, UI flow, and PM utility first.

## What I Would Build Next

- persistent project storage and audit-friendly schema
- real AI parsing with structured validation
- richer approval workflow states
- shared reusable design components for health and reporting
- deployment and demo environment setup

## Interview Talking Points

- Why I started with mock data and rule-based logic before adding AI infrastructure
- How I converted PM operations needs into a practical data model and UI flow
- How the health score logic supports prioritization, not just visualization
- Why export formats like JSON and Markdown matter for real workflow adoption
- What I would change when moving from prototype to production internal tool
