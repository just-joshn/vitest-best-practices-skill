# Database boundaries

Separate pure mapping and validation tests from database integration tests. For integration, provision a dedicated disposable test database, apply the same schema setup as the application, seed only the records needed by each case, and verify persisted results and failure paths. Isolate concurrent tests and clean up in `finally` or fixtures; never point destructive cleanup at a shared or production database.

Vitest provides lifecycle hooks and fixtures, not a database or a transaction-isolation guarantee. Connection, transaction, migration and server behavior require the database driver's own documentation and a real integration environment.

## Test plan

| Concern | Seed and action | Evidence |
| --- | --- | --- |
| Mapping and validation | Synthetic records, missing fields and boundary values | Correct domain result or validation error without a database |
| CRUD and constraints | Insert, read, update, delete; attempt a duplicate or invalid relationship | Persisted values and expected constraint failure |
| Transaction | Write multiple records, then force a failure | No partial commit when rollback is expected |
| Query behavior | Seed matching and nonmatching rows, including ordering ties | Correct filtering, ordering and pagination |
| Concurrency | Independent connections update the same record | Documented conflict or isolation behavior, without lost data |
| Migration | Create an older disposable schema, migrate, then query representative data | Schema and data are usable after migration |

Choose an isolated database or schema per test or worker, apply migrations, seed only known records, and close connections and clean up in a failure-safe teardown. Transactions are useful for isolation only when every relevant operation participates; background jobs and separate connections can escape a rollback. Guard cleanup by validating the target is a disposable test resource, never by assuming the connection string is safe.

Use the real target database engine for constraint, migration, transaction and concurrency checks. If a test leaks data, inspect connection ownership and transaction boundaries before expanding cleanup. Keep sanitized schema version, record IDs and error codes for diagnostics.

Sources: [hooks](https://vitest.dev/api/hooks), [fixture setup and cleanup](https://vitest.dev/guide/test-context#setup-and-cleanup-with-oncleanup).
