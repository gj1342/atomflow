# TODO

This file is the task ledger for AI agent work. All work should be represented here before implementation starts.

## Legend

- Status: Backlog, In Progress, Blocked, Done
- Priority: P0 (urgent), P1 (high), P2 (normal), P3 (low)
- Owner: PP (Planner), PM, ARCH (Architect), DEV (Developer), QA, SEC (Security), REV (Reviewer)

## Backlog

| ID  | Title | Status | Priority | Owner | Dependencies | Acceptance Criteria |
| --- | ----- | ------ | -------- | ----- | ------------ | ------------------- |
| -   | -     | -      | -        | -     | -            | -                  |

## In Progress

| ID  | Title | Status | Priority | Owner | Dependencies | Acceptance Criteria |
| --- | ----- | ------ | -------- | ----- | ------------ | ------------------- |
| -   | -     | -      | -        | -     | -            | -                  |

## Blocked

| ID  | Title | Status | Priority | Owner | Dependencies | Acceptance Criteria |
| --- | ----- | ------ | -------- | ----- | ------------ | ------------------- |
| -   | -     | -      | -        | -     | -            | -                  |

## Done

| ID  | Title | Status | Priority | Owner | Dependencies | Acceptance Criteria |
| --- | ----- | ------ | -------- | ----- | ------------ | ------------------- |
| 001 | Define AI agent workflow structure | Done | P1 | Planner | - | ai/README.md, ai/TODO.md, ai/RULES.md, ai/ARCHITECTURE.md, ai/agents/ |
| 002 | Add AI workflow reference to README | Done | P2 | Planner | 001 | README.md updated with AI workflow section |
| 003 | Tailor AI rules to frontend standards | Done | P2 | PM | 001 | ai/RULES.md updated for frontend, Tailwind, shadcn, atomic design |
| 004 | Restructure app with atomic design | Done | P2 | Developer | 001 | molecules/, organisms/, templates/; ui=atoms, routes=pages |
| 005 | Add backend-agnostic API layer | Done | P2 | Developer | 001 | lib/api/client.ts, types.ts, users.ts |
| 006 | Install axios, zustand, @tanstack/react-query | Done | P2 | Developer | - | package.json updated |
| 007 | Migrate Welcome into organisms | Done | P2 | Developer | 004 | Welcome moved to organisms/HomeHero |

## Notes

- Keep IDs stable. Do not reuse IDs.
- Move tasks between sections instead of changing the status only.
- Add evidence links (PRs, test outputs, docs) in the Acceptance Criteria column when done.
