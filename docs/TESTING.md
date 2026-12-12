# Integrated testing

## Refinement · 12 December 2026

After the refinement, all 24 tests passed in 146.710 seconds. The build produced 29.74 kB JavaScript (12.14 gzip) and 31.10 kB CSS (9.00 gzip). Node syntax, Django checks and migration drift checks passed. Local cold samples were 504 ms at 1440px and 266 ms at 390px. Initial shift sums were 0.00043 and 0.00732. Each made two content requests. This is local lab evidence only.

- tests/frontend.js covers 1920×1080, 1902×868, 1440×900, 1366×768, 1280×900, 1024×768, 768×1024, 390×844 and 360×800. It checks hero clearance, bounds, overflow, section navigation, cable seams and scene controls.
- tests/owner.js exercises drag sorting, keyboard sorting, file selection, drop replacement, the combined technology editor, project-only credits, private preview, publication changes, withdrawal, recovery and unchanged bundle URLs.
- tests/refinement.js checks the imported DataForge draft in a separate owner context. It walks both pages down to the last link, verifies one hero and zero archive rows, then compares the same DOM content and exact bounding rectangles in both modes. The first check exposed a 0.03125px gallery difference at 768px. Sharing the image variants resolved it without relaxing the comparison. It also checks editor lists, create, edit, media, category filtering and dashboard publication at 1440, 768 and 390px.
- The local owner backup remains outside source control. No tests use that backup. Set REVIEW_DIR to a private local directory for optional captures of isolated test data. See [the audit](REFINEMENT_AUDIT.md) for actual local publication states and the recording comparison.

## Stage 8 handover · 12 December 2026

All 21 Django tests passed in 79.307 seconds after cleanup. Both headless Edge workflows used disposable PostgreSQL data and temporary media. The production build produced 28.16 kB JavaScript (11.60 gzip) and 26.88 kB CSS (7.96 gzip). Django checks, migration drift, Python dependency checks, npm ls and JS syntax checks passed. There is no lint script.

The owner workflow in tests/owner.js covered the 20 requested operations in one session with an independent visitor browser context.

| Steps | Evidence |
| --- | --- |
| 1–6 | Signed in, created a project, selected a new technology, uploaded original art and a gallery file, entered details, saved and previewed the draft. Visitor detail returned 404 and archive remained empty. |
| 7–9 | Published, located the archive row, opened a new tab and verified the detail title, metadata, bundle and decoded images. |
| 10–13 | Edited the title, associated another technology and replaced the illustration using a simulated drop event. Checked previous media withdrawal, moved a second project ahead of it and confirmed order after reload. |
| 14–16 | Created TypeScript and a draft skill, checked that the skill remained private, published it, checked the visitor view and withdrew it. Also tested skill notes, preview, edit, reordering, republication and archive. |
| 17–20 | Unpublished the project, checked the archive, open detail and fresh HTTP 404, republished and verified the title again. Archived, restored as private draft, verified HTTP 404 and archived again. Signed out. The frontend release URL stayed constant. |

The visible page rechecked both lists without interaction. Local 1440px and 390px load samples were 326 and 185 ms respectively, each with 15 requests and two API reads. Initial shift sums were 0.0003 and 0.0074. Median and p95 desktop printer frame intervals were 16.7 and 16.9 ms. The seven-width sweep passed. Reviewed complete 1440px and 390px captures, 360px detail, desktop page turn, compact map and final printer step. These captures show isolated published samples. Actual office records remained drafts.

The Stage 7 acceptance table below still applies. The handover documentation is complete. The remaining manual and hosted checks are listed in [progress](PROGRESS.md).

