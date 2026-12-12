# Architecture proposal for review

## Stage 2 recommendation

Retain Vite, vanilla ES modules, CSS and SVG. The prototype already has reusable masks, an observer-driven frame loop and a 28.18 kB JS build. The main sources of coupling are array positions, mixed markup and handlers, and repeated CSS overrides. A framework migration would leave those problems to solve while requiring a rewrite of working scenes.

Use a single Django application with PostgreSQL, private persistent object storage and a same-origin public site and editor. Django templates can provide authenticated forms and page metadata while Vite bundles the existing scene modules. This keeps one deployment boundary for publication checks, session handling, media and preview. A separate frontend host would require additional origin and cookie configuration. Defer provider, exact backend versions and operational limits to installation and hosting review.

### Request flow

1. Browser requests / or /projects/{slug}. Django selects the shell, publication status and metadata. Use the [Vite manifest integration](https://vite.dev/guide/backend-integration) to resolve production JS and CSS. Use a local dev server for assets during integration. Keep all content reads on the application origin.
2. The home module requests /api/projects and /api/skills independently. A failure in one leaves the other and all fixed scenes usable. A direct project request checks visibility before returning HTML. Embed the serialized detail safely and render once without a duplicate fetch. Render a useful server 404 for unavailable projects.
3. The editor uses /owner/login, /owner/projects, /owner/skills, /owner/preview and a POST logout action. Media selection and catalog editing live within those workflows. Use dedicated forms and an owner check on every administrative read and write. No default user-management screens or registration routes. Provide provisioning and recovery by server command only.
4. Save validated changes in PostgreSQL. After commit, refresh affected editor views. Use fresh public reads with no-store for mutable responses initially. Re-fetch on navigation, tab restoration and return to focus. For a continuously visible page, check for changes at most every 60 seconds and update affected sections without resetting focus. Stop polling when hidden, cancel superseded requests and handle offline failures explicitly. Recheck open detail pages and remove stale content on a confirmed 404. Never rely on frontend visibility checks.
5. Only fingerprinted static assets may use long immutable caching. Keep uploads out of the build and public bucket listings. Use a checked media route for every variant and prevent shared caching of restricted responses. Preview uses private no-store responses and noindex. A database edit requires no bundle rebuild.

Use Django session authentication, password hashing, CSRF middleware, session rotation and expiry, secure production cookies, HTTPS, environment secrets, approved origins and shared login throttling. Review [Django security guidance](https://docs.djangoproject.com/en/5.2/topics/security/) and [transaction commit hooks](https://docs.djangoproject.com/en/5.2/topics/db/transactions/) against the release selected for Stage 4. An upload and a database transaction can fail independently. Track pending objects and reconcile after commit.

### Frontend ownership

| Current source | Responsibility after refactoring |
| --- | --- |
| index.html, main.js | Shell, section order, active navigation, motion preference and one lifecycle coordinator |
| chapters.js | Extract notebook, stack, archive, detail, request, printer and contact renderers around cohesive interactions. Each mount returns cleanup. |
| content.js, examples.js | Keep approved fixed copy separate from a temporary record adapter. Give both adapters the same list and detail shapes in [CONTENT_MODEL.md](CONTENT_MODEL.md). Remove temporary dynamic data when backend reads pass. |
| drawings.js, cable.js | Preserve masked print layers. Use a shared ordered seam table and measure anchors after content changes. |
| Four CSS files | Introduce [design tokens](DESIGN_SYSTEM.md), migrate scene rules incrementally and compare before removing duplicate overrides. |

Use Django templates for the editor and the same JS renderers for public content and private previews. Only the owner shell loads editor scripts. No generic template chooser or free-form style data. Stage 3 can validate the detail component locally, while canonical HTTP routing and publication remain Stage 5 work.

## Boundaries

1. Source control owns the seven sections, visual tokens, illustration layers, route templates, responsive behavior and animated cable. Keep one dark engraved world with cream physical pages, forest and sage greens and restrained rust. The CMS has no design fields.
2. Frontend components consume typed or documented structured records through one data interface. Keep existing local records isolated during transition. Replace string interpolation of dynamic content with safe text and validated links. Reuse templates for authenticated preview and public output.
3. Backend owns the single provisioned owner, sessions, authorization, validation, publication and ordering. No signup. Public reads select eligible published records and media only. Private preview must bypass public caches and leave status unchanged.
4. PostgreSQL stores projects, unique slugs, categories, technologies, skill details, project-to-technology associations, ordered gallery references and media metadata. Keep skill visibility distinct from project associations. Protect shared records during archival and deletion.
5. Private persistent storage holds validated images under generated keys. Resolve access against publication and owner status. Define revocation, reference checks, backups and restore before launch.
6. After a successful write, refresh affected lists, detail routes, metadata and media access. Start with fresh reads and introduce caching only with bounded revalidation. Test unpublishing through direct links and old slugs as well as listings. No frontend build in this path.

## Review gates

Each row requires its own report and approval before the next stage.

| Stage | Deliverable and dependency |
| --- | --- |
| 1 | Baseline, audit, reproducible prototype and proposed boundaries. |
| 2 | Confirm identity, content, design system, content contracts and roadmap from audit findings. |
| 3 | Refine seven-section frontend, reusable components, accessible navigation, asset organization and isolated data interface against approved design. |
| 4 | Build owner-only CMS, migrations, media and project/skills workflows using approved contracts. |
| 5 | Connect public reads, slug routes, shared previews and refresh behavior. Verify full content lifecycle without rebuilds. |
| 6 | Research and refine connected scenes and motion against real variable content. |
| 7 | Verify security controls, database setup, accessibility, viewport matrix, performance, error handling, backups and production configuration. |
| 8 | Clean up, repeat end-to-end and visual checks, complete documentation and handover with actual results. |

Production merge and deployment require separate permission. Confirm personal claims, project facts and contact destinations before publication.
