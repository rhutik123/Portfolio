# Content model and publication rules

The schema lives in [models.py](../backend/cms/models.py) and versioned migrations. [Forms](../backend/cms/forms.py) validate editorial changes. [Presenters](../backend/cms/presenters.py) supply structured values to the same public and private renderers.

| Model | Responsibility |
| --- | --- |
| Owner | Single account constrained to ID 1. Password initialization and recovery run on the server. |
| LoginWindow | Hashed address key, window start and attempt count. The sixth submission in ten minutes is limited after five unsuccessful attempts. |
| Category | Unique slug, case-insensitive unique name, order and publication state. Migration 0002 creates the five initial groups. |
| Technology | One category, unique slug and case-insensitive unique name. Optional description, artwork and alt text. Projects reuse these records. |
| Skill | One-to-one with a technology. Optional override description, notes, plain code and artwork. Technology position determines the order within each category. |
| Project | Case-insensitive unique name, unique slug, highlight, artwork, alt text and many-to-many technologies. Optional overview, problem, implementation, decisions, architecture, features, gallery, GitHub, demo and SEO copy. |
| ProjectSlug | Reserves current and historical slugs for their project. |
| Media | UUID, original filename, generated file key, stored MIME type, bytes, width, height and upload time. Shared across main artwork and gallery uses. |

## State and ordering

Categories, technologies, skills and projects have a state, nonnegative position and update timestamp. Drafts can be incomplete. Publish a project only with a name, slug, short highlight, available main artwork, alt text and at least one published technology. Selected gallery images must exist. Features use one line per item. Links use HTTP or HTTPS. The editor derives a missing slug from the name. Historical slugs redirect only for published records.

Unpublish returns a record to draft. Archive requires confirmation and supports restoration to draft. Saving a published record updates its live version. There is no independent pending revision of a published record. A form timestamp rejects stale edits. Writes use an owner row lock. Dragging or using the keyboard on a handle persists positions. Ties use the record ID.

Project order and category order are independent. Technology position orders project credits and catalog choices. Skill visibility requires published skill, technology and category. Empty groups are omitted. Migration 0003 preserves existing project-only placements. The shared technology form saves notes and code on the existing one-to-one Skill extension. Project-only placement leaves this extension private. A project may credit a published technology without a visible skill. Remove a technology from published projects before hiding it. Changing a category preserves the skill’s numeric position.

## Rendering and storage

The archive shows only name, illustration, technology names and highlight. The slug supplies the link. Details omit empty fields. Gallery images follow upload time with UUID as tie-breaker and receive generated screenshot labels. Skills inherit missing descriptions and illustrations from the technology. Notes and code render as text.

Only signed-in owners can request private originals. A public image requires a current use by a published project or visible skill. A shared file remains visible while any effective public use exists. Replacing an image retains the previous file in the private library. Files uploaded before canceling an edit may remain unassociated. No automatic purge runs.

Media is decoded, checked and re-encoded before storage. See [asset handling](ASSET_GUIDE.md) and [editor limits](ADMIN_GUIDE.md). Database backups and media snapshots must be restored together. No record can select layout, styles, animation or executable markup.
