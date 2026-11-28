# V1.3 workflow engine

Lifecycle stored on `visual_runs.status`: `running`, `paused`, `completed`, `failed`, `cancelled`.

A run records workflow id, version, user, input, output, and per-node steps (status, error, latency, token counts when the provider returns them, provider, model). Cost is not invented.

Ordering is a walk from the chat input along the taken port. Finished nodes are skipped on resume. Approval is re-entered until it is in the approved list. Knowledge retrieval checks collection ownership, ranks by keyword overlap, and does not call the model when the collection is missing or silent. A provider other than xai/grok-4.5 fails closed. The fifth model call is refused. A 16-step guard stops a bad walk.

Stop sets `cancelled` only for a running or paused run owned by that user.

Saving the canvas is not a completed run.
