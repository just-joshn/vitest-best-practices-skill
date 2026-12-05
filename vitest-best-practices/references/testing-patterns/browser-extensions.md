# Browser extensions

Unit-test extension-independent state, message handling and permission decisions with injected boundaries. In Browser Mode, test rendered UI separately. Isolate and clean up listeners and state between cases.

Use an integration runner that can load extensions to check installation, the background worker lifecycle, permissions, and communication with the browser. Verify the manifest with the built extension loaded.

## Scenario matrix

| Area | Isolated contract | Extension-host integration |
| --- | --- | --- |
| Popup | Initial, loading, error and persisted-state rendering | Open the installed popup and check state after closing and reopening |
| Background | Message dispatch, alarm decision, restart recovery | Actual background lifecycle and message delivery |
| Content script | Transform a controlled page model and handle a response | Injection and page modification on authorized test pages |
| Storage | Read, write, missing values and failure via injected adapter | Persistence and isolation in the browser's extension storage |
| Permissions/tabs | Granted, denied and revoked decisions | Manifest, permission prompts and tab access in supported browsers |

Use synthetic messages and a fresh fake host for each case. Check responses, side effects, and errors, then remove listeners and reset storage. In the browser test, load the built extension in a temporary profile. Open a test page and verify that messages reach the popup, background worker, and content script. Remove the profile afterward. Check worker restart or suspension where the browser supports it.

When communication fails, inspect installation and manifest first, then confirm the sender, recipient, message and response in sanitized logs. A rendered popup or mocked API is not evidence that the content script was injected or permissions were granted.

Sources: [mocking](https://vitest.dev/guide/mocking), [component testing](https://vitest.dev/guide/browser/component-testing).
