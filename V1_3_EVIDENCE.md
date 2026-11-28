# V1.3 evidence

| Check | Status | Evidence |
|---|---|---|
| V1.2 systems preserved | VERIFIED | Linear workflow, agent, knowledge, and fine-tune modules were not replaced. School navigation still lists them. |
| Visual editor | VERIFIED | Signed-in studio showed the personal graph, library including not-integrated nodes, save, and a completed run. |
| Workflow engine | VERIFIED | One persisted run: completed, node statuses finished / live_ok / finished. |
| Live model | VERIFIED | grok-4.5, 3053 ms, 1287 prompt tokens, 2 completion tokens, text "Unknown." |
| Tool execution | VERIFIED as blocked | HTTP save refused. No HTTP, email, SQL, or web search call was made. |
| Multi-agent pause | VERIFIED in unit test | `stepNode` on the research gate returns pause before the analyst. A live two-step team was not run. |
| Debugging console | VERIFIED | The console showed status, provider, model, latency, and token counts. Cost was not invented. |
| Marketplace search | VERIFIED | Public page listed the twelve templates, filters, and the paid-disabled sentence. Desktop and phone smoke had no console errors and no horizontal overflow. |
| Install | VERIFIED | Install count moved from 0 to 1. Verified stayed false. No reviews were invented. |
| Publishing | VERIFIED as pending | Submission stored, not public. Admin approve was not clicked because this account is not an administrator. |
| Versioning | IMPLEMENTED | Versions are written on save. The v1 chip rendered. Restore and compare were not clicked. |
| Collaboration | IMPLEMENTED | Invite and comment functions exist and are role-checked. A second account was not invited. |
| Tenant isolation | VERIFIED | Other Student could not read workflow 1. |
| Security review | VERIFIED | HTTP node blocked save. Unit tests cover secrets, cycles, and fan-out. |
| Deployment | BLOCKED | Request stored `not_integrated`. No target confirmed a deploy. |
| Payments | BLOCKED | Paid filter is empty. No payment provider. |
| Other model vendors | BLOCKED | Library marks them not integrated. Unit test fails closed. |
| Embeddings | NOT IMPLEMENTED | Knowledge path is keyword overlap only. |
| Parallel, loops, schedules, webhooks | NOT IMPLEMENTED | Placing them is a critical finding. |
| Code execution | NOT IMPLEMENTED | Unchanged sandbox policy. The visual runner never evals student code. |
