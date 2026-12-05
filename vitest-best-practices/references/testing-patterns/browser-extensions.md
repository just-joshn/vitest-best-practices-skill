# Browser extensions

Unit-test extension-independent state, message handling and permission decisions with injected boundaries. In Browser Mode test rendered UI separately; isolate and clean up listeners and state between cases.

Extension installation, background lifecycle, browser permissions and communication with a real extension host need a dedicated extension-capable integration harness. A mock of an extension API cannot establish that the manifest or actual browser permissions work.

## Scenario matrix

| Area | Isolated contract | Extension-host integration |
| --- | --- | --- |
| Popup | Initial, loading, error and persisted-state rendering | Open the installed popup and check state after closing and reopening |
| Background | Message dispatch, alarm decision, restart recovery | Actual background lifecycle and message delivery |
| Content script | Transform a controlled page model and handle a response | Injection and page modification on authorized test pages |
| Storage | Read, write, missing values and failure via injected adapter | Persistence and isolation in the browser's extension storage |
| Permissions/tabs | Granted, denied and revoked decisions | Manifest, permission prompts and tab access in supported browsers |

Use synthetic messages and a fresh fake host for each case; assert response shape, side effects and error handling, then remove listeners and reset storage. In the host harness, load the built extension in a disposable profile, open a controlled test page, exercise popup/background/content communication, and tear down the browser profile. Check worker restart or suspension where the target browser supports it.

When communication fails, inspect installation and manifest first, then confirm the sender, recipient, message and response in sanitized logs. A rendered popup or mocked API is not evidence that the content script was injected or permissions were granted.

Sources: [mocking](https://vitest.dev/guide/mocking), [component testing](https://vitest.dev/guide/browser/component-testing).
