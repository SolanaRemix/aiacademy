# V1.5 architecture

The factory is another school plus owned project rows.

- Pure rules live in `src/lib/academy/saas.ts`.
- Persistence lives in `src/lib/academy/saas.server.ts`.
- The browser calls server functions in `fns.ts`. It never sends a tenant id that the server trusts by itself.
- A project is visible to its owner or an invited viewer/editor. Mutations check that role.
- Source files are text rows. Student SQL is stored and not executed.
- The chat runner is the only executable product slice. Export is JSON of those files, without secrets.
- Deploy, domain, and student-product payment stop at explicit non-success statuses.

`ensureSeeded` still seeds earlier schools, then model tables, then SaaS tables.
