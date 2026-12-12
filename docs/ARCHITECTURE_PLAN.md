# Portfolio architecture

The original Vite application remains the public frontend. A single Django service owns editorial and publication decisions. The same origin serves both surfaces and keeps authentication and media access in one application. See [deployment](DEPLOYMENT_GUIDE.md) for hosting and [the original audit](PROJECT_AUDIT.md) for the baseline.

## Runtime

| Component | Implementation |
| --- | --- |
| Homepage | Django serves dist/index.html. Vite 8 bundles plain ES modules, CSS, local fonts and SVG. |
| Illustrated scenes | index.html and src/chapters.js define seven sections. src/main.js coordinates navigation, motion preferences and the shared animation frame. src/notebook.js, printer.js, drawings.js and cable.js handle the physical scenes. |
| Dynamic collections | src/collections.js loads projects and skills independently and manages refresh, cancellation, errors and retry. src/renderers.js builds the DOM for both public and private preview views. |
| Detail | backend/cms/public.py checks publication and reads dist/.vite/manifest.json. The Django project template supplies metadata, a short initial article and embedded JSON. The browser renders the full detail from that payload. |
| Editor | Django forms, templates and a separate editor stylesheet. backend/cms/views.py handles saves, search, ordering, preview and archival. backend/cms/assets.py serves approved editor files and shared preview assets. |
| Persistence | Django 5.2, psycopg 3 and PostgreSQL. Versioned migrations define the [content model](CONTENT_MODEL.md). Uploaded bytes use local private storage or private S3. |
| Owner | Server-side owner command, singleton database constraint, Django password hashing, session authentication, CSRF middleware and a database login window. OwnerBoundary restricts editor routes except sign-in. |

## Public routes

| Path | Behavior |
| --- | --- |
| / | Illustrated portfolio with #home, #about, #toolkit, #work, #interface, #approach and #contact |
| /projects/{slug} | Published detail. Old slugs redirect while public. Missing or withdrawn projects return 404. |
| /api/projects and /api/skills | Ordered published collections |
| /api/projects/{slug} | Project detail refresh with the same visibility rules |
| /media/{uuid} | Published use check before original or width=480 or width=960 variants |
| /assets/... | Fixed build assets |
| /editor-assets/{name} | Allowlisted frontend files for editor and preview, without private data |

## Owner routes

| Path | Behavior |
| --- | --- |
| /owner/ | Projects dashboard |
| /owner/login/ and /owner/logout/ | Login form and POST sign-out |
| /owner/{kind}/ | projects, categories or technologies. The old skills listing redirects to technologies |
| /owner/{kind}/new/ and /owner/{kind}/{id}/ | Add and edit. Save, publish, unpublish and restore use POST. |
| /owner/{kind}/{id}/move/ and /archive/ | POST ordering and confirmed archival. Both paths follow the record ID. |
| /owner/{kind}/{id}/preview/ | Private project using the same project.html and projectDetail as public detail, or a technology using skillGroup. Private detail skips public polling. |
| /owner/media/ and /owner/media/upload/ | Usage library and POST upload |
| /owner/media/{uuid}/ | Authenticated file access |

## Content changes

After an owner save, same-origin tabs receive a BroadcastChannel notification where supported. Pages also refresh on focus, visibility return, network recovery, history restoration and every 30 seconds while visible. Dynamic responses use no-store. Unchanged JSON preserves the existing DOM. A disconnected browser may retain previously viewed content.

The development Vite proxy forwards API and media reads to Django. Use the integrated Django server for owner operations, redirects, metadata and HTTP statuses. Content changes never run Vite. After source changes rebuild the frontend before using Django. There is no second API service, client-side credentials store or CMS layout editor.
