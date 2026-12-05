# Containers

Use a reproducible image with a supported Node runtime and install the project's locked dependencies inside the container. Run `npx vitest run`, propagate its exit code, and export report and coverage directories to the CI artifact collector. Avoid copying host-built native dependencies across operating systems.

Browser Mode additionally needs the configured provider, browser binaries and required OS libraries; install them for that provider and image. A Node or jsdom suite does not automatically need a browser image. Configure service addresses for the container network and wait for application dependencies to become ready; do not assume the host's `localhost` is reachable from the test container.

Pin environment and browser versions for consistent visual snapshots. Failure screenshots and reports may contain sensitive data; control access and retention. This guidance does not prescribe a Dockerfile or claim an official Vitest image.

Sources: [getting started](https://vitest.dev/guide/), [browser setup](https://vitest.dev/guide/browser/), [visual regression](https://vitest.dev/guide/browser/visual-regression-testing).

## Container checklist

1. Build from a pinned image, copy the lockfile and install dependencies for the container's platform.
2. Supply configuration and service URLs appropriate to the container network. Wait for service readiness before starting tests.
3. Run `npx vitest run` in the project working directory and preserve the process exit code.
4. Export configured reports and coverage outside the ephemeral container, including after failure. Protect sensitive logs and screenshots.

| Symptom | Investigate |
| --- | --- |
| Native dependency fails to load | Host-built modules copied into a different OS or architecture; reinstall inside the image. |
| Service connection refused | Network address and readiness from inside the container, not the host's `localhost`. |
| Browser fails to launch | Provider-specific browser binary and OS libraries, permissions and resource limits. |
| No artifacts | Working directory, output paths and volume or CI collection settings. |

Do not add a browser image or libraries to a Node-only suite by default. Container orchestration, image security and provider-specific launch settings are outside Vitest's API.