Use the local setup in [DEVELOPMENT_SETUP.md](DEVELOPMENT_SETUP.md) with PostgreSQL, Python dependencies, npm ci and Edge. The application and test databases must be distinct. Run in PowerShell from Portfolio:

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
npm.cmd run build
.\.venv\Scripts\python.exe backend\manage.py check
.\.venv\Scripts\python.exe backend\manage.py makemigrations --check --dry-run
.\.venv\Scripts\python.exe backend\manage.py test cms --keepdb --noinput
```

The complete suite includes both browser workflows. For just the public regression suite, npm.cmd test rebuilds, launches an isolated Django test server and exercises both Vite and Django. It requires the PostgreSQL test database and Python .venv. The Django public integration test needs dist/.vite/manifest.json. The static Vite preview alone cannot verify publication.

## Stage 7 · 12 December 2026

Clean Python installation and pip check passed in a temporary environment. Offline npm ci installed 20 packages in a separate copy. The release build passed with JS 28.22 kB (11.62 gzip) and CSS 27.05 kB (7.99 gzip). Node syntax checks, Django checks and migration drift checks passed. No lint script is configured. All 21 tests passed in 44.156s on the local PostgreSQL test database with Edge.

Run `.\.venv\Scripts\python.exe tests/recovery.py` with PostgreSQL 18 tools installed. This creates a temporary loopback cluster and checks a fresh migration, import, restart, logical dump and restore to a separate database. The rehearsal passed with one reserved owner, two projects, 19 skills, 20 technologies, project associations and five matching media checksums. All imported content stayed in draft.

### Local measurements

Single cold browser contexts on loopback, 850px tall, published test data, no network throttling. The browser measures loadEventEnd and sums layout-shift entries without recent input up to initial network idle. These are lab samples. Resource sizes are encoded bodies, excluding headers.

| Width | Load | Initial shift | Requests including document | API reads | Encoded bytes | WOFF2 | img elements |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1440 | 278 ms | 0.0003 | 15 | 2 | 613727 | 65712 | 335428 |
| 390 | 201 ms | 0.0074 | 15 | 2 | 613727 | 65712 | 335428 |

Initial desktop shift measured 0.111 before reserving the same 3:2 workstation geometry for the image and SVG and preloading Barlow Condensed. Desktop printer scroll sampled 60 frame intervals at 16.7 ms median and 16.9 ms p95. The largest fixed asset is the 576980-byte landscape map. No new runtime packages. Six text/surface token pairs ranged from 5.56 to 15.32 contrast. The touch sample checks visible controls against a 24px floor. This does not assess all textured backgrounds, real phones, screen readers or native browser zoom. A 320 CSS pixel viewport exercises narrow reflow equivalent to a 640px window at 200%.

### Acceptance evidence

| Criterion | Local evidence and remaining gates |
|---|---|
| 1 Public access | Separate visitor context loaded the site without login. |
| 2 Owner only | Singleton constraint, hashed password, owner workflow, login throttle, CSRF, expiry, HTTPS cookies and private route checks passed. |
| 3 No registration | No signup view in URL configuration. Registration route tests passed. |
| 4 Projects | Owner workflow changed records while the build URL stayed constant. |
| 5 Skills | Technology reuse, skill publication, edit and removal passed. |
| 6 Upload persistence | Local restart and restore passed. Cloud bucket and release persistence remain open. |
| 7 Ordering | Saved project and skill moves verified through visitor reads. |
| 8 Detail pages | New tabs, metadata, aliases, missing and withdrawn routes passed. |
| 9 Publication | Draft filtering and media revocation including warm thumbnails passed. |
| 10 Fixed design | Form field validation and shared preview renderers checked. |
| 11 Growth | 100 projects in two archive queries, skills in one, long titles and 30 labels in a narrow browser fixture. |
| 12 Layout | Seven sections at 1920, 1440, 1280, 1024, 768, 390 and 360px. Checked hero clearance, content bounds and cable joins. |
| 13 Motion | Reduced motion, preference changes, keyboard navigation, Escape and focus restoration passed. |
| 14 Security | Local regression checks passed. Simulated check --deploy reported W005 and W021. Domain, HTTPS, infrastructure and final operational review remain open. |
| 15 Build | Clean and working-copy builds passed. |
| 16 Automation | Both browser workflows executed inside the Django suite. |
| 17 Documentation | Setup, owner instructions, test evidence and progress maintained. Final handover pending Stage 8. |
| 18 Deployment | See [deployment and recovery](DEPLOYMENT_GUIDE.md). No live deployment performed. |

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
