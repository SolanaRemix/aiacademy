# Domain management

A hostname that matches a normal DNS name can be stored. Status is always `unverified`.

No registrar API is called. DNS is not queried. HTTPS is not claimed. Ownership is not claimed.

An integration test is a separate GET through the existing public HTTP guard. Secrets in the URL are refused. Redirects are not followed. The response body is not kept as a secret store.
