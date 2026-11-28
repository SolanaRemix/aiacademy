# Payments and subscriptions

A plan stores a name, an interval, a chat quota, and an optional amount the student typed. The price note says the provider did not return that amount.

Checkout for a student product inserts `not_connected`. No card form exists. The academy Stripe checkout is not reused, so a student startup is not billed through the school plan.

Test seats are labels with status `not_charged`. They are excluded from revenue.

No webhook for student products is implemented. No charge is marked paid.
