# V1.3 API reference

Server functions in `src/lib/academy/fns.ts`. All mutations require the session. Identifiers come from the session, not the client.

| Function | Auth | Behavior |
|---|---|---|
| `getVisualDesk` | yes | Workflows you own or collaborate on, plus your knowledge collections. |
| `getVisual` | yes | Graph, review, runs, steps, comments, versions, collaborators, tests, deploys. Null if you cannot view it. |
| `saveVisualGraph` | yes | Rejects critical findings. Writes a version. |
| `runVisualGraph` | editor or owner | Walks the graph. Optional `approveNodeId` resumes a pause. |
| `stopVisualRun` | owner of the run | Cancels running or paused. |
| `getMarketplace` | optional | Free published rows, real install counts, real review averages, pending queue for admins. |
| `previewMarketListing` | no | Official template or a published free listing. |
| `installMarketListing` | yes | Private copy. |
| `publishMarketListing` | owner | `pending_review`. |
| `reviewMarketListing` | admin | `published` or `rejected`. Does not set verified. |
| `rateMarketListing` | installer | 1–5, one row per user. |
| `inviteVisualMember` | owner | editor, reviewer, or viewer. |
| `commentVisualNode` | editor, reviewer, or owner | |
| `deployVisualWorkflow` | editor or owner | `not_integrated` or a security refusal. |
| `restoreVisualVersion` | editor or owner | New version from an old snapshot. |
| `saveVisualCase` | editor or owner | Stores a prompt. Does not run it. |
| `uninstallVisualCopy` | installer | Deletes that copy. |
| `compareVisualVersions` | viewer or better | Node-level difference. |
