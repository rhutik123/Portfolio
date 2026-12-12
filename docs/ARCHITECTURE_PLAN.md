# Architecture proposal for review

Stage 1 records dependencies only. Retain Vite and ES modules initially. The small bundle, existing SVG masks and observer-driven scenes give no immediate reason for a framework migration. Separate rendering, data access and lifecycle functions before considering extra libraries. Evaluate Django, PostgreSQL and private persistent object storage at the backend gate. Hosting and production configuration remain undecided.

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
