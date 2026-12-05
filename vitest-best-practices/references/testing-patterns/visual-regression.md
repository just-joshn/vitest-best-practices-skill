# Visual regression

In configured Browser Mode, use the documented `toMatchScreenshot` assertion to compare a scoped element or page against a reviewed baseline. Stabilize fonts, viewport, data and animation; keep the browser and rendering environment consistent between baseline and CI. Investigate the diff before accepting a new baseline and choose thresholds deliberately.

Screenshots complement functional and accessibility assertions. They do not establish keyboard usability, business correctness, or cross-browser compatibility on their own. Browser provider and screenshot setup are separate configuration, so follow the official complete setup rather than treating this as a standalone Node test.

## Baseline workflow

1. Select representative states: empty, populated, loading, error, dialog open and a long-content case. Include important viewport sizes and supported rendering environments.
2. Seed predictable content, load the intended fonts, stop or control animation, and wait for the view to be ready. Exclude or stabilize volatile data deliberately, rather than masking the area under test.
3. Capture a scoped component when investigating a local layout; capture a full page when composition and overflow matter. Keep each baseline uniquely identifiable by case and environment.
4. Review the actual image and diff when a comparison fails. Accept a baseline change only after confirming the visual change is intended; a wider threshold can hide real regressions.

If CI differs from local output, first compare browser version, fonts, viewport, device scale and operating environment. A first run without a baseline requires review, not an automatic assumption of correctness. Clean generated artifacts according to the project's policy and preserve failure diffs in CI.

The integration lane checks deployed pages, responsive layouts, and the supported browser/device matrix independently. Pair visual checks with behavior, focus and accessible-name checks; a pixel match can still hide broken interaction.

Source: [visual regression testing](https://vitest.dev/guide/browser/visual-regression-testing), [environmental stability](https://vitest.dev/guide/browser/visual-regression-testing#environmental-stability).
