# V1.1 leaderboard rules

Timezone: **UTC**. The page prints the window label.

| Board | Score |
|---|---|
| Day | Sum of `xp_transactions.xp` from 00:00 UTC through the next midnight |
| Week | Monday 00:00 UTC through the next Monday |
| Month | First of the month through the next month, UTC |
| All-time, global | `user_profiles.xp`. This includes XP from before the ledger. It is not a period sum |
| Any school filter | Sum of ledger rows whose `school_slug` matches. Pre-ledger XP and other schools are excluded |

Who appears: `profile_visibility = public` and `show_leaderboard = true`, with a positive score for that board. Students blocked in either direction are removed for the viewer. Ranks are not renumbered to hide the gap.

Order: higher XP first. Equal XP breaks by user id ascending. Ranks are unique, not tied.

The query loads at most 500 positive rows, then pages by 20. Search filters that list and keeps the original ranks.

Movement versus a previous period is not shown. No snapshot table exists.

There is no push channel. Opening the page or changing a filter reads the database again.
