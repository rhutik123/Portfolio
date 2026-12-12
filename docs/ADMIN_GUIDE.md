# Owner editor

The [public portfolio](http://127.0.0.1:8000/) and [editor](http://127.0.0.1:8000/owner/) share one Django server. Visitors see published records only. No rebuild or deployment is needed for content edits. Preview shows a saved draft privately. It never publishes the draft.

## Review the original portfolio

The office database has one published DataForge project and 16 public skills. SignaVision AI remains a draft by request. TensorFlow, Keras, Local inference and Streamlit remain drafts. A fresh import on another computer starts fully private.

1. Open Skills & Technologies. Review a technology and choose where it appears. Publishing defaults to both the Technology Stack and project credits. Choose Project credits only to keep a published technology available to projects without showing a skill.
2. Open Projects. The dashboard shows Draft, Published or Archived. Publish and Unpublish are immediate actions on the saved record. If publication checks fail, the editor explains what needs attention.
3. Open the public archive to verify a change. Recheck immediately by refreshing. Visible tabs also recheck on focus, same-origin save notifications and every 30 seconds. A disconnected browser may retain a previously downloaded copy.

## Open the editor on the office laptop

From PowerShell in the Portfolio clone run `.\Start-Editor.cmd`. On first use, enter and confirm a unique password of at least 12 characters at the private terminal prompts. Typing is hidden. The reserved username is **owner**. There is no default password. Open [the local editor](http://127.0.0.1:8000/owner/) in a browser and sign in. Keep that terminal open. Public Vite can run in a separate terminal and is unnecessary for private preview.

The launcher starts the local cluster if necessary, applies pending migrations and initializes only a previously unset password. If the server is already running, reuse its URL. For a forgotten password, stop the web server, keep PostgreSQL running and execute `.\.venv\Scripts\python.exe backend\manage.py owner` from a trusted terminal. This replaces the password on the same account. There is no web recovery or registration. Five failed form submissions per client address in ten minutes temporarily limit sign-in. Never send passwords through chat or paste them into source code.

## Catalog and skills

1. Use **Skills & Technologies → Manage categories** to create and publish categories. Hiding a category hides its public skills.
2. Choose **Add technology**. Enter the name, category, optional description, technical notes and code. The slug can be generated from the name. Upload an illustration or choose existing media, with alt text.
3. Set **When published**, save the draft, preview the saved version and publish. One catalog entry supplies every project using it. The public stack displays the saved skill details automatically when the category is published.
4. Use search, category and publication filters to find entries. Clear filters before ordering. Drag the dotted handle or focus it and use the up or down arrow key. On touch, drag the handle onto the desired row. The public stack groups entries by category and uses catalog order within each group.
5. To remove a skill from the public stack while keeping project credits, choose Project credits only and save. To unpublish or archive the entire technology, first remove it from published projects. The former Skills address redirects to the catalog.

## Projects and illustrations

1. Choose Projects → Add project. Name is required even for a draft. Enter a slug or allow generation. Names must be unique regardless of capitalization. A renamed slug stays reserved for that project.
2. Enter one short highlight. Search and select technologies. Add technology opens an editor tab and returns the saved choice to the form. Publish the technology before publishing its project.
3. Drop an image or use the file picker. Review progress, dimensions, size warnings and the preview. For publishing, supply the main artwork and a descriptive alt text. Use the existing image selector to reuse artwork. A new upload selects the replacement, and saving updates the association. Previous files stay in the private library.
4. Expand Project story and Links & SEO to enter overview, problem, implementation, decisions, architecture, one feature per line, gallery, HTTP(S) links and SEO fields. The gallery accepts existing images and uploads. Leave unavailable details empty.
5. Save draft. Choose Preview saved version to see one full case study. Back to editor returns to the form. The preview never publishes a draft.
6. Publish after reviewing. Saving an already published record changes that database record immediately. Unpublish before editing if you need it withdrawn. Other open tabs can become stale. Reload before retrying a stale edit.
7. Use Edit to change the title, artwork or technologies. With at least two unarchived projects, drag a handle or focus it and press an arrow key. Handles disappear in filtered lists and for a single project. Verify by reloading.
8. Unpublish returns the record to draft. For reversible deletion, choose Archive, check the name, then Confirm archive. Restore from the Archived filter by editing the record and choosing Restore as draft. Review it before publishing again. No permanent purge button is provided.
9. Sign out in the header. Stop the development server with Ctrl+C. To stop the separate database, run `.\.venv\Scripts\python.exe backend\localdb.py stop`.

## Boundaries and limits

Uploads are committed privately before the form is saved. Closing a form can leave an unused file available in Media. The library shows metadata and usage. Do not delete files directly. Maximum 10 MiB before and after encoding, 24 megapixels and 12,000 pixels per side. Use a still PNG, JPEG, WebP or supported AVIF. The server decodes, normalizes orientation and re-encodes it, so keep the source original separately. Below 880 × 587 the editor warns about archive sizing. No fixed project count. Available database and storage capacity, browser performance and provider quotas remain practical limits.

The editor cannot change global colors, typography, spacing, navigation, breakpoints, cable geometry, templates, animation, character, shared illustrations, or unrelated portfolio copy. It accepts structured content only. It cannot add users or execute custom markup, styles or code.
