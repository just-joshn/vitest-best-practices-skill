# Visual regression

In configured Browser Mode, use the documented `toMatchScreenshot` assertion to compare a scoped element or page against a reviewed baseline. Stabilize fonts, viewport, data and animation. Keep the browser and rendering environment consistent between baseline and CI. Investigate the diff before accepting a new baseline and choose thresholds deliberately.

Screenshots complement functional and accessibility assertions. They do not establish keyboard usability, business correctness, or cross-browser compatibility on their own. Browser provider and screenshot setup are separate configuration, so follow the official complete setup rather than treating this as a standalone Node test.

## Baseline workflow

1. Select representative states: empty, populated, loading, error, dialog open and a long-content case. Include important viewport sizes and supported rendering environments.
2. Seed predictable content, load the intended fonts, stop or control animation, and wait for the view to be ready. Exclude or stabilize volatile data deliberately, rather than masking the area under test.
3. Capture a scoped component with `await expect.element(locator).toMatchScreenshot('save-button')`. Capture a full page when composition and overflow matter. Use distinct names for cases that need different baselines.
4. Run the test with `npx vitest run path/to/visual.test.ts`. On the first run without a reference, Vitest writes the screenshot and reports a failure. Inspect the image, then rerun the same command to verify the comparison.
5. For an intended change, run `npx vitest run path/to/visual.test.ts --update` in the environment that produced the baseline. Review the updated image before accepting it.

## Set a pixel tolerance

Start by stabilizing the page and comparing the actual, reference, and diff images. If the diff shows an acceptable rendering difference, adjust the limit on the affected assertion before changing the project default. With the `pixelmatch` comparator, `threshold` controls how different two pixels must be to count as a mismatch. `allowedMismatchedPixels` caps the count. `allowedMismatchedPixelRatio` caps the fraction of the image. If both limits are set, Vitest applies the stricter one.

For example, to allow up to 1% mismatched pixels on one component, use `await expect.element(locator).toMatchScreenshot('save-button', { comparatorName: 'pixelmatch', comparatorOptions: { allowedMismatchedPixelRatio: 0.01 } })`. Choose a limit for the actual diff. For shared defaults, use [`browser.expect.toMatchScreenshot`](https://vitest.dev/config/browser/expect#browser-expect-tomatchscreenshot).

If a timestamp or another irrelevant region still changes, control its data first. With the Playwright provider, use [`screenshotOptions.mask`](https://vitest.dev/guide/browser/visual-regression-testing#handle-dynamic-content) for a locator outside the behavior under test.

If CI differs from local output, compare browser version, fonts, viewport, device scale, and operating environment. Keep the failed comparisons as CI artifacts.

Integration tests check deployed pages, responsive layouts and the supported browser and device matrix independently. Pair visual checks with behavior, focus and accessible-name checks. A pixel match can still hide broken interaction.

Sources: [visual regression testing](https://vitest.dev/guide/browser/visual-regression-testing), [environmental stability](https://vitest.dev/guide/browser/visual-regression-testing#environmental-stability), [comparator options](https://vitest.dev/api/browser/assertions#pixelmatch-comparator-options).
