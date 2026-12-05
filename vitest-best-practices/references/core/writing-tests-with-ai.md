# Writing tests with AI

Treat generated tests as untrusted proposals. Read the implementation and behavior requirements first; select a test scope that can observe the desired contract. Ask for independent fixtures, meaningful negative cases, explicit imports, and cleanup. Verify that the test fails when its intended behavior is broken, then restore the implementation and run the test and relevant suite. Never leave an intentional break in the codebase.

Review for invented APIs, assertions that merely repeat mocked values, missing `await`, shared state, hard-coded credentials, random unseeded data, and unsupported browser assumptions. Check every Vitest API against [official docs](https://vitest.dev/api/test) and use [test filtering](https://vitest.dev/guide/filtering) to reproduce a specific failure. Report what actually ran and what was not verified; a generated test is not evidence until executed.
