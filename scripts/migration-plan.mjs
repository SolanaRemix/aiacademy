// @ts-check
/**
 * Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
 * (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
 *
 * Applied files are keyed by BASENAME, so the same file applies once no matter
 * which directory it is globbed from. That is what makes the auth schema safe to
 * copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
 * a database that already has `0001_auth.sql` will not re-run it.
 *
 * Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
 * out of scope for both until it is copied up.
 */

/**
 * The `_migrations` key for a migration path (or bare filename).
 * @param {string} path
 * @returns {string}
 */
export function migrationName(path) {
  return path.split("/").pop() ?? path;
}

/**
 * @param {string} path
 * @returns {boolean}
 */
export function isMigrationFile(path) {
  return path.endsWith(".sql");
}

/**
 * Migrations in `paths` that are not yet in `applied`, in apply order.
 * Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
 * @param {Iterable<string>} paths
 * @param {Iterable<string>} applied
 * @returns {Array<{ name: string, path: string }>}
 */
export function pendingMigrations(paths, applied) {
  const done = new Set(applied);
  return [...paths]
    .filter(isMigrationFile)
    .map((path) => ({ name: migrationName(path), path }))
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter(({ name }) => !done.has(name));
}

/**
 * Split a migration file into statements.
 * Neon’s pooled connection rejects several commands in one query, which makes
 * `npm run build` fail on publish even though the local skip path succeeds.
 * Strings, quoted identifiers, comments, and dollar quotes stay intact.
 * @param {string} sql
 * @returns {string[]}
 */
export function splitSqlStatements(sql) {
  /** @type {string[]} */
  const statements = [];
  let current = "";
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inLine = false;
  let inBlock = false;
  /** @type {string | null} */
  let dollar = null;
  while (i < sql.length) {
    const c = sql[i];
    const next = sql[i + 1];
    if (inLine) {
      current += c;
      if (c === "\n") inLine = false;
      i += 1;
      continue;
    }
    if (inBlock) {
      current += c;
      if (c === "*" && next === "/") {
        current += next;
        i += 2;
        inBlock = false;
        continue;
      }
      i += 1;
      continue;
    }
    if (dollar) {
      if (sql.startsWith(dollar, i)) {
        current += dollar;
        i += dollar.length;
        dollar = null;
        continue;
      }
      current += c;
      i += 1;
      continue;
    }
    if (inSingle) {
      current += c;
      if (c === "'" && next === "'") {
        current += next;
        i += 2;
        continue;
      }
      if (c === "'") inSingle = false;
      i += 1;
      continue;
    }
    if (inDouble) {
      current += c;
      if (c === '"') inDouble = false;
      i += 1;
      continue;
    }
    if (c === "-" && next === "-") {
      current += "--";
      i += 2;
      inLine = true;
      continue;
    }
    if (c === "/" && next === "*") {
      current += "/*";
      i += 2;
      inBlock = true;
      continue;
    }
    if (c === "'") {
      inSingle = true;
      current += c;
      i += 1;
      continue;
    }
    if (c === '"') {
      inDouble = true;
      current += c;
      i += 1;
      continue;
    }
    if (c === "$") {
      const tag = /^\$[A-Za-z0-9_]*\$/.exec(sql.slice(i));
      if (tag) {
        dollar = tag[0];
        current += dollar;
        i += dollar.length;
        continue;
      }
    }
    if (c === ";") {
      pushStatement(statements, current);
      current = "";
      i += 1;
      continue;
    }
    current += c;
    i += 1;
  }
  pushStatement(statements, current);
  return statements;
}

/**
 * @param {string[]} statements
 * @param {string} raw
 */
function pushStatement(statements, raw) {
  const stripped = raw
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/--.*$/gm, "")
    .trim();
  if (stripped) statements.push(raw.trim());
}
