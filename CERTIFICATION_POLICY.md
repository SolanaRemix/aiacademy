# Certification policy

GODS AI Academy certificates are records that the named student met this academy’s rules for that credential. They are not accredited degrees, government licenses, or professional registrations.

## Types

| Key | Title | Courses | Practical | Minimum plan | Approval |
|---|---|---|---|---|---|
| foundations | AI Foundations Certificate | ai-foundations | limits-brief | free | automatic if eligible |
| prompt | Professional Prompt Engineering Certificate | prompt-engineering | business-prompt | pro | automatic if eligible |
| model-specialist | AI Model Specialist Certificate | foundations, chatgpt-openai, google-gemini, xai-grok | model-comparison | pro | automatic if eligible |
| builder | AI Application Builder Certificate | ai-builders | builder-review | professional | automatic if eligible |
| automation | AI Automation Specialist Certificate | ai-business | workflow-design | professional | automatic if eligible |
| agent | AI Agent Developer Certificate | ai-agents | agent-spec | professional | automatic if eligible |
| advanced | Advanced AI Professional Certificate | advanced-ai | production-review | professional | automatic if eligible |
| master | GODS AI ACADEMY Master Certification | all 14 courses | none extra | professional | stays pending until staff approve |

“Automatic” still requires every listed course’s lessons complete, every listed exam passed, and the named practical passed. `eligibilityGaps` is the only issuer. The client cannot set XP, pass flags, or certificate status.

## Fields

Display name, title, number `GAA-YYYY-XXXXXXXX`, issue date, curriculum version, status, issuing organization “GODS AI Academy”. The public page is `/verify/<number>`. The PDF is a simple document, not a designed security paper. Non-ASCII characters in the PDF become `?`.

## Status

- `issued` — eligible and recorded. Public page says authentic and current.
- `pending_review` — Master (or any future approval type) waiting on staff. Not a credential yet.
- `revoked` — staff revocation, audited. Public page says revoked.

Reissue is a new decision after revocation, not a silent edit. Events are stored in `certificate_events`.

## Practical standard

Automated checks look for length and required phrases. The feedback says the check is structural, not a judgment of originality. Instructors can still fail a submission from the review queue. A student cannot publish a private submission to the community without an explicit publish action.

## What a certificate does not prove

It does not prove the student operated a vendor account, deployed infrastructure, or produced correct model facts. Several practicals ask the student to name limits and sources. The checker does not fetch those sources to confirm the numbers.
