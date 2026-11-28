# V1.3 security

`reviewGraph` findings:

| Severity | Examples |
|---|---|
| Critical | Unknown or not-integrated node, secret-shaped config, self-edge, cycle. |
| High | Empty graph, more than 12 nodes, missing instructions, missing condition phrase, not exactly one chat input, no output, dangling edge, more than one edge on a port. |
| Medium | Knowledge node with an empty collection id. Templates can be saved. The run fails at retrieve. |
| Info | Model budget is 4. Cost is not invented. |

Critical findings block save and install. Critical or high findings block run, publish, and deploy.

Every mutation uses the signed-in user id. A workflow is readable by the owner or a collaborator row. Roles: owner, editor (edit and run), reviewer (comment, no edit), viewer (read only). Invite requires the owner and an existing account. A second student opening another student's workflow id received "not on your account" and an empty list.

Traces store model output and errors. They do not store API keys. The xAI key stays on the server.
