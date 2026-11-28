# V1.5 inventory

Additive on the existing academy. V1.0–V1.4 modules were not replaced.

## New

- School Q `saas-factory`, six published courses, unpublished roadmap `Q-A01`–`Q-F10`, seven practicals, six academy certificates.
- SaaS Factory at `/academy/saas-factory` and `/academy/saas-factory/studio`.
- Tables in `migrations/0011_v15.sql`, also created in-process by `ensureSaas`.
- One source-checked starter: AI Chat SaaS. Ten other templates are scaffolds.
- In-academy runner: owner/editor sends a message, server calls xAI, ledger row stores only returned tokens.

## Not new systems

Auth, courses, agents, visual workflows, dataset studio, model school, and academy plan checkout stay as they were. Student-product checkout does not call the academy Stripe switch.
