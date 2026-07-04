# FunnelOps AI LinkedIn Post Drafts

## Short Post

Built `FunnelOps AI`, a portfolio prototype for AI PM and project operations in marketing teams.

It turns messy briefs into structured plans, uses rule-based health scoring to flag at-risk work, and generates PM-ready weekly reports.

Current version is intentionally lightweight:

- mock data only
- rule-based logic
- no database
- no real AI API yet

I wanted to validate workflow value and PM logic before adding more infrastructure.

## Detailed Post

I recently built `FunnelOps AI`, a small portfolio prototype focused on AI PM and project operations for marketing delivery teams.

The problem I wanted to explore was simple: teams often receive messy client briefs, then manually translate them into tasks, milestones, risk notes, approvals, and weekly reporting. That process is repetitive, inconsistent, and hard to scale.

This prototype includes:

- an AI Brief Builder that turns a raw brief into a structured project plan
- JSON export for future automation or database handoff
- a rule-based Project Health Score with explainable risk reasons
- Daily PM Triage to highlight which projects need follow-up first
- a Weekly Report Generator with Markdown output

The current version is honest about its scope:

- mock data only
- rule-based scoring
- no authentication
- no real AI API integration yet

I chose that trade-off on purpose so I could validate structure, reporting flow, and PM decision logic before adding backend complexity.

## Technical / Project-Focused Post

Shipped `FunnelOps AI`, a Next.js + TypeScript + Tailwind CSS prototype designed as an AI PM / project operations case study.

The goal was not to build a chatbot. The goal was to productize a project-operations workflow:

- convert messy marketing briefs into structured execution plans
- expose blocked work, overdue tasks, and approval delays through rule-based health scoring
- support daily PM triage across multiple projects
- generate stakeholder-ready weekly reports in Markdown

Why no real AI API yet?

Because I wanted the MVP to prove three things first:

1. the structured output shape is useful
2. the PM logic is explainable
3. the reporting workflow is worth automating further

Current version uses mock data and local rule-based logic only, but it provides a clear path toward future database and AI integration.
