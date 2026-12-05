# In-source testing

In-source tests live in an `import.meta.vitest` guard in the source module and can access module-local bindings. Configure `includeSource` to discover these tests and remove the guarded block from production builds using the documented build configuration. Use in-source tests for small internal units. Keep broader behavior in separate tests.

TypeScript support and bundler-specific configuration require the additional steps in the official guide. An ordinary test-file snippet would not demonstrate source discovery or production stripping, so use the complete official multi-file setup.

Source: [in-source testing setup and production build](https://vitest.dev/guide/in-source).
