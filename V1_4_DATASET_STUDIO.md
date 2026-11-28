# V1.4 dataset studio

Signed-in students can create, validate, version, export, and delete JSONL or CSV datasets. Caps: 20 datasets, 200 records, 200,000 characters.

A row needs `text`, `instruction`, or `messages`. The report counts valid, invalid, duplicate, and missing rows, schema errors, and a token estimate of characters divided by 4. The note says this is not a tokenizer.

Ready only when there are at least 3 records, no invalid rows, no duplicates, and a license of cc0, mit, apache-2.0, owned, or public-domain. Secrets, emails, and SSNs mark the dataset invalid. An invalid dataset cannot be used for a job.

Every row is stored with `user_id`. Reads, exports, and deletes are scoped to that account. Delete is refused while a training job still points at the dataset. Versions are kept in `dataset_versions`.
