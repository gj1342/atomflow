# Architecture

This document captures system context, design constraints, and key decisions for the React Router frontend.

## Context

- Stack: React Router 7, TypeScript, Tailwind CSS, shadcn/ui.
- Style: Atomic design with ui (atoms), molecules, organisms, templates, routes (pages).
- Backend-agnostic: API layer abstracts HTTP; swap backends via env configuration.

## Goals

- Maintain clear separation of concerns via atomic design.
- Keep UI behavior consistent and predictable.
- Favor small, testable modules.
- Enable easy connection to different backends (Node.js, Express + PostgreSQL, etc.).

## Non-Goals

- Large-scale framework migration.
- Backend-specific coupling.

## High-Level Overview

- Entry: root.tsx and routes.ts define the app shell and routing.
- Routes: routes/ defines page components (pages in atomic design).
- Templates: components/templates/ provide layout shells.
- Organisms: components/organisms/ handle complex sections with logic and data.
- Molecules: components/molecules/ compose ui components.
- Atoms: components/ui/ (shadcn primitives).
- API: lib/api/ provides backend-agnostic HTTP client and feature modules.
- Stores: stores/ holds Zustand client state.
- Hooks: hooks/ holds shared React hooks.

## Data Flow

1. Route loads and renders a page component.
2. Page uses organisms and optionally templates.
3. Organisms use molecules and hooks for data (API, stores).
4. API client (axios) calls backend via VITE_API_URL.
5. Response flows back through hooks/stores to components.

## Atomic Design Hierarchy

- ui (atoms): Button, Input, Card, etc. No composition of other design-system components.
- molecules: Compositions of ui atoms (e.g. SearchInput, FormField).
- organisms: Complex sections (e.g. Header, UserForm, DataTable).
- templates: Page layouts with placeholders.
- routes: Page instances with real content.

## Backend-Agnostic Design

- lib/api/client.ts: Axios instance with baseURL from import.meta.env.VITE_API_URL.
- lib/api/types.ts: Shared request/response interfaces (no Mongoose or backend-specific types).
- lib/api/*.ts: Feature modules (e.g. users.ts) with getUsers, getUser, createUser, etc.
- Swap backend: Change VITE_API_URL; ensure REST contracts match.

## Key Decisions

| Date | Decision | Rationale | Impact |
| ---- | -------- | --------- | ------ |
| -    | ui as atoms, routes as pages | Avoid redundant folders; shadcn = atoms, routes = pages | Simpler structure |
| -    | Backend-agnostic API layer | Connect to Node, PostgreSQL, or other REST backends easily | Env-based swap |

## Constraints

- TypeScript strictness and lint rules must be respected.
- Tailwind CSS only; no custom CSS unless Tailwind cannot achieve it.
- shadcn components only for UI primitives.
- SOLID and DRY principles apply.
- Security-first approach: validate inputs, sanitize outputs, protect secrets.

## Security Considerations

- All secrets in environment variables; .env files never committed.
- Centralized API client for all network requests.
- Input validation and output sanitization required.
- Authentication tokens handled securely (httpOnly cookies preferred).
- .cursorignore configured to protect sensitive files from agent access.
- Security agent (SEC) review required for authentication, API, and sensitive data changes.

## Risks

- API contract drift between frontend and backend.
- Stale ARCHITECTURE.md or RULES.md may mislead AI or developers.
- Security vulnerabilities from improper input validation or data exposure.
- Dependency vulnerabilities requiring regular npm audit checks.

## Next Review

- Update when introducing new features, cross-cutting patterns, or API changes.
