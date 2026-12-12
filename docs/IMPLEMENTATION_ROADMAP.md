# Implementation roadmap

Stages 1–7 were approved sequentially. Stage 8 is ready for owner review. This roadmap describes the original gates. See [progress](PROGRESS.md) and [test results](TESTING.md) for actual outcomes and remaining hosted checks.

Work on codex/production-portfolio. At each gate, report changed files, actual tests, open issues and next steps. Stop for explicit approval. Keep [the master requirements](MASTER_SPECIFICATION.md) and [progress log](PROGRESS.md) current. Production merge and deployment are separate decisions.

## 1 · Baseline established

Preserve ba1e7bf and compare later scenes against [the audit](PROJECT_AUDIT.md). Use [the setup guide](DEVELOPMENT_SETUP.md) for a clean checkout. No automatic dependency upgrades.

## 2 · Planning review

Review [visual rules](DESIGN_SYSTEM.md), [data contracts](CONTENT_MODEL.md) and [architecture](ARCHITECTURE_PLAN.md) together. Decide whether to proceed with the proposed frontend and backend boundaries. Confirm factual copy and project claims before publishing. Leave unavailable contact details and CV absent. Color ratios are calculations on flat swatches. Composition and interactions still require browser tests.

## 3 · Frontend foundation

1. Capture desktop and compact reference screenshots. Add central tokens and shell navigation. Correct hero name clearance using measured bounds and verify throughout motion.
2. Implement the three-page notebook. Replace positional toolkit and project mappings with stable records via a temporary adapter. Build vertical lists and a shared project detail renderer with empty, loading, retry, missing-media and long-copy cases.
3. Put archive before map. Update DOM, navigation and cable seams together. Keep manual map and printer controls and the night scene intact. Confirm reduced motion and keyboard access. Final motion refinement belongs to Stage 6.
4. Test development and production builds, syntax, available lint, navigation, focus, mobile layout, component interactions and all seven viewport widths. Record discrepancies and asset changes. Do not label the local adapter as CMS functionality.

## 4 · Owner CMS and persistence

Pin dependencies, ignore secrets and local media before configuration, add .env.example and versioned migrations. Build one owner provision/recovery command, protected sessions, CSRF and throttling. Implement shared catalog, skills, ordered projects, upload validation, safe replacement, previews, drafts and publication. Include searchable selectors, filters, accessible reordering, progress, dirty-form warnings, expired sessions and deletion confirmation.

Gate on fresh database migration, singleton enforcement, anonymous rejection, no signup, record lifecycle, duplicate handling, persistent order, preview isolation, upload validation and shared media protection. Exercise all 23 CMS acceptance cases from Part 4, recording any public integration dependencies for Stage 5. Update setup and admin instructions.

## 5 · Connect public reads

Replace the temporary adapter, migrate only reviewed content, remove public copies of controlled uploads and verify built output. Connect new-tab links, HTTP status, metadata and slug redirects. Exercise publish, update, reorder, unpublish, republish and archive for projects and skills while the same frontend build is running. Verify direct URLs, aliases, media and refreshed tabs. Test empty lists, many associations, long text, varied art and at least 100 projects. Measure before introducing pagination.

## 6 · Visual refinement

Review relevant interaction references. Tune masked hero layers, notebook turn, scroll signal, map, feed and closing transitions as one sequence. Confirm seams at both sides of breakpoints and with delayed images and reordered records. Inspect idle work, cleanup, keyboard alternatives, reduced motion and ordinary mobile performance.

## 7 · Production verification

Run automated frontend, backend and complete workflow tests. Check 1920, 1440, 1280, 1024, 768, 390 and 360px, zoom, short displays, keyboard, touch, contrast and error recovery. Review publication enforcement, authorization, cookies, validation and safe rendering. Measure load, assets, fonts, layout shift, animation, queries and request counts. Verify clean installation, migration, backup and restore, persistence across restart and release configuration. Record evidence against all 18 production criteria. Document hosting without deploying.

## 8 · Handover

Retire unused code and dependencies after checking references. Preserve original art. Run the full 20-step owner workflow from Part 8 and visual review again after cleanup. Complete README and the master, progress, audit, architecture, design, content, roadmap, admin, setup, deployment, testing and asset documents. Include actual commands, routes, storage, limitations, Git state and office-to-home handoff. Keep unverified requirements open.
