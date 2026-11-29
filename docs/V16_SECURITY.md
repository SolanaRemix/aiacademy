# V1.6 security

- Passport reads and writes use the signed-in user id from the session. The client does not choose whose rows are updated.
- A portfolio update that is not yours returns “not on your portfolio.”
- A factory link is stored only if that project id belongs to you.
- Public portfolio rows require your public profile and `visibility = public`. Private entries are not in that query.
- Skill-check answers are scored on the server. The paper sent to the browser does not include the answer index.
- The same answer list is not inserted twice.
- The tutor refuses to run while an exam attempt is in progress, and the prompt forbids answer keys and invented prices.
- Connection status does not return secret values.
- Student SQL is still never executed. Code execution is still the existing sandbox policy.
