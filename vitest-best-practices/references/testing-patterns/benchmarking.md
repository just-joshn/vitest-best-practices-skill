# Benchmarking

Use the `bench` test-context fixture for repeated measurements of a small operation; save this example as a `.bench.ts` file, run with `vitest bench`, and compare results in a stable environment. Warmup, engine optimization, module-runner overhead and competing workloads affect measurements; avoid treating a single run as a universal performance guarantee. Keep correctness assertions in ordinary tests and benchmark representative inputs.

```ts example=bench
import { test } from 'vitest'

test('formatting', async ({ bench }) => {
  await bench('join a short list', () => {
    return ['a', 'b', 'c'].join(',')
  }).run()
})
```

Sources: [defining and running benchmarks](https://vitest.dev/guide/benchmarking#defining-a-benchmark), [stability](https://vitest.dev/guide/benchmarking#stability).
