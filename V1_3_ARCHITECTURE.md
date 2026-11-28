# V1.3 architecture

The visual studio is a graph of at most 12 nodes. The browser edits the graph. The server is the only thing that walks it.

```text
Canvas or phone list
  → saveVisualGraph (auth, ownership, reviewGraph)
  → visual_workflows + visual_workflow_versions
  → runVisualGraph
  → stepNode (pure) then callGrok or keyword retrieval
  → visual_runs + visual_run_steps
```

Runnable node kinds: `chat_input`, `grok_agent`, `provider_model` (only `xai` / `grok-4.5`), `knowledge`, `condition`, `approval`, `memory`, `output`.

Blocked kinds (HTTP, email, web search, database, schedule, webhook, other model vendors, router, comparison, loop, parallel, delay, file tools) are visible in the library and labeled not integrated. Placing one is a critical finding. Save, run, and publish refuse it.

Condition is the only branch. One edge per port. No fan-out. Cycles are refused. Model budget is 4 calls per run. An approval node pauses and does not call later models until that node id is approved.

Marketplace listings are rows, not a second workflow engine. Install copies the graph onto the signed-in user. Credentials are not part of the graph. A secret-shaped config is a critical finding.
