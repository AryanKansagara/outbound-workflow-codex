# Outbound Workflow Codex

An MVP foundation for a timezone-aware B2B outbound workflow for modular soil-bed and sky-garden prospects.

## Agent roles

- `pm-agent` — creates focused GitHub Issues from the product spec.
- `dev-agent` — implements an assigned issue and opens a pull request.
- `test-agent` — verifies every feature end to end with Playwright.

See [AGENTS.md](AGENTS.md) and `.agents/` for the role instructions.

Project documentation is maintained in [docs/README.md](docs/README.md), including the product specification, implementation plan, decision log, and development guide.

## Product scope

The source product spec is in `docs/spec/outbound-workflow-spec.md`. The initial implementation should prioritize a safe vertical slice of the dashboard and pipeline before integrations with SMTP, Tavily, email finders, or OpenRouter.
