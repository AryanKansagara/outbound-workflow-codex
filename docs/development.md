# Development guide

## Workflow

1. `pm-agent` reads the product specification and creates a focused issue with acceptance criteria.
2. `dev-agent` implements one assigned issue, updates tests and documentation, and opens a pull request.
3. `test-agent` runs the relevant Playwright scenarios and records failures with reproducible details.
4. The issue is closed only after the acceptance criteria, automated checks, and documentation are complete.

## Documentation checklist

- Update `docs/README.md` when adding a new document.
- Update the product or implementation documentation when behavior changes.
- Add a decision-log entry for meaningful architecture, security, data, or provider choices.
- Document new environment variables without including secret values.
- Keep setup and test commands current.

## Safety rules

Development and end-to-end tests must never send real outbound email or expose credentials. Use local fixtures and mocked provider adapters until an explicit production-sending workflow exists.
