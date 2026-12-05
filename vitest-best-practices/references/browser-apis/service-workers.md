# Service workers and offline behavior

Keep cache-version selection, response policy and update decisions independently testable; exercise app states for offline, stale content, failed registration and recovery. A fake cache or transport proves app logic only, not actual service-worker lifecycle, installation, activation, fetch interception, push delivery or browser offline mode.

Real service workers require an appropriate origin and lifecycle coordination. Browser Mode runs inside Vitest's own Vite-served test iframe; avoid registering a worker with a scope that can interfere with the test runner or other tests. Use an isolated origin, controlled fixtures, explicit unregister/cache cleanup, and an external E2E harness for complete PWA/offline/update and push scenarios. See [Browser Mode](https://vitest.dev/guide/browser/) and [test isolation](https://vitest.dev/guide/improving-performance#test-isolation). Test isolation is not a guarantee that persistent browser storage or registrations are removed.

## Coverage and evidence

| Behavior | Test boundary | What it does not establish |
| --- | --- | --- |
| Cache choice and version selection | Pure policy with fixture responses | Browser installation, activation or cache persistence. |
| Offline and stale-content UI | Inject transport failures and controlled cached data | Actual network-offline behavior or service-worker interception. |
| Registration failure and recovery | Inject a registration boundary and rejected/successful results | A real browser registration or update lifecycle. |
| Install, activate, update, offline and push | Isolated app origin and dedicated integration/E2E harness | A test iframe alone is not a full PWA environment. |

Test the first load, cached response, failed fetch, update and recovery as separate observable scenarios. For actual lifecycle tests use uniquely scoped fixtures, wait for the relevant lifecycle state, and remove registrations and test caches afterward. If a test passes alone but fails after another, inspect persistent registration and cache state before adding retries. Never treat a simulated rejection as proof that the browser is offline. Consult [Vitest isolation](https://vitest.dev/guide/improving-performance#test-isolation) for its scope; persistent browser resources require explicit cleanup.
