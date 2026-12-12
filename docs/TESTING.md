# Stage 3 frontend tests

From the Portfolio checkout, run `npm.cmd ci` with Vite stopped when setting up a fresh machine or after a dependency change. Run `npm.cmd test` with Microsoft Edge installed. The test runner uses pinned playwright-core with the installed browser and starts a loopback Vite server. For installed Chrome set `$env:BROWSER_CHANNEL = 'chrome'` in PowerShell. Only Edge has been tested.

The script tests the seven-section order, category count, image decoding, document width, control bounds, workstation/name separation and consecutive cable endpoints. It exercises the menu, Escape, active links, notebook, skill disclosures, archive popups, responsive detail views, unavailable routes, map controls, printer controls, footer and motion preference. In-memory records test loading, empty, retry, long titles, 30 technology names, missing illustration and 100 rows. These are renderer tests without a database.

Run `npm.cmd run build` then `npm.cmd run preview -- --host 127.0.0.1` to review production assets. Check both /projects/dataforge and /projects/signavision-ai directly, including refresh. Static hosts would need a fallback for these paths until Django serves them. A missing slug currently shows an unavailable message inside a successful HTML response.

## Results · 12 December 2026

- Clean offline npm ci in a separate Windows directory installed 20 packages. Dependency advisory checks were disabled. Build and npm test passed there and in the development checkout. Syntax checks passed on all src and tests JS. No lint script exists.
- Headless Edge passed at 1920, 1440, 1280, 1024, 768, 390 and 360 CSS pixels wide with a 900px viewport height and reduced motion. Original record layout had zero measured endpoint gap at all six joins. Detailed project views passed width checks at 360 and 1440.
- Production preview with motion enabled loaded both project paths and decoded the images. A 100ms sample saw a transient previous navigation selection. Waiting for the active anchor passed all seven sections in the development suite. Full-page screenshots reviewed at 1440 and 390, plus hero views at 1024, 768 and 360.
- Remaining verification includes real devices, contrast over textures, assistive technology, external destinations, animation frame timing, production hosting, real database workflows and all backend protections. No production readiness claim.

## Stage 4 · Private CMS

After local database setup, run the following from Portfolio with Edge installed. The normal development server may remain stopped.

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
.\.venv\Scripts\python.exe backend\manage.py check
.\.venv\Scripts\python.exe backend\manage.py makemigrations --check --dry-run
.\.venv\Scripts\python.exe backend\manage.py test cms --keepdb --noinput
npm.cmd test
npm.cmd run build
```

The helper pre-creates test_portfolio so the application role does not need database creation privileges. The suite migrates and flushes that dedicated test database. Never put actual portfolio content there. Temporary artwork and a freshly generated test-only owner password are isolated from the real editor. The browser test needs npm ci and Edge. Use BROWSER_CHANNEL=chrome only if Chrome is installed.

### 12 December 2026 results

- Applied migrations 0001 and 0002 on fresh PostgreSQL development and test databases. Django system check, migration drift check and pip check passed. Verified one reserved real owner, five categories and no projects, skills or media inserted by tests.
- 14 Django tests passed, including the Edge live-server workflow. Covered singleton enforcement, owner setup and recovery, login, logout, request protections, rate limiting, absence of signup, authenticated media, validation, replacement, drafts, private previews, publishing, unpublishing, archival, duplicate slugs, catalog reuse, technology and skill creation, saved ordering, partial updates, fixed design fields and 100 project rows.
- The real browser test created a technology in a child tab, uploaded an illustration and gallery image, previewed and edited a project, replaced its artwork, changed state, published and previewed a skill, viewed the library, archived on a mobile-width layout and signed out. It exercised the file picker. Drag-and-drop gestures and session timeout have not been exhaustively tested.
- Frontend build and seven-width browser suite passed after limiting Vite scanning to index.html and excluding backend and virtual environment directories. An initial Vite load timed out before that change.
- Local HTTP development produces four expected HTTPS deployment warnings. A simulated production configuration with no live storage access left W005 and W021 for HSTS subdomain scope and preload. Keep these decisions open pending domain and HTTPS review. No cloud persistence or public Stage 5 content endpoints were tested. The scope of this gate ends at private preview and database persistence.
