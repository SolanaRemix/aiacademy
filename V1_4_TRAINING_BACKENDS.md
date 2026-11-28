# V1.4 training backends

Checked names only:

| Id | Environment | What this build does |
|---|---|---|
| huggingface | HF_TOKEN | Does not submit a job. Transformers, PEFT, TRL, and PyTorch are not installed. |
| together | TOGETHER_API_KEY | Does not submit a job. |

If the name is unset, a live request is `failed` with “No training backend is configured.” If the name is set, the request is still `failed`: “this build does not submit to that API.”

No loss, GPU time, duration, or price is stored. The cost note is “No price was returned.”

BLOCKED for a real training-to-artifact workflow: no training worker, and this release does not call Hugging Face or Together even when a token exists.
