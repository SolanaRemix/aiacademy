# V1.4 model evaluation

Human scores are integers 1–5 for accuracy, adherence, structure, and safety. They are stored as `kind = human`. The custom model is not called.

“Call base model only” calls the existing xAI chat path for a model in the live registry (the button uses `grok-4.5`), purpose `playground`, and only when the student presses it. The custom column stays null unless `artifact_kind` is `live_artifact`, which this build does not produce.

A base reply is a provider message, not a benchmark. The page does not chart accuracy and does not claim the custom model won or lost.
