# Canvas and WebGL

Test drawing calculations, hit-testing and animation state as ordinary deterministic functions. For a browser-rendered canvas, assert accessible surrounding controls and meaningful state in addition to a narrowly scoped visual comparison. Control input data and animation and use a stable rendering environment for screenshot baselines.

GPU drivers, WebGL support, touch behavior and cross-device rendering need separate real-browser/device checks. A screenshot is not proof that interaction or accessibility works.

## Cases

| Area | Controlled check | Separate integration evidence |
| --- | --- | --- |
| Geometry | Known inputs produce expected coordinates, bounds and hit targets, including edges | Pointer coordinates and scaling match the displayed canvas |
| Drawing or chart | Empty, populated and resized data produce expected model and a reviewed image | Fonts, device scale and rendering are acceptable on target devices |
| Interaction | Click, drag or touch updates application state; cancellation resets it | Actual mouse, touch and drag behavior on supported devices |
| Animation | Given a controlled time or frame input, state moves and stops as expected | Smooth rendering and resource use under representative load |
| WebGL | Unsupported or lost context produces a usable fallback | Real context creation, recovery and GPU-dependent output |

Seed a small fixed scene, give the canvas a known size, wait for the application to report drawing complete, and capture a scoped baseline when needed. Assert selected object or data state separately from pixels. Dispose animation loops, event listeners and graphics resources between cases. For a diff, check canvas dimensions, device scale, font and rendering environment before changing the baseline.

Sources: [Browser Mode](https://vitest.dev/guide/browser), [visual regression and stability](https://vitest.dev/guide/browser/visual-regression-testing#environmental-stability).
