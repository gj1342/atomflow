# Rules

These rules define how agents operate in this codebase. They prioritize clarity, safety, and traceability.

## Operating Rules

1. TODO.md is the source of truth for scope and status.
2. Avoid overlapping work. PM assigns tasks with clear boundaries.
3. Keep changes minimal and relevant to a single task.
4. Document decisions in ARCHITECTURE.md when design changes occur.
5. Use professional, neutral language in all documentation.
6. Avoid emojis and decorative formatting in docs under ai/.
7. Follow atomic design: ui (atoms) -> molecules -> organisms -> templates -> routes (pages).
8. Follow existing project conventions; do not introduce new architectural patterns unless explicitly required and approved.

## Communication Format

- Each agent reports: scope, files touched, risks, and verification steps.
- Handoffs include links to relevant sections in TODO.md and ARCHITECTURE.md.

## Quality Bar

- Code must build with `npm run build` and typecheck with `npm run typecheck`.
- Tests are required for logic-heavy changes; add or update tests under the relevant area.
- No sensitive data in logs or client-side storage.
- Error handling should be centralized when possible.

## Security Rules

- No sensitive data (passwords, tokens, API keys) in client-side code or logs.
- All API calls must use the centralized client in lib/api/client.ts.
- Environment variables only for secrets; never commit .env files.
- Validate all user inputs; sanitize all outputs.
- No use of eval(), Function(), or innerHTML with user-controlled data.
- Authentication tokens handled securely (httpOnly cookies preferred).
- HTTPS only in production.
- Review all dependencies for vulnerabilities with npm audit.
- Use .cursorignore to block agent access to sensitive files.
- Terminal commands require explicit approval; avoid auto-approval.
- All MCP and third-party integrations require approval.

## Frontend-Specific Rules

- Tailwind CSS only. No custom CSS unless Tailwind cannot achieve the result.
- shadcn components only for UI primitives; place under components/ui/.
- SOLID: Single responsibility, open/closed, dependency inversion (e.g. API adapter pattern).
- DRY: Shared logic in hooks, lib, stores.
- Performance: Lazy routes, memoization where beneficial, code splitting.
- Dependencies: axios for HTTP, zustand for client state, @tanstack/react-query for server state.

## Review Checklist

- Requirements match TODO.md acceptance criteria.
- Atomic design hierarchy respected (no circular or downward dependencies).
- No security regressions (validation, data exposure, XSS vulnerabilities).
- Security agent approval for changes involving authentication, API calls, or sensitive data.
- Docs updated if behavior changes.
- Tests added or updated as needed and recorded in TODO.md.
