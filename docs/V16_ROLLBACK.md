# V1.6 rollback

Drop only the new tables:

`drop table if exists portfolio_entries, career_profiles, skill_quiz_attempts;`

Do not drop certificates, enrollments, factory projects, or usage logs. Those belong to earlier releases.

After a drop, the passport page will recreate empty tables on the next request in this process. Remove the passport code if the tables must stay gone.
