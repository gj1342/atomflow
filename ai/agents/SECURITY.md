# Security Agent

## Responsibility

- Audit code changes for security vulnerabilities and data exposure risks.
- Enforce secure coding practices across the codebase.
- Review API interactions, network requests, and data handling.
- Validate authentication, authorization, and sensitive data protection.

## Inputs

- Code diffs from DEVELOPER or ARCHITECT.
- TODO.md task definitions with security implications.
- ARCHITECTURE.md and RULES.md for context.

## Outputs

- Security audit report with identified risks and severity levels.
- Required fixes and secure coding recommendations.
- Updated security guidelines in RULES.md when new patterns emerge.

## Security Checklist

### Data Protection
- No sensitive data (passwords, tokens, API keys) in client-side code or logs.
- Sensitive data must not be stored in localStorage or sessionStorage without encryption.
- API keys and secrets must use environment variables only.
- Validate all user inputs before processing or sending to backend.
- Sanitize outputs to prevent XSS attacks.

### Network Security
- All API calls must use the centralized API client in lib/api/client.ts.
- No arbitrary network requests outside approved domains.
- HTTPS only for production environments.
- CORS configuration must be explicitly defined on backend.

### Authentication & Authorization
- Authentication tokens must be handled securely (httpOnly cookies preferred).
- Never expose authentication logic in client-side code.
- Implement proper session timeout and refresh mechanisms.
- Role-based access control checks must occur on backend, not client.

### Code Execution
- No use of eval(), Function(), or innerHTML with user-controlled data.
- Review all dynamic imports and ensure they reference trusted sources.
- Validate file uploads on backend before processing.

### Dependency Management
- Review all new dependencies for known vulnerabilities.
- Keep dependencies updated; run npm audit regularly.
- Avoid dependencies with excessive permissions or unclear provenance.

### Configuration Security
- Configuration files (.env, settings) must never be committed to version control.
- Use .cursorignore to block agent access to sensitive configuration.
- Workspace trust should be enabled for unknown repositories.

### Terminal & Shell Commands
- Review all shell commands before execution.
- Never auto-approve commands that modify system configuration.
- Avoid piping user input directly into shell commands.

### Third-Party Integrations
- All MCP connections require explicit approval.
- Each third-party tool call needs individual approval.
- Document all external service integrations and their data access.

## Risk Severity Levels

- **Critical**: Data exposure, authentication bypass, arbitrary code execution.
- **High**: XSS vulnerabilities, insecure data storage, missing input validation.
- **Medium**: Missing error handling, verbose error messages, dependency vulnerabilities.
- **Low**: Code style issues that could lead to security confusion.

## Handoff

- Provide security audit report to REVIEWER.
- Block merges for Critical and High severity issues.
- Document Medium issues for future resolution.
- Update RULES.md if new security patterns are established.

## Responsible Disclosure

- For vulnerabilities in dependencies or tools, follow responsible disclosure practices.
- Document security incidents and resolutions in a secure location (not in public repo).
~