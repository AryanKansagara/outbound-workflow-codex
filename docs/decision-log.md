# Decision log

## 2026-07-14 — Start with a safe vertical slice

Build the dashboard pipeline and local/mock prospect storage before connecting discovery, email-finding, SMTP, or AI providers. This keeps the first feature testable without external credentials and reduces the risk of sending real email during development.

## 2026-07-14 — Use focused agent responsibilities

Use three focused roles: `pm-agent` creates and maintains GitHub Issues, `dev-agent` implements assigned issues, and `test-agent` verifies completed work with Playwright. This keeps planning, implementation, and verification independently reviewable.

## 2026-07-14 — Credentials stay outside the repository

SMTP, search, email-finder, and AI credentials must be supplied through environment variables or a secret store. They must not be written to browser storage, committed files, issue bodies, logs, or screenshots.

## 2026-07-14 — Review work through pull requests

Each issue is implemented on its own branch and reviewed through an open pull request before merge. E2E verification happens on the implementation branch, and issue closure follows merge plus test-agent confirmation.
# 2026-07-16 — Conifer frontend concept

The existing Vite shell was repurposed as a frontend-only startup landing page based on the supplied Conifer design language. The implementation uses React and CSS only, retains the current dependency set, and includes responsive navigation, light/dark themes, and progressive model details.
