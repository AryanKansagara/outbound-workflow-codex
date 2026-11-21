# Conifer frontend concept

A frontend-only, Conifer-inspired startup landing page built from the supplied warm-dark, terminal-native design system. It includes responsive navigation, theme switching, progressive model details, and accessible motion preferences.

## Run locally

Use `npm run dev` to start the frontend, `npm run build` for a production build, and `npm run test:e2e` for the browser test.

## Previous project notes

An MVP foundation for a timezone-aware B2B outbound workflow for modular soil-bed and sky-garden prospects.

## Agent roles

- `pm-agent` — creates focused GitHub Issues from the product spec.
- `dev-agent` — implements an assigned issue and opens a pull request.
- `test-agent` — verifies every feature end to end with Playwright.

See [AGENTS.md](AGENTS.md) and `.agents/` for the role instructions.

Project documentation is maintained in [docs/README.md](docs/README.md), including the product specification, implementation plan, decision log, and development guide.

## Product scope

The source product spec is in `docs/spec/outbound-workflow-spec.md`. The initial implementation should prioritize a safe vertical slice of the dashboard and pipeline before integrations with SMTP, Tavily, email finders, or OpenRouter.
