# V1.6 implementation report

## Added

- Skill passport, four scored checks, career roadmap, portfolio, tutor button, connection list, admin row counts.
- Migration `0012_v16.sql`.

## Preserved

Courses, exams, certificates, XP, agents, custom models, factory limits, and the existing playground. Ten factory templates remain scaffolds. The chat starter remains the only source-checked template.

## Not this release

- A second running app per student.
- SQL studio, object storage, email campaigns, hackathon results, MCP connections.
- Live training, GPU hosting, verified domains, student-product charges, revenue.
- Signed-in browser proof of create → chat → read-back. The code path exists from V1.5 and was not exercised here.
- Every A–F lesson as its own course. Those roadmap codes stay unpublished.

## Classification

PARTIALLY VERIFIED. The new rules were executed in unit tests. The signed-in screens and the live tutor were not.
