# V1.6 acceptance

| Gate | Skill check, career, portfolio | Tutor | Deploy, DNS, student checkout |
|---|---|---|---|
| UI | Profile tabs and Settings connections | Ask button | Existing factory buttons unchanged |
| Client handler | Server functions | `askCoach` | Unchanged |
| API | Authenticated | Authenticated | Authenticated |
| RBAC | Own rows only | Own call | Unchanged |
| Tenant isolation | Update requires your user id | Own context only | IMPLEMENTED earlier, not re-signed-in this pass |
| Service logic | Pure rules unit-tested | Prompt forbids invented facts | not_integrated / not_connected |
| Database | Tables created on request and in `0012_v16.sql` | Tutor session only after a real reply | Unchanged |
| Provider | NOT APPLICABLE | Only after Ask. Not called in tests | NOT CONNECTED |
| Read-back | Unit tests of rules. Signed-in round trip NOT VERIFIED | NOT VERIFIED | NOT VERIFIED |
| Audit | skill.check, career.save, portfolio.create | Usage log on the call | Unchanged |
| Tests | `intelligence.test.ts` passed | Prompt text tested. No live call | Prior saas tests passed |
| Failure | Duplicate answers are not inserted. Public without confirmation is refused | Empty or HTTP error is shown, not replaced | Status stays blocked |

Signed-in create project → export was not executed in this pass. That chain stays IMPLEMENTED from V1.5, NOT VERIFIED.
