# Running the integrated portfolio

Use the Portfolio clone itself as the working directory. Its parent on the office laptop is another repository. Check git remote -v before making changes. The local branch is codex/production-portfolio.

## Everyday use on the office laptop

Run `.\Start-Editor.cmd` in PowerShell. The launcher starts the dedicated database, applies migrations, initializes the owner password if needed and runs the integrated Django application. Open [the portfolio](http://127.0.0.1:8000/) or [the owner editor](http://127.0.0.1:8000/owner/). Visitors need no account. Stop the web server with Ctrl+C. See [owner instructions](ADMIN_GUIDE.md) before publishing any imported drafts.

The integrated server reads the compiled shell and Vite manifest in dist. Run `npm.cmd run build` after changing frontend source or pulling changed assets. The launcher builds when the manifest is missing. Content changes in the editor never require a build. For frontend source editing only, run `npm.cmd run dev` in a second terminal. Vite proxies /api/ and /media/ to Django on port 8000. Use port 8000 for canonical detail responses, server metadata, redirects and HTTP status checks. A static dist directory alone cannot host this app.

Tested on Windows with Git 2.56.0, Node 26.15.0 and npm 11.21.3. Stop Vite before npm ci on Windows to release native file locks. Use the single committed package-lock.json. For a clean clone, first get the development branch after it has been pushed. Follow the instructions below.

## Handoff

### Office laptop to home PC

The Stage 8 branch has a local commit. For an offline transfer, copy the supplied Portfolio.bundle to the home PC and run these commands from a directory without an existing Portfolio child.

```powershell
git clone -b codex/production-portfolio .\Portfolio.bundle Portfolio
Set-Location Portfolio
git remote set-url origin https://github.com/rhutik123/Portfolio.git
git fetch origin
git status -sb
```

The bundle contains the development branch and all ancestors up to handover. It excludes the local database, owner password, private uploads and uncommitted changes. The historical prototype assets are part of Git. The bundle is a snapshot. Use GitHub for subsequent transfers after the development branch has been pushed.

### Ongoing Git handoff

The development branch is local until explicitly pushed. On the first machine check `git status`, `git diff`, stage only intended files, inspect `git diff --cached` for secrets and generated files, commit and, when authorized, run `git push -u origin codex/production-portfolio`. On the second machine run `git fetch origin`, then `git switch --track origin/codex/production-portfolio` once. For an existing tracking branch switch to it and use `git pull --ff-only` with a clean tree. Repeat npm ci when the lock changes. Never copy node_modules.

For a first online clone after pushing, use `git clone -b codex/production-portfolio https://github.com/rhutik123/Portfolio.git Portfolio`. For a branch originally cloned from a bundle, fetch after the first push and run `git branch --set-upstream-to=origin/codex/production-portfolio`. Keep main separate.

## Django and PostgreSQL

On this office checkout run `.\Start-Editor.cmd` from PowerShell. See [owner instructions](ADMIN_GUIDE.md) for first login. No active Vite server is required. The shared preview uses the installed npm font files and src/renderers.js.

### New Windows development machine

Use Python 3.12 (tested 3.12.10), PostgreSQL 18 (tested 18.6), Git, Node and npm as above. Use the Python 3.12 executable directly if the Python launcher is unavailable. The system default on the office laptop was a Python 3.15 release candidate. The project venv is 3.12. Stop any running Vite server before npm ci. After checking out the development branch, run in the Portfolio folder:

```powershell
npm.cmd ci
npm.cmd run build
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe backend\localdb.py setup
.\Start-Editor.cmd
```

The helper finds PostgreSQL under Program Files or PATH. Set PG_BIN to its bin directory for custom installations. It uses a dedicated cluster in %LOCALAPPDATA%\RhutikPortfolio and loopback port 55438. Leave that port available. It creates a separate local cluster administrator, application role, portfolio database and test_portfolio test database. The application uses the non-administrative role. Local configuration is loaded automatically from development.env in that private directory. Keep the cluster-password file and development.env private. Never sync the PostgreSQL data directory. Run the commands under the same Windows profile.

On the second computer after each pull, refresh dependencies if the lock or requirements changed and rerun the launcher. It runs migrate automatically. Use `.\.venv\Scripts\python.exe backend\manage.py makemigrations cms` for model changes and commit reviewed migrations. Do not copy .venv. Each machine has its own owner password, database and private-media directory. Git transfers code and migrations only. Back up records and referenced media together before moving data.

### Optional one-time draft import

Only on a new, empty local catalog after migration, run `.\.venv\Scripts\python.exe backend\manage.py import_prototype` to copy the original repository projects, technology records, skills and media as drafts. The command refuses to overwrite any existing catalog. It has already run on the office database. Files in backend/prototype are the historical source, not the current live records. A second machine will need its own import or a deliberate backup restore. Git does not copy editorial changes between computers.

### Manual development commands

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
.\.venv\Scripts\python.exe backend\manage.py migrate --noinput
.\.venv\Scripts\python.exe backend\manage.py owner --initialize
.\.venv\Scripts\python.exe backend\manage.py runserver 127.0.0.1:8000 --noreload
```

For a separately managed PostgreSQL database, omit localdb.py and the launcher. Copy .env.example outside the checkout, set PORTFOLIO_ENV_FILE to its absolute path, then use the migrate, owner and runserver commands. Supply a random DJANGO_SECRET_KEY of at least 50 characters, DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD. Choose DB_SSLMODE appropriate to the host. Set PRIVATE_MEDIA_ROOT to an external persistent directory for development. Never expose it through static routing. Do not run integration tests against production.

### Hosting boundary

Use the [deployment and recovery guide](DEPLOYMENT_GUIDE.md) for WSGI, PostgreSQL TLS, private storage, host and origin configuration. Local restart and restore passed. Hosted recovery, HTTPS and storage checks are still pending. The local launcher is for development only.
