# Development guide

## Workflow

1. `pm-agent` reads the product specification and creates a focused issue with acceptance criteria.
2. `dev-agent` implements one assigned issue, updates tests and documentation, and opens a pull request.
3. `test-agent` runs the relevant Playwright scenarios and records failures with reproducible details.
4. The issue is closed only after the acceptance criteria, automated checks, and documentation are complete.

Implementation branches use `feat/issue-N-short-name` or `fix/issue-N-short-name`. The dev-agent opens a pull request before the issue is closed. The test-agent verifies the branch or pull request, and the issue remains open until the pull request is reviewed and merged.

## Commands

```bash
npm install
npm run dev
npm run build
npm run test:e2e
```

## Documentation checklist

- Update `docs/README.md` when adding a new document.
- Update the product or implementation documentation when behavior changes.
- Add a decision-log entry for meaningful architecture, security, data, or provider choices.
- Document new environment variables without including secret values.
- Keep setup and test commands current.

## Safety rules

Development and end-to-end tests must never send real outbound email or expose credentials. Use local fixtures and mocked provider adapters until an explicit production-sending workflow exists.

## GitHub issue routing

Issues use labels for lifecycle and agent routing. Since `pm-agent`, `dev-agent`, and `test-agent` are repository roles rather than GitHub accounts, they are represented by `agent:pm`, `agent:dev`, and `agent:test` labels. A normal feature issue moves through `agent:dev` → `agent:test`; the test agent comments with results before the issue is closed.

New issues should have a clear outcome, scope/non-goals, acceptance criteria, dependencies/risks, and safety checks. The templates in `.github/ISSUE_TEMPLATE/` provide the minimum structure.
