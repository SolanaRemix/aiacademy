# V1.5 API

All routes are authenticated server functions except `getSaasHome`, which allows a signed-out catalog view.

| Function | Effect |
|---|---|
| `getSaasHome` | School and template labels |
| `getSaasDesk` / `createSaasProject` / `getSaasProject` | Owned projects |
| `saveSaasFile` / `snapshotSaasProject` / `restoreSaasProject` / `exportSaasProject` | Source |
| `saveSaasIdea` / `suggestSaasIdea` | Notes. Suggest calls the model |
| `saveSaasPlan` / `addSaasSeat` / `requestSaasCheckout` | Plan text, not charged, checkout not connected |
| `sendSaasChat` | One live xAI call unless quota or duplicate key stops it |
| `inviteSaasMember` | Viewer or editor |
| `saveSaasLaunch` / `requestSaasDeploy` / `saveSaasDomain` | Copy, not integrated, unverified |
| `testSaasIntegration` | Guarded GET |
| `getSaasAnalytics` | Counts and a null revenue |
| `probeSaasIsolation` | Whether this session can see the id |
| `getSaasOps` | Admin or reviewer counts |
