# V1.4 security

- Dataset, job, model, evaluation, and deployment queries filter on the session user id. A client cannot pass another user’s id.
- Dataset bodies are scanned for secret-shaped strings, emails, and SSNs. Matches are invalid and not ready.
- Quotas: 20 datasets, 200 records, 200k characters, 30 jobs.
- Training code is not executed. There is no shell from the studio.
- Agent tests refuse `custom:` models. A saved custom id is not turned into an xAI call.
- Admin model ops returns counts and whether a credential name is set. It does not return secret values. The action requires admin or review permission.
- Deployment rows do not store endpoint credentials.
- Certificates that claim fine-tuning, deployment, or architect level still wait for the existing approval path.
