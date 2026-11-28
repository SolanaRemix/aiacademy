# V1.3 deployment

The deployment center records a request. It does not call a host.

If security checks are blocked, nothing is inserted as a success. Otherwise `deployment_requests.status` is `not_integrated` and the detail is: "No deployment target is connected. The workflow was not sent to a host, and no health check ran."

No serverless, webhook, or schedule adapter is integrated. Rollback, health, and credential revoke for an external target are not implemented because there is no target.

The older deployment lab still stores fine-tune notes as `not_trained`. That behavior was not changed.
