# V1.4 fine-tuning studio

A job requires a valid dataset you own, a study-label base (`study:1b` through `study:70b`), and confirmed data rights.

Server limits: method `sft`, `lora`, or `qlora`; learning rate greater than 0 and at most 0.01; epochs 1–3; batch 1–8; LoRA rank 4, 8, or 16; sequence 256, 512, or 1024. At most 30 jobs per account.

Study labels are size names. No checkpoint is downloaded. Closed chat models, including Grok, are not fine-tune targets here.

Statuses actually written:

- `simulated` when the student does not request a live job. Artifact note: SIMULATION. No weights were trained.
- `failed` when a live job is requested and no credential is set, or a credential name is set but this build does not call the API.

Cancel does not claim to stop a GPU. Nothing is stored as `running`. Retry of a simulation is refused. Retry of a failed live request creates another failed request. Progress and metrics columns are not present and the API returns null.
