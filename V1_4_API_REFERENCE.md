# V1.4 API reference

Authenticated server functions in `src/lib/academy/fns.ts`. The home function allows a signed-out reader.

| Function | Effect |
|---|---|
| getModelsHome | School, published courses, adapter names, `submitsJobs: false` |
| getDatasetDesk / getDatasetRecord / saveDatasetRecord / deleteDatasetRecord / exportDatasetFile | Owned dataset CRUD and validation |
| getTrainingDesk / submitTrainingJob / getTrainingJob / cancelTrainingJob / retryTrainingJob | Job records. No worker |
| getCustomModelDesk / registerModelRecord | Model card registration |
| getEvaluationDesk / saveHumanScore | Human scores only |
| compareBaseModel | One xAI base call. Custom output stays empty |
| getHostingDesk / requestHost | Deployment request, not an endpoint |
| probeCustomModel | Explains why the id cannot be assigned |
| getModelOps | Admin or reviewer counts. No secrets |

`compareBaseModel` is not called on page load.
