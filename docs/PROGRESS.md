# Project progress

## Stage 1 · 12 December 2026 · approved to proceed

- Completed repository isolation, history inspection, branch creation, locked install, development run, build, scene review and asset measurement. Baseline ba1e7bf remains on main.
- Added docs/MASTER_SPECIFICATION.md, docs/PROJECT_AUDIT.md, docs/DEVELOPMENT_SETUP.md, docs/ARCHITECTURE_PLAN.md and docs/PROGRESS.md. No runtime changes. Temporary Playwright Core and screenshots were kept outside the checkout.
- Git fsck passed. Initial sandbox DNS failures for github.com and registry.npmjs.org resolved on authorized retries. npm ci installed 19 packages with dependency advisory checks disabled. npm ls resolved all four direct packages. Production build passed. JS 28.18 kB (11.95 gzip), CSS 43.73 kB (11.87 gzip), excluding media and fonts.
- Vite CLI started on port 5173. A separate sandbox HTTP probe timed out. Headless Edge successfully loaded an in-process Vite development server on loopback port 5189. At 900px height with reduced motion, all seven requested widths rendered seven sections and four nav links with document width equal to viewport width. Visually sampled full pages at 1440 and 390. All 21 assets decoded. With motion enabled all seven SVG cable paths had positive length at both sampled widths.
- Desktop smoke results: notebook advanced to Start with a row, technology selection advanced to index 1, fourth hotspot selected, first case opened, Escape restored trigger focus, process advanced to Define the structure, pause set true. No project lint or automated test scripts. These samples do not establish full accessibility, animation performance, link validity or production readiness.
- Outstanding: desktop name overlap, old identity, notebook layout, scene order, positional content dependencies, missing dynamic routes, manual feed, incomplete contact details and lockfile naming. No backend, owner, database or storage exists yet. Second machine setup documented but untested there.
- The request to implement Stage 2 authorized planning. No push, production merge or deployment.

## Stage 2 · 12 December 2026 · approved to proceed

- Added docs/DESIGN_SYSTEM.md, docs/CONTENT_MODEL.md and docs/IMPLEMENTATION_ROADMAP.md. Updated docs/ARCHITECTURE_PLAN.md and docs/PROGRESS.md. Documentation only.
- Defined the seven-scene order, tokens, shared cable joins, frontend responsibilities, one-owner boundary, publication rules and media lifecycle. Recommended keeping Vite with vanilla JS and adding Django, PostgreSQL and private persistent storage in later stages.
- Checks passed for ten relative Markdown links and the existing production build. JS 28.18 kB and CSS 43.73 kB. Calculated seven color pairs on solid backgrounds. No new UI, database or CMS exists to exercise in this stage.
- Open issues include public static copies of project media, existing layout defects and unconfirmed project copy, contact details and CV. Validate proposed type scales and cable coordinates in Stage 3. Select provider, decoder limits and backend versions during subsequent reviews.
- Next after approval is Stage 3 frontend implementation. No source, dependency, artwork or deployment changes.

## Stage 3 · 12 December 2026 · awaiting review

- Implemented the seven-section frontend, separated the name and original masked workstation, added active navigation and a compact menu, and updated the notebook topics and turn. Replaced the turntable and modal cases with five vertical groups, ordered project rows and reusable local detail routes. Moved the archive ahead of the request map. Cable paths now use shared join coordinates and adapt to list height.
- Changed index.html, src/main.js, chapters.js, content.js, examples.js, drawings.js, cable.js, style.css and chapters.css. Added src/tokens.css, catalog.js, collections.js and collections.css. Retired superseded refinement.css and skills.css. Organized all 21 originals without changing their bytes. Updated package.json and the single npm lockfile with a test script and pinned development-only playwright-core. npm corrected the old lockfile package name.
- Added tests/frontend.js, docs/TESTING.md and docs/ASSET_GUIDE.md. Updated docs/DEVELOPMENT_SETUP.md and this log. Clean install, production build, syntax checks and Edge tests passed. JS 27.02 kB (11.77 gzip), CSS 20.23 kB (6.46 gzip). See TESTING.md for environment and coverage.
- Local adapter only. No database, owner dashboard, upload service, protected media or server-side HTTP status/metadata yet. The GitHub destination is inherited. Confirm contact links and copy before publication. No CV, email or LinkedIn added. Printer controls remain manual until Stage 6, which also covers final scene motion and visual tuning.
- Next after approval is Stage 4 owner CMS, persistence and private media. No push, deployment or production merge.

