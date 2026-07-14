# Project agent instructions

This repository follows the Ponytail approach from DietrichGebert/ponytail.

Before changing code:

1. Understand the request and read the code paths it touches.
2. Ask whether the change needs to exist; avoid speculative features.
3. Reuse existing code and dependencies before adding abstractions.
4. Prefer the standard library and native platform features.
5. Implement the minimum complete solution that is secure, accessible, testable, and maintainable.

Ponytail is not permission to omit trust-boundary validation, error handling, data-loss protection, secrets handling, or accessibility. Keep those safeguards even when the implementation is small.

## Agent workflow

- `pm-agent` turns product requirements into focused GitHub Issues with acceptance criteria and labels.
- `dev-agent` implements one assigned issue at a time, keeps scope tight, and opens a pull request.
- `test-agent` runs Playwright end to end against the feature and reports failures with reproducible steps.

Every feature issue should have acceptance criteria that can be exercised by Playwright. Dev work should not be marked complete without tests or an explicit reason testing is not applicable.
