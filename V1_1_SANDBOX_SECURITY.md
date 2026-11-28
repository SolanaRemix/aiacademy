# V1.1 sandbox security

Student source is not executed.

`requestExecution` validates the signed-in user, allows only `python` or `javascript`, caps the body at 20,000 characters, and caps requests at 30 per UTC day. It inserts `code_execution_jobs.status = 'blocked'` and returns `worker_not_configured`.

It does not call `eval`, `Function`, a child process, or a container. There is no network egress from student code because the code never starts. CPU, memory, and duration are not measured, and the console says they were not measured.

Stop does not pretend to cancel a worker.

Snippets are selected with `user_id =` the session user. Another student’s id in the request does not return their source. Visibility `unlisted` still has no public route.

The editor is Monaco. Highlighting runs in the browser. It does not run the program.

Comparison panels call xAI only for `grok-4.5` when that panel is set to live. Every other provider is stored as `not_configured` with an empty output. Simulated panels are written by the academy and are excluded from the multi-model verdict. A comparison is marked successful only when two different live models both return. That cannot happen until a second provider is configured.

This is not a secure execution product. It is an explicit blocker until an isolated worker exists outside the application server.
