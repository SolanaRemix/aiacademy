# V1.4 compute planner

`estimateWeights` multiplies parameter count by bytes per value. fp16 is 2 bytes, int8 is 1, int4 is 0.5. The result is gibibytes of stored weights, using 1024 cubed.

Every estimate is marked estimated, not measured. Price is null. The source is “Academy teaching formula, not a vendor specification,” checked 2026-11-28. The fit line says the figure was not validated against a GPU and omits optimizer state and activations.

The planner accepts 0–80 billion parameters. A 7B fp16 estimate is 13.04 GiB of weights. That number is not a rental quote and not a promise the job fits.
