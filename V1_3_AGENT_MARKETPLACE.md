# V1.3 agent marketplace

Twelve official templates are inserted once, owned by `academy`, status `published`, price 0, `verified` false. They are not labeled verified because a live run of that exact listing row has not been stored as the verification act.

Search filters: text, category, beginner or advanced, verified only, paid only.

Paid only returns an empty list and the sentence that no payment provider is connected. No card data is stored.

Install count is `count(*)` of `marketplace_installs`. Ratings are the average of rows in `marketplace_reviews` and only render when that count is above zero. Nothing is seeded.

Install validates the graph, copies it to a new private workflow, and does not copy credentials. Uninstall deletes that copy only when an install row exists for the signed-in user.

A review requires a prior install and a rating from 1 to 5.
