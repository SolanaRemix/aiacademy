# V1.3 visual agent builder

Desktop: node library, canvas (pan, zoom, drag, connect), inspector, security findings, execution console, publish and people panels.

Phone: the same graph as a step list, a connect picker, and tabs for build, inspect, run, and team. Tiny canvas controls are not shown under the `lg` breakpoint.

Supported actions: add, delete, duplicate, connect, disconnect, configure, move, zoom, pan, undo, redo (30 snapshots), save, reload, validate, run, stop, inspect the latest run.

Connections are stored as edges and followed by the server. A line that is not an edge does not exist.

Default personal graph: chat input → grok agent → text output.

Not on the canvas: arbitrary code execution, simultaneous provider calls, schedules, webhooks, or other vendors' replies.
