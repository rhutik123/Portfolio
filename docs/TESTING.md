# Integrated testing · Stage 5

Use the local setup in [DEVELOPMENT_SETUP.md](DEVELOPMENT_SETUP.md) with PostgreSQL, Python dependencies, npm ci and Edge. The application and test databases must be distinct. Run in PowerShell from Portfolio:

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
npm.cmd run build
.\.venv\Scripts\python.exe backend\manage.py check
.\.venv\Scripts\python.exe backend\manage.py makemigrations --check --dry-run
.\.venv\Scripts\python.exe backend\manage.py test cms --keepdb --noinput
```

The complete suite includes both browser workflows. For just the Vite regression suite, npm.cmd test now launches an isolated Django test server and proxies to that server. It requires the PostgreSQL test database and Python .venv. The Django public integration test needs dist/.vite/manifest.json. The static Vite preview alone cannot verify publication.

## 12 December 2026 · Stage 5 results

- All 19 Django tests passed including both Edge workflows. The page build stayed the same across owner saves and visitor checks. No system check issues or pending model migrations. Final build JS 23.69 kB (10.17 gzip), CSS 20.43 kB (6.50 gzip).
- Separate browser contexts for owner and anonymous visitor covered empty states, private draft preview, publish, new-tab detail, metadata, changed title, technology association, replacement art, project and skill ordering, unpublish, republish, skill notes, archive and logout. The visitor checks exercise revalidation on focus. A full 30-second unattended polling cycle was not timed.
- Tests also verified historical slug redirects, private media after unpublishing, warm thumbnail revocation, hidden categories and technologies, shared artwork, 100 ordered projects in two queries and the skills list in one query. The Vite browser suite passed at 1920, 1440, 1280, 1024, 768, 390 and 360px with a test-only published import.
- Development data is separate. Both original project records, all 19 skills and 20 technology records remain drafts. Five files were present in private local storage. No previously controlled project art remained in the generated public assets directory.
- No production deployment or cloud storage test. Hosted caching, full performance, backup and device testing remain scheduled for Stage 7.

## Historical results · Stage 3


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

## Stage 6 · 12 December 2026

The complete 19-test Django suite passed, including both headless Edge workflows. The production build passed at 28.22 kB JavaScript (11.62 gzip) and 27.02 kB CSS (7.98 gzip). JavaScript syntax checks passed. There is no lint script.

All seven layout widths check the cable after its SVG view boxes match the rendered scene bounds. This replaced a fixed wait that produced a transient failure while resizing to 1280px. At 1440×900, 390×800 and 360×800 with motion enabled, the browser exercises the map override and explanation visibility, all four printer stops forward and backward, a fractional feed halfway between stops, manual selection, notebook keyboard focus and switching motion preference during a turn. The 844×390 landscape check confirms the press releases sticky behavior. Recheck real-device frame pacing and assistive technology in Stage 7.

Set REVIEW_DIR to an existing local directory before running npm.cmd test for optional JPEG review captures. Full-page views are captured in reduced motion. Separate scene captures show the moving notebook, selected map stage and last printer stop. The test imports and publishes prototype records only in test_portfolio. Keep screenshots out of the repository.