## Stage 4 · 12 December 2026 · awaiting review

- Stage 3 approved. Implemented the private Django editor and migrations on the local development branch. Added the backend/config settings, routes and WSGI entry point, backend/cms models, authentication, forms, views, media, templates, assets, migrations, owner management command and tests. Added backend/manage.py, localdb.py, pinned requirements, Start-Editor.cmd, .env.example, vite.config.js and tests/owner.js. Updated .gitignore and split shared public renderers from src/collections.js into src/renderers.js.
- Updated development, content model, testing and progress documents and added ADMIN_GUIDE.md. One local owner reserved without a password. The owner sets a private password on first launch. Dedicated PostgreSQL cluster running locally. No existing database was reused. No public deployment, push or production merge.
- 14 Django tests passed on a separate PostgreSQL test database including a live Edge private editor workflow. Public browser tests passed at seven widths. Build passed at 27.02 kB JS and 20.23 kB CSS. pip check, Django check and migration consistency passed. See TESTING.md for deployment warnings and coverage.
- Open work includes public publishing integration, real S3 verification, domain-specific HTTPS decisions and hosted backup tests. The editor uses reversible archive instead of permanent deletion. No records were imported from prototype case studies. The external object storage adapter is configured conditionally and was not exercised against a cloud account.
- Next after approval is Stage 5 public database reads, protected published artwork, slug routes, cache refresh and end-to-end content updates without a frontend rebuild.

## Stage 5 · 12 December 2026 · awaiting review

- Stage 4 approved. Integrated public Django routes, public and preview presenters, slug redirects, metadata, publication-aware media and responsive thumbnails. Added the one-time private import under backend/cms/management/commands and moved five prototype assets into backend/prototype with records.json. Removed the frontend catalog and examples modules. Original files remain in source control.
- Updated the launcher, Vite manifest and proxy configuration, CMS templates, form feedback, editor notifications, src/collections.js, collections.css, content.js and renderers.js. Updated both browser workflows, Django tests and the admin, asset, setup, content and testing guides.
- Imported the two projects, 19 skills and 20 technologies as private drafts by request. Five media files verified. The five active categories alone do not appear publicly. Review and publish desired technologies, then skills and projects in the editor. No deployment, production merge or push.
- All 19 tests passed on isolated PostgreSQL with Edge. Build and Django checks passed. See TESTING.md for coverage and limitations. Public content no longer requires a frontend rebuild. Production S3, hosted caching and full device verification remain open.
- Next after approval is Stage 6, including the scroll-driven printer feed, notebook and hero motion, and visual refinement across the seven connected scenes.

## Stage 6 · 12 December 2026 · awaiting review

- Stage 5 approved. Refined workstation layers, field notes, technology disclosures, archive and detail artwork frames, request navigation, mechanical paper feed, night sky and cable continuity. Kept the seven scenes, original artwork and existing runtime dependencies. No development content was published.
- Added src/notebook.js, src/printer.js and src/printer.css. Updated src/main.js, src/chapters.js, src/cable.js, src/style.css, src/chapters.css, src/collections.css, tests/frontend.js, docs/DESIGN_SYSTEM.md, docs/TESTING.md and this log.
- Production build, JS syntax checks and all 19 tests passed. Reviewed desktop and compact story layouts and focused motion captures with isolated test content. Fixed mobile cable interference and below-fold map explanations. See TESTING.md for scope.
- Open work includes production configuration, live storage, backup and restore, device performance and full accessibility review. Contact details and content approval remain with the owner. No push, deployment or production merge.
- Next after approval is Stage 7 security, reliability, accessibility and production verification.

