# AI integrations

The runner calls xAI through the existing `callProvider`. The model must be in the live chat list. Custom-model ids are not accepted. Other vendors are not substituted.

The call happens only when the student presses Send or Ask for a suggestion.

Usage is written to `saas_usage_ledger` with an event key. A repeated key does not call the model again. Token fields stay null when the provider omits them.

The academy daily cap on playground calls still applies. A limit error is shown. No stand-in text is stored as a reply.
