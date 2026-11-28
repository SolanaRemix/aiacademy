# Usage metering

Window: today, UTC.

Counted: successful `ai_chat` rows. Failed and in-flight rows do not consume quota.

Default quota is 5 when no plan is active. An active plan can set 1–40. That cap is an academy limit, not an invoice.

`sumTokens` adds only provider-returned counts. If every row lacks tokens, the total stays null.

Idempotency: unique `event_key`. The ledger row is inserted before the provider call.
