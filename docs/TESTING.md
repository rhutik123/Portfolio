# Stage 3 frontend tests

From the Portfolio checkout, run `npm.cmd ci` with Vite stopped when setting up a fresh machine or after a dependency change. Run `npm.cmd test` with Microsoft Edge installed. The test runner uses pinned playwright-core with the installed browser and starts a loopback Vite server. For installed Chrome set `$env:BROWSER_CHANNEL = 'chrome'` in PowerShell. Only Edge has been tested.

The script tests the seven-section order, category count, image decoding, document width, control bounds, workstation/name separation and consecutive cable endpoints. It exercises the menu, Escape, active links, notebook, skill disclosures, archive popups, responsive detail views, unavailable routes, map controls, printer controls, footer and motion preference. In-memory records test loading, empty, retry, long titles, 30 technology names, missing illustration and 100 rows. These are renderer tests without a database.

Run `npm.cmd run build` then `npm.cmd run preview -- --host 127.0.0.1` to review production assets. Check both /projects/dataforge and /projects/signavision-ai directly, including refresh. Static hosts would need a fallback for these paths until Django serves them. A missing slug currently shows an unavailable message inside a successful HTML response.

## Results · 12 December 2026

- Clean offline npm ci in a separate Windows directory installed 20 packages. Dependency advisory checks were disabled. Build and npm test passed there and in the development checkout. Syntax checks passed on all src and tests JS. No lint script exists.
- Headless Edge passed at 1920, 1440, 1280, 1024, 768, 390 and 360 CSS pixels wide with a 900px viewport height and reduced motion. Original record layout had zero measured endpoint gap at all six joins. Detailed project views passed width checks at 360 and 1440.
- Production preview with motion enabled loaded both project paths and decoded the images. A 100ms sample saw a transient previous navigation selection. Waiting for the active anchor passed all seven sections in the development suite. Full-page screenshots reviewed at 1440 and 390, plus hero views at 1024, 768 and 360.
- Remaining verification includes real devices, contrast over textures, assistive technology, external destinations, animation frame timing, production hosting, real database workflows and all backend protections. No production readiness claim.
