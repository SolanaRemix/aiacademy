# V1.3 publishing and versioning

Every save writes `visual_workflow_versions` and bumps the workflow version. Restore copies an older graph forward as a new version. Compare reports node identity differences between two stored versions. It is not a character diff.

Publish path: owner only, security review must not be blocked, then `marketplace_listings.status = pending_review`, `verified = false`. A slug owned by someone else is rejected. The listing is not public until an administrator sets `published` or `rejected`. Verified is not flipped by that decision.

Official templates stay unverified. Student listings do not expose keys, environment variables, or private knowledge documents because those values are not stored in the graph, and a secret-shaped string is refused.
