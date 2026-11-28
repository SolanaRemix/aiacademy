# Authentication and tenancy

The factory uses the existing session. Every project query filters by that user id or a membership row.

Roles:

- Owner: plans, snapshots, deploy requests, domains, invites
- Editor: idea, files, chat, integration GET
- Viewer: read

Invites require an existing academy profile. A browser-supplied project id is not enough.

Generated source tells the reader to authorize on the server. This build does not emit a second auth system or a password store.
