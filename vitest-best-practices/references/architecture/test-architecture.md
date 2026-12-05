# Choose the test scope

| Question | Best starting scope | What it does not prove |
| --- | --- | --- |
| Does a business rule handle edge cases? | Node unit test | Browser or service integration. |
| Does a component render and respond? | Browser Mode component test | Deployed routing, persistence, or full user journey. |
| Does our HTTP/database contract work? | Integration test against isolated real service | User-visible UI or browser layout. |
| Does a critical journey work across deployed services? | Dedicated E2E test | Every edge case economically or reliably. |

Layer these intentionally: use many focused rule and component cases, contract checks at real boundaries, and a small set of full-stack journeys for critical wiring. Do not enforce an arbitrary test ratio. An emulated DOM is useful but is not a real browser; Browser Mode runs in a real browser but is not automatically a full E2E runner. Component-level role checks do not replace accessibility audits.

For a failure, reproduce at the narrowest layer that still exhibits it; then retain a higher-level regression if integration was the cause. Create independent data, bound waits, and avoid shared service state. See [mock decisions](when-to-mock.md), [suite structure](../core/test-suite-structure.md), and [Browser Mode](https://vitest.dev/guide/browser/).

Sources: [environments](https://vitest.dev/guide/environment), [Browser Mode](https://vitest.dev/guide/browser/), [features](https://vitest.dev/guide/features).
