# Accessibility

Use Browser Mode to test the rendered interface. Check accessible names, roles, keyboard operation, focus changes, and ARIA state after each interaction. Include validation errors and dynamic announcements. Pair automated scans with keyboard and assistive technology checks.

Use semantic locators and retryable browser assertions. Install and configure any separate accessibility scanner according to that tool's documentation. A passing unit or locator test is not a conformance certification.

## Scenario matrix

| Interaction | Verify |
| --- | --- |
| Keyboard navigation | Controls are reachable in a sensible order, visible focus is retained, and controls activate without a pointer |
| Dialog | Focus enters on open, stays within a modal as appropriate, Escape closes when supported, and focus returns to the trigger |
| Form | Labels name their inputs; invalid fields expose associated errors and a corrected submission clears them |
| Dynamic update | Status or error is exposed through the intended live region without losing focus |
| Navigation | Skip link reaches main content and headings and landmarks identify the page structure |
| Preferences | Content remains usable with reduced motion and high-contrast settings where supported |

Mount a fresh interface with fixed data. Navigate with the keyboard and check focus and ARIA state after each step. Run the scanner with dialogs open and validation errors visible. Review the affected elements for each violation. Clean up the mounted tree and global listeners.

Integration tests check whole-page composition, keyboard paths across routes and representative browser and assistive-technology combinations. Automated checks cannot establish the quality of announcements or the usability of a focus order. When a locator fails, inspect the rendered role and accessible name before replacing it with a less meaningful selector.

Sources: [component accessibility](https://vitest.dev/guide/browser/component-testing#testing-accessibility), [locators](https://vitest.dev/api/browser/locators), [browser assertions](https://vitest.dev/api/browser/assertions).
