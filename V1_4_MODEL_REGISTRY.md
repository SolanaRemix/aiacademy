# V1.4 model registry

The provider catalog at Model Center is unchanged. Student records are separate `custom_models` rows.

A record can be created only from a job that is not `failed`, and only with a model card whose fields are at least 12 characters: intended use, out of scope, methodology, results, limitations, safety, deployment. Results default to “not evaluated” when left blank. Deployment text defaults to “No endpoint. Not deployable.”

A simulation job becomes `artifact_kind = simulation_record`, `evaluation_status = not_evaluated`, `deployment_status = not_deployable`, `security_status = unreviewed`. A failed job cannot be registered. The same job cannot be registered twice.

Nothing in this table is a weight file. Marketplace listings are not given these artifacts.
