# Content model and public contracts

Stage 2 design only. This describes future migrations, forms and read models. No accounts or records have been created.

## Ownership

One owner manages projects and skills. Categories, technology records and media support those two workflows. The owner cannot edit site copy outside them, public layout, global artwork, fonts, spacing, styles, navigation, cable, motion or executable markup. Use explicit field lists in the schema, form and response layers. Reject unsupported inputs. Render plain text and code as text. Never interpret uploaded values as templates or executable code.

## Proposed relational model

Use stable IDs for relationships. Public slugs are normalized, nonempty and unique within each namespace. Use UTC timestamps, nonnegative integer positions and an ID tie-breaker for deterministic reads. Content states are draft, published and archived. Unpublish returns to draft. Archive hides the record and permits restoration to draft. Confirm before deletion.

| Record | Fields and constraints |
| --- | --- |
| Owner | One constrained singleton key, login identity, framework password hash and session metadata. Management command provisions or recovers the sole account. No web account creation. |
| Project | Name, slug, highlight, illustration reference and contextual alt text, state, position, created and updated times. Optional overview, problem, implementation, technical decisions, architecture, GitHub URL, demo URL, SEO title and description. |
| ProjectSlug | Unique normalized historical and current paths tied to a project. Reserve aliases across renames. One current slug per project. Use this registry as the sole persisted source for Project.slug. |
| Feature | Project, plain text and position. |
| GalleryItem | Project, media, alt text, optional caption and position. |
| Category | Unique name and slug, state and position. |
| Technology | Unique normalized name and slug, category, description, optional media, alt text, state and position within category. |
| Skill | Unique technology reference, optional description override, technical notes, plain code example, optional illustration override with alt text, state and position within its technology category. |
| ProjectTechnology | Project and technology pair unique, position within project. Search and reuse an existing record or create one inline. |
| Media | Original filename, generated unique private storage key, verified MIME, byte length, width, height, uploaded time and processing state. Associations come from protected foreign keys above. |

Initial categories in order are Programming Languages, Web Development, Databases, Systems and Development Tools, Data and Machine Learning. Category assignment lives on Technology. A category move places its skill at the end of the new group. Skill ordering affects the stack only. Technology ordering controls catalog choices. Project technology order is independent.

## Rules and transactions

- Save incomplete drafts with an internal ID. To publish, require a name, unique slug, one short highlight, usable illustration, descriptive alt text and at least one published technology. Validate all associations, approved image formats and valid absolute HTTP(S) links. Reject invalid optional values. Use separate Save draft and Publish actions. State clearly when saving a published item updates the live record. Preview does not write publication state.
- Preserve omitted fields on update. Explicit clearing is distinct from omission. Use an updated-time check to detect stale forms. Check for unsaved changes on navigation. Replace art only after validation succeeds.
- Stack visibility requires a published category, technology and skill. Omit empty categories. Skill description and artwork fall back to the catalog. A project may cite a published technology without showing it as a skill. Category visibility controls grouping in the stack. Hiding a skill leaves project references intact.
- Block retiring a technology referenced by a published project until the owner removes or replaces it there. Show the affected projects. Keep references for drafts and archived records. Protect referenced media. A shared file is public only while a published use exposes it. Warn when reusing public art in a draft.
- Reorder within one collection in a transaction. Validate membership and duplicates, serialize competing writes, save positions and return canonical order. Provide move buttons alongside drag and drop. Filtered lists must not silently reorder hidden rows. No hard-coded project limit.
- Validate bytes by decoding and checking actual format, dimensions, pixel count and file size before use. Support PNG, JPEG, WebP and AVIF when decoders are available. Propose 10 MiB and 24 megapixels per source as configurable starting limits pending host tests. Warn below 880×587 for archive art. Preserve proportions, generate responsive derivatives and document host limits. Exclude scripts and arbitrary SVG uploads.
- Stage uploads privately with generated keys. Finalize references transactionally, retry failed cleanup and recheck references before removing an object or derivative. Keep draft access owner-only. Exclude original filenames and storage keys from public responses. Serve authorized media through stable application paths, with a fresh reference check before delivery.
- Resolve old slugs only after verifying publication. Use a revalidated temporary redirect to the canonical URL. Drafts, archived, deleted and unknown records return the same public 404, including aliases. Keep preview responses private and out of indexes.

