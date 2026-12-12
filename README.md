# Rhutik Bhoir · Software Developer

An illustrated workshop connects seven scenes with a continuous green cable. The notebook, request map and mechanical printer are fixed parts of the site. Rhutik manages projects, skills, their technologies and illustrations through a separate owner editor.

## Start on the configured office laptop

From PowerShell in the **Portfolio** repository run

```powershell
.\Start-Editor.cmd
```

Open [the portfolio](http://127.0.0.1:8000/) or [the owner editor](http://127.0.0.1:8000/owner/). On first use, set a password in the terminal for **owner**. Stop the web server with Ctrl+C. To rebuild after changing frontend code run `npm.cmd run build` before starting the editor. Saved content updates do not require a build.

For the home PC, follow [development setup and Git handoff](docs/DEVELOPMENT_SETUP.md). Git transfers code and migrations. Each computer has its own PostgreSQL database, environment, password and uploads.

## Manage content

The office catalog publishes DataForge and 16 skills. SignaVision AI remains private. Fresh imports start as drafts. Follow the [owner guide](docs/ADMIN_GUIDE.md) to manage Skills & Technologies and Projects. Check each saved preview before publishing. Archive is reversible. The editor cannot change the site design.

## Implementation

Vite bundles plain JavaScript modules, CSS and SVG. Django serves the built pages, editor, publication-filtered data and media on one origin. PostgreSQL holds the catalog, associations, ordering, owner, sessions and file references. Development stores uploads outside the checkout. Production requires private S3 storage. Static hosting alone cannot run the editor or project routes.

| Resource | Purpose |
| --- | --- |
| [Architecture and routes](docs/ARCHITECTURE_PLAN.md) | Components, requests and runtime boundaries |
| [Content model](docs/CONTENT_MODEL.md) | Database records and visibility rules |
| [Design system](docs/DESIGN_SYSTEM.md) · [Asset guide](docs/ASSET_GUIDE.md) | Tokens, scenes, motion and original artwork |
| [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT_GUIDE.md) | Verification, hosting and recovery |
| [Specification](docs/MASTER_SPECIFICATION.md) · [Roadmap](docs/IMPLEMENTATION_ROADMAP.md) | Scope and stage gates |
| [Audit](docs/PROJECT_AUDIT.md) · [Progress](docs/PROGRESS.md) | Original baseline and delivery record |

## Local verification

With dependencies, Edge and the dedicated test database installed, run

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
npm.cmd run build
.\.venv\Scripts\python.exe backend\manage.py test cms --keepdb --noinput
```

Use only a disposable test database for this suite. See [test evidence](docs/TESTING.md) for checks and limits. Hosted verification and explicit release approval are still required.