## Stage 7 · 12 December 2026 · awaiting review

- Stage 6 approved. Updated backend/config/settings.py, backend/cms/access.py and backend/cms/tests.py for production configuration checks, public content policy, expired form feedback and cookie coverage. Updated index.html and src/style.css to stabilize the workstation and preload the heading font.
- Added tests/readiness.js and tests/recovery.py. Updated package.json and tests/frontend.js for built-site checks. Added docs/DEPLOYMENT_GUIDE.md and updated docs/TESTING.md and this log.
- Clean installs, production build, JS syntax, Django configuration, migration drift, all 21 tests and temporary PostgreSQL recovery passed. A subsequent npm test also verified the 30-second unattended refresh of both lists. The initial desktop shift failure was corrected. See TESTING.md for measurements and all 18 criteria.
- Local data verified with one owner, two draft projects, 19 draft skills, 20 draft technologies and five files present. No push, merge, publication or deployment.
- Remaining gates include domain-specific HSTS decisions, hosted HTTPS and storage, managed restore testing, real-device and assistive technology checks, contact details and owner content review. Stage 8 cleanup, final workflow and handover await approval.

## Stage 8 · 12 December 2026 · local handover

- Stage 7 approved. Preserved all 21 original images and moved six unused WebP prints from public/assets to backend/prototype/originals. The built site contains ten fixed images. The five original project images remain with the private importer. No runtime dependency changes were needed.
- Cleaned src/chapters.css, chapters.js, collections.js, printer.js and renderers.js. Removed obsolete presentation state and exports. Made gallery order deterministic in backend/cms/presenters.py. Updated tests/frontend.js and tests/owner.js to exercise draft restoration, an additional technology and skill, a simulated drop upload and persisted project ordering.
- Added README.md. Updated the master, audit, architecture, design, roadmap, content, owner, asset, setup, test and progress documents. The Stage 7 deployment guide remains applicable.
- The 21-test run passed including the complete workflow. Reviewed all seven sections, cable joins, artwork framing and a detail page using isolated data. See [testing](TESTING.md) for performance and coverage. Local office database verified with one owner, two draft projects, 19 draft skills, 20 draft technologies and five files.
- Owner review remains required for project facts, technologies, skill notes and fixed copy before launch. Only the existing GitHub destination is present. Email, LinkedIn and CV await verified material. Hosted PostgreSQL and S3 persistence, HTTPS and proxy behavior, subdomain HSTS and preload decisions, cloud restore, real hardware, native zoom and assistive technology remain unverified.
- Next decision is owner acceptance of the local handover. No GitHub push, production merge or deployment performed. See [development setup](DEVELOPMENT_SETUP.md) for the offline bundle and two-machine workflow.


## Refinement · 12 December 2026

- Reviewed both VERSION recordings, local site, database, artwork and code. Backed up local PostgreSQL and five media files before changes. [Refinement audit](REFINEMENT_AUDIT.md) records evidence, decisions and limits.
- Published DataForge and 16 skills locally, leaving SignaVision AI and four unconfirmed technologies private. Added migration 0003 for catalog placement and project name uniqueness. No records were deleted.
- Updated backend/cms models, forms, views, media, presenters, public reads, importer, templates, editor scripts and CSS. One catalog manages project credits and skills. Saved draft and published details share the same template. Dashboard actions publish, withdraw and archive. Drag handles replace numeric ordering.
- Updated src styles, scene and cable logic, notebook, collections, renderers, tokens and main entry. Retained all seven scenes, original assets and dependencies. Updated README, admin, architecture, design, data, asset, progress, testing and audit documentation.
- All 24 tests passed, including the extended owner browser test, new tests/refinement.js and responsive checks. Production build, JS syntax, configuration and migration checks passed. Local evidence includes full pages, editor screens, detail comparisons and motion recording.
- Type Machine reference comparison awaits the missing video. SignaVision AI still needs a publication decision. Physical devices, assistive technology and hosted checks remain open. No deployment, push or production merge.
