# AI Process

This folder defines a lightweight, professional workflow for coordinated AI agents working on this React Router frontend. The documents here are designed to be human-readable, auditable, and easy to adapt.

Adapted from [git-dariel/mongo](https://github.com/git-dariel/mongo) (Express.js + MongoDB template).

## Purpose

- Provide a single source of truth for planning, architecture, and operating rules.
- Keep agent responsibilities clear to avoid task overlap.
- Make the output reviewable and safe for production changes.

## Files

- TODO.md: Task backlog, in-progress items, and done work.
- ARCHITECTURE.md: System context, design constraints, and key decisions.
- RULES.md: Operating rules and quality bar.
- agents/: Role definitions and handoff expectations.

## Workflow Summary

1. Planner updates TODO.md with scoped tasks and acceptance criteria.
2. Architect updates ARCHITECTURE.md when design impacts occur.
3. PM assigns tasks and maintains dependencies in TODO.md.
4. Developers implement tasks and update status and evidence links.
5. QA writes or updates tests and records results.
6. Security audits code for vulnerabilities before merge (required for auth, API, sensitive data).
7. Reviewer performs final pass against RULES.md and TODO.md.

## How to Use

Acronyms: **PP** Project Planner | **PM** PM | **ARCH** Architect | **DEV** Developer | **QA** QA | **SEC** Security | **REV** Reviewer

Typical flow: PP -> PM -> DEV -> REV. Add ARCH for design changes; QA when testing is needed; SEC for auth, API, or sensitive data changes.

### Agent Purposes

| Agent | Purpose | Why it matters |
| ----- | ------- | ---------------- |
| PP | Turn requests into scoped tasks with acceptance criteria | Without clear tasks, work becomes vague and hard to track. |
| PM | Assign tasks, auto-assign best agent, prevent overlap | No need to choose assignee; PM infers DEV/ARCH/QA/SEC/REV from task type. |
| ARCH | Document design decisions and maintain constraints | Keeps atomic design, API contracts, and rules consistent across changes. |
| DEV | Implement assigned tasks per ARCHITECTURE and RULES | Delivers code that fits the project structure and quality bar. |
| QA | Add or update tests and record evidence | Catches regressions; ensures logic matches acceptance criteria. |
| SEC | Audit code for security vulnerabilities and data exposure | Prevents auth bypasses, XSS, data leaks; required for auth/API/sensitive data. |
| REV | Validate changes against RULES and TODO before merge | Final gate: scope alignment, no regressions, docs updated. |

### Example Prompts (short)

| Agent | Prompt |
| ----- | ------ |
| PP | `PP: add [feature]` |
| PM | `PM: move 008 to In Progress` (auto-assigns DEV/ARCH/QA/SEC by task type) |
| ARCH | `ARCH: task 008 adds new API module – update ARCHITECTURE` |
| DEV | `DEV: implement 008` |
| QA | `QA: add tests for 008` |
| SEC | `SEC: review login security` |
| REV | `REV: review 008` |

### Full prompts (when more context is needed)

- **PP**: PP: I want to add user profile page. Create tasks in TODO.md with acceptance criteria.
- **PM**: PM: Move task 008 to In Progress. (PM auto-assigns best agent; no need to specify.)
- **ARCH**: ARCH: Task 008 introduces a new API module for user profiles. Update ARCHITECTURE.md with the decision and data flow.
- **DEV**: DEV: Implement task 008. Follow ARCHITECTURE and RULES. Tailwind + shadcn only.
- **QA**: QA: Task 008 is done. Add tests for the user profile API hooks. Record coverage in TODO.md acceptance criteria.
- **SEC**: SEC: Audit the login flow for vulnerabilities. Check token handling, input validation, and XSS prevention.
- **REV**: REV: Review changes for task 008. Validate against RULES and TODO acceptance criteria. Confirm ready for merge.

## Conventions

- Keep edits small and traceable.
- Update TODO.md as the source of truth for progress.
- Prefer explicit checklists and acceptance criteria.
- Avoid emojis and decorative formatting.
