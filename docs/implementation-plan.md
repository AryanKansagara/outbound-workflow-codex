# Initial implementation plan

The first vertical slice should be local and safe:

1. Dashboard shell with the pipeline stages from the product spec.
2. Prospect records with institution, contact, fit signal, stage, and next action.
3. Local/mock storage and seed data so the UI is useful without integrations.
4. Playwright coverage for viewing the pipeline and moving a prospect between stages.
5. Adapter boundaries for discovery, email finding, SMTP delivery, AI writing, and reply handling.

External integrations come after the slice is proven. Credentials must be supplied through environment variables or a secret store and must never be persisted in the browser or committed to the repository.

## Decisions needed before application code

- UI/runtime stack (default recommendation: TypeScript with a small web app and Playwright).
- Persistence choice for the mini-PC deployment (default recommendation: SQLite for the MVP).
- Whether the dashboard is single-user only in v1.
