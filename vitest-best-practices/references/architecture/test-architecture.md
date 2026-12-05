# Choose the test scope

| Question | Best starting scope | What it does not prove |
| --- | --- | --- |
| Does a business rule handle edge cases? | Node unit test | Browser or service integration. |
| Does a component render and respond? | Browser Mode component test | Deployed routing, persistence, or a workflow across pages. |
| Does our HTTP/database contract work? | Integration test against isolated real service | User-visible UI or browser layout. |
| Does a critical workflow span deployed services? | Dedicated E2E test | Edge cases that are faster or easier to reproduce in a smaller test. |

Test rules and components directly. Check contracts against real dependencies and reserve full-stack tests for critical workflows. Choose the test mix by failure risk. Use Browser Mode when a DOM emulator cannot reproduce the behavior. Use E2E for navigation and deployed services, and run a separate accessibility audit when you need to assess the whole page.

For a failure, reproduce at the narrowest test scope that still exhibits it. Retain a higher-level regression test if integration was the cause. Create independent data, set timeouts on waits, and avoid shared service state. See [mock decisions](when-to-mock.md), [suite structure](../core/test-suite-structure.md), and [Browser Mode](https://vitest.dev/guide/browser/).

Sources: [environments](https://vitest.dev/guide/environment), [Browser Mode](https://vitest.dev/guide/browser/), [features](https://vitest.dev/guide/features).
