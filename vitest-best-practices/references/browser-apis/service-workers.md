# Service workers and offline behavior

Keep cache-version selection, response policy and update decisions independently testable. Exercise app states for offline, stale content, failed registration and recovery. A fake cache or transport tests app logic. Test the service-worker lifecycle, installation, activation, fetch interception, push delivery and browser offline mode in a real browser.

Browser Mode runs inside a test iframe served by Vite. Use an isolated origin so a worker cannot interfere with the runner or other tests. Wait for the lifecycle event the test needs. Unregister workers and clear their caches in teardown, since test isolation does not guarantee removal. Use E2E tests for complete PWA, offline, update, and push scenarios. See [Browser Mode](https://vitest.dev/guide/browser/) and [test isolation](https://vitest.dev/guide/improving-performance#test-isolation).

## Coverage and evidence

| Behavior | Test boundary | What it does not establish |
| --- | --- | --- |
| Cache choice and version selection | Pure policy with fixture responses | Browser installation, activation or cache persistence. |
| Offline and stale-content UI | Inject transport failures and controlled cached data | Actual network-offline behavior or service-worker interception. |
| Registration failure and recovery | Inject a registration boundary and rejected/successful results | A real browser registration or update lifecycle. |
| Install, activate, update, offline, and push | Integration or E2E test on an isolated app origin | The app runs outside Vitest's test iframe. |

Test the first load, cached response, failed fetch, update and recovery as separate observable scenarios. For actual lifecycle tests use uniquely scoped fixtures, wait for the relevant lifecycle state, and remove registrations and test caches afterward. If a test passes alone but fails after another, inspect persistent registration and cache state before adding retries. Never treat a simulated rejection as proof that the browser is offline. Consult [Vitest isolation](https://vitest.dev/guide/improving-performance#test-isolation) for its scope; persistent browser resources require explicit cleanup.
