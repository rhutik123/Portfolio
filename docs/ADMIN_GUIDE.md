# Owner editor · Stage 5

The [public portfolio](http://127.0.0.1:8000/) and [editor](http://127.0.0.1:8000/owner/) share one Django server. Visitors see published records only. No rebuild or deployment is needed for content edits. Preview shows a saved draft privately. It never publishes the draft.

## Review the original portfolio

DataForge and SignaVision AI, their five files, 19 skills and 20 technologies were imported locally for private review. The five starting categories are active. An empty public stack and archive are expected before publication. Nothing is automatically approved.

1. Open Technologies, review the entries and publish the ones you want to use. Catalog publication alone does not add a skill to the public stack.
2. Open Skills, review the descriptions and code and publish the desired skills. Streamlit is a project technology without a separate imported skill. Hiding a category hides its skills.
3. Open Projects, check each draft, its technology selections, links, image and alt text, then use Preview saved version. Project publication requires published associated technologies. The editor lists any still awaiting publication.
4. After publishing, use Open public project or the public archive. The archive opens the project in a new tab. An old slug temporarily redirects only while the project is published. An unpublished page and its old slugs return HTTP 404. Files still used by another published entry remain visible there.
5. Reload to see changes immediately. Open pages also recheck on focus, return from the background and at 30-second intervals while visible. Editor saves notify other open pages on the same origin. A disconnected browser may retain a previously downloaded copy.

## Open the editor on the office laptop

From PowerShell in the Portfolio clone run `.\Start-Editor.cmd`. On first use, enter and confirm a unique password of at least 12 characters at the private terminal prompts. Typing is hidden. The reserved username is **owner**. There is no default password. Open [the local editor](http://127.0.0.1:8000/owner/) in a browser and sign in. Keep that terminal open. Public Vite can run in a separate terminal and is unnecessary for private preview.

The launcher starts the local cluster if necessary, applies pending migrations and initializes only a previously unset password. If the server is already running, reuse its URL. For a forgotten password, stop the web server, keep PostgreSQL running and execute `.\.venv\Scripts\python.exe backend\manage.py owner` from a trusted terminal. This replaces the password on the same account. There is no web recovery or registration. Five failed form submissions per client address in ten minutes temporarily limit sign-in. Never send passwords through chat or paste them into source code.

## Catalog and skills

1. Open Categories. Five starting groups are preloaded. Add, rename or order groups as needed. Publish a category before publishing a skill in it.
2. Open Technologies → Add technology. Enter a name and choose the category. Leave the slug blank to derive it from the name. Add a description and optional illustration with alt text, then publish. Create a catalog record once and reuse it across projects.
3. In Skills choose Add skill. Filter the technology list by name, select a published technology, and optionally override its description or art. Add technical notes and plain-text code examples. Save draft, open Preview saved version and publish when satisfied.
4. Search or filter lists by state. Clear filters before ordering. Drag a row to a destination or use the arrow buttons. Skills move within their category. Technology order controls catalog choices. Skill order controls the stack. Use Edit to enter a position directly. Use the arrows to normalize tied positions.
5. Unpublish a skill to remove it from the stack without changing its project associations. Remove a technology from published projects before hiding that technology. An archived category or technology must be restored and published again before its skills can appear publicly.

## Projects and illustrations

1. Choose Projects → Add project. Name is required even for a draft. Enter a slug or allow generation. A renamed slug stays reserved for that project.
2. Enter one short highlight. Search and select technologies. Add technology opens an editor tab and returns the saved choice to the form. Publish the technology before publishing its project.
3. Drop an image or use the file picker. Review progress, dimensions, size warnings and the preview. For publishing, supply the main artwork and a descriptive alt text. Use the existing image selector to reuse artwork. A new upload selects the replacement, and saving updates the association. Previous files stay in the private library.
4. Optionally enter overview, problem, implementation, decisions, architecture, one feature per line, gallery, HTTP(S) links and SEO fields. The gallery accepts existing images and uploads. Leave unavailable details empty.
5. Save draft. Choose Preview saved version to see the actual archive row and detail renderer. Preview uses the saved version and keeps publication state unchanged. Its archive link stays inside the private preview.
6. Publish after reviewing. Saving an already published record changes that database record immediately. Unpublish before editing if you need it withdrawn. Other open tabs can become stale. Reload before retrying a stale edit.
7. Use Edit to change the title, artwork or technologies. Reorder with arrows or drag and drop in the unfiltered list. Verify by reloading.
8. Unpublish returns the record to draft. For reversible deletion, choose Archive, check the name, then Confirm archive. Restore from the Archived filter by editing the record and choosing Restore as draft. Review it before publishing again. No permanent purge button is provided.
9. Sign out in the header. Stop the development server with Ctrl+C. To stop the separate database, run `.\.venv\Scripts\python.exe backend\localdb.py stop`.

## Boundaries and limits

Uploads are committed privately before the form is saved. Closing a form can leave an unused file available in Media. The library shows metadata and usage. Do not delete files directly. Maximum 10 MiB before and after encoding, 24 megapixels and 12,000 pixels per side. Use a still PNG, JPEG, WebP or supported AVIF. The server decodes, normalizes orientation and re-encodes it, so keep the source original separately. Below 880 × 587 the editor warns about archive sizing. No fixed project count. Available database and storage capacity, browser performance and provider quotas remain practical limits.

The editor cannot change global colors, typography, spacing, navigation, breakpoints, cable geometry, templates, animation, character, shared illustrations, or unrelated portfolio copy. It accepts structured content only. It cannot add users or execute custom markup, styles or code.