## Frontend read contract

| Consumer | Data returned by the backend |
| --- | --- |
| GET /api/projects | Ordered list of slug, name, highlight, illustration and ordered technology names. Slug builds the link. Four visible fields only. |
| GET /api/skills | Ordered groups with name, slug and ordered items containing name, slug, effective description, optional illustration, notes and code. |
| GET /projects/{slug} | HTML shell with canonical URL, escaped title, description and social metadata plus safe serialized detail data. Use name and highlight as metadata fallbacks. |
| Detail renderer | Archive fields plus available overview, problem, implementation, decisions, architecture, features, gallery, repository and demo. Omit empty blocks and links. |
| Image renderer | Authorized URL, width, height, alt and optional responsive sources. Keep focal positioning deferred. |
| Owner preview | Same shapes produced from validated owner data with private media URLs. Render through the same archive, detail and stack components. |

An empty list is a successful response. Render loading, retryable failure, empty, missing-media and unavailable states separately. Do not show fabricated placeholders or previously cached private records. No public response includes a draft list for client filtering.

## Prototype migration review

- Preserve DataForge and SignaVision AI as review candidates. Map intro to highlight, summary to overview, stack strings to reviewed references, forge.webp and sign.webp to illustration candidates. Check screenshots and sample provenance before upload. Assign stable IDs instead of assuming the first two slots. Preserve status and kind in source history pending review, with no automatic publication.
- Split combined terms such as Git + GitHub and Linux + networking only after review. SQL and SQLite are distinct. Reconcile related project indexes and examples by identity. No unsupported experience claims, proficiency labels or automatic Scikit-learn entry.
- Existing files in public/assets are publicly addressable. Move any content that needs publication control out of the served static tree during integration, preserving originals outside public output. Check built files for leaked copies. Previously downloaded or publicly committed artwork cannot become confidential retroactively.

## Stage 4 implemented schema

The migrations and cms/models.py are authoritative for the private editor. Project.slug is the canonical field and ProjectSlug reserves all current and previous values transactionally. Publication uses the project form and database constraints. Position plus ID gives deterministic ordering. The editor uses Django join tables for technologies and gallery, ordered by catalog position and upload time respectively. Features are plain text split per line. Gallery captions and separate per-project association ordering remain outside the initial editor. Preview uses generated screenshot labels. Skill order is separate from technology order. Moving a technology between categories keeps the skill's numeric position until the owner reorders it.

Draft projects require a name and position. Slugs default from names. Incomplete drafts can be privately previewed. Published projects require highlight, active technology references and illustration with alt text. Archive is reversible. Files are protected from referenced deletion and available through authenticated responses. Database edits use the singleton owner row lock and form versions to reject stale edits. Public reads, alias redirects and published media checks belong to Stage 5.

## Stage 5 · Live publication rules

The public homepage uses GET /api/projects and GET /api/skills. Both are ordered arrays. Projects include title (name), slug, highlight, illustration and published technology names. Private preview and public projection share presenters. Stack visibility requires a published skill, technology and category. Empty categories are omitted. A technology can still be credited by a project independently of its skill.

GET /projects/{slug} returns a metadata-bearing HTML page with the safely serialized detail and compiled Vite entry. GET /api/projects/{slug} supports subsequent refreshes. Previous slugs follow the current project only while it is published. Unavailable paths, including aliases, return 404. GET /media/{uuid} checks effective published usage for every request, including thumbnails. The editor uses a distinct authenticated endpoint. Replacing or withdrawing one use does not revoke an image used elsewhere publicly.

Changes are read from PostgreSQL with no-store responses. Foreground refreshes check every 30 seconds and on focus, visibility, network reconnection or page restoration. A same-origin editor notification also prompts fresh reads. The frontend cancels superseded reads and preserves unchanged views, open skill notes and matching focus targets. No CMS content is in the application bundle.
