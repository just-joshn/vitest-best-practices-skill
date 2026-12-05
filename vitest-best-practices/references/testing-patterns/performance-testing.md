# Performance testing

Use [benchmarking](benchmarking.md) for controlled repeated measurements of application functions. Measure representative inputs, compare under the same conditions and investigate variance before setting a budget; avoid assertions based on one wall-clock observation.

Browser startup, page load, real-user metrics, network throttling and end-to-end performance budgets require a representative deployed application and a suitable performance measurement tool. A microbenchmark does not establish Web Vitals or user-perceived performance.

## Measurement workflow

1. Define the user journey or operation, representative small and large inputs, metric, environment and acceptable budget before collecting results. Separate a CPU microbenchmark from page-load and interaction metrics.
2. Use the same dataset, runtime, browser, cache state and machine class for baseline and comparison. Record versions and run conditions; warm and cold paths answer different questions.
3. Collect repeated samples and retain the distribution and baseline, not just a single best run. Investigate noise and competing workloads before treating a small difference as a regression.
4. Set an actionable budget from observed behavior and product needs. Store results over time and review a failure with traces or profiles before changing the threshold.

For a browser integration lane, independently measure representative navigation, resource loading, layout stability and interaction under documented device and network conditions. Check both cached and uncached paths as appropriate. A lab result is not a substitute for real-user data, and a local benchmark cannot prove a deployed service meets a latency budget.

When results fluctuate, compare sample count, environment, background load and input shape; inspect a trace to identify whether work moved to a different stage. Avoid making a functional test fail on one elapsed-time measurement.

Sources: [benchmarking](https://vitest.dev/guide/benchmarking), [benchmark stability](https://vitest.dev/guide/benchmarking#stability).
