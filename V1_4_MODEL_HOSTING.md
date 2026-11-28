# V1.4 model hosting

`requestModelHost` writes a deployment row. It does not create an endpoint and does not run a health check.

`deployGate` allows a host request only when `artifact_kind` is `live_artifact`, evaluation is `approved`, and security is `reviewed`. Simulation records stop at `not_deployable`.

If a row ever passed the gate, hosting still stores `not_integrated`. With no `HF_TOKEN`, the detail says no backend was configured. With a token, the detail says this build does not create endpoints. Health is never marked passing. Credentials are not written onto the row.
