# V1.3 multi-agent orchestration

V1.2 sequential teams remain the linear runner. V1.3 adds graph presets, still sequential:

| Preset | Shape |
|---|---|
| Research team, software team, automation team | Agent, human approval, second agent, output. |
| Support agent | One draft, then approval, then output. |
| Personal, coding, marketing, strategy, data | One grok-4.5 agent. |
| Document analyst, knowledge base | Keyword retrieval, then an answer or the notes. |

The second model call in a research team is not reached until the approval node is released. That decision is unit-tested. A live two-call team was not run in this pass, so a second grok call was not spent.

Parallel teams, supervisor routers, and unrestricted delegation are not enabled. There is no fan-out edge.
