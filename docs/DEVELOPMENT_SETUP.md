# Running the audited prototype

Use the Portfolio clone as the working directory. On the office laptop enter `cd Portfolio` from engineers-workshop and verify `git remote -v`. The parent is another repository.

Tested on Windows with PowerShell, Git 2.56.0.windows.2, Node.js 26.15.0 and npm 11.21.3. Vite declares Node ^20.19.0 or >=22.12.0. Match the tested versions when reproducing. Internet access is needed for GitHub and npm on a fresh machine.

## Clean checkout on another computer

Choose an empty location outside any other repository.

```powershell
git clone https://github.com/rhutik123/Portfolio.git
cd Portfolio
git status
git log --oneline -3
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --strictPort
```

Open http://127.0.0.1:5173/ and stop with Ctrl+C. For the exact original snapshot use `git switch --detach ba1e7bf` before installation in a clean clone. Switch back to your development branch before editing. With the dev server stopped, run `npm.cmd run build` then `npm.cmd run preview -- --host 127.0.0.1` and use the displayed URL. dist/ and node_modules/ are ignored. Use the committed package-lock.json only.

## Stage 3 local review

After pulling Stage 3, stop Vite with Ctrl+C before npm ci. Windows can lock the native Rolldown module while Vite is running. The new playwright-core dev dependency uses an installed Edge browser for `npm.cmd test`. See [testing](TESTING.md). No installation is needed for each normal restart.

Until the CMS is connected, project records and technology groups live in src/catalog.js, examples in src/examples.js and notebook and process copy in src/content.js. The project slug determines the detail URL. See [artwork paths](ASSET_GUIDE.md). All local records are publicly bundled. Do not put private information in the adapter.

## Handoff

The development branch is local until explicitly pushed. On the first machine check `git status`, `git diff`, stage only intended files, inspect `git diff --cached` for secrets and generated files, commit and, when authorized, run `git push -u origin codex/production-portfolio`. On the second machine run `git fetch origin`, then `git switch --track origin/codex/production-portfolio` once. For an existing tracking branch switch to it and use `git pull --ff-only` with a clean tree. Repeat npm ci when the lock changes. Never copy node_modules.

## Stage 4 · Django and PostgreSQL

On this office checkout run `.\Start-Editor.cmd` from PowerShell. See [owner instructions](ADMIN_GUIDE.md) for first login. No active Vite server is required. The shared preview uses the installed npm font files and src/renderers.js.

### New Windows development machine

Use Python 3.12 (tested 3.12.10), PostgreSQL 18 (tested 18.6), Git, Node and npm as above. Use the Python 3.12 executable directly if the Python launcher is unavailable. The system default on the office laptop was a Python 3.15 release candidate. The project venv is 3.12. Stop any running Vite server before npm ci. After checking out the development branch, run in the Portfolio folder:

```powershell
npm.cmd ci
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe backend\localdb.py setup
.\Start-Editor.cmd
```

The helper finds PostgreSQL under Program Files or PATH. Set PG_BIN to its bin directory for custom installations. It uses a dedicated cluster in %LOCALAPPDATA%\RhutikPortfolio and loopback port 55438. Leave that port available. It creates a separate local cluster administrator, application role, portfolio database and test_portfolio test database. The application uses the non-administrative role. Local configuration is loaded automatically from development.env in that private directory. Keep the cluster-password file and development.env private. Never sync the PostgreSQL data directory. Run the commands under the same Windows profile.

On the second computer after each pull, refresh dependencies if the lock or requirements changed and rerun the launcher. It runs migrate automatically. Use `.\.venv\Scripts\python.exe backend\manage.py makemigrations cms` for model changes and commit reviewed migrations. Do not copy .venv. Each machine has its own owner password, database and private-media directory. Git transfers code and migrations only. Back up records and referenced media together before moving data.

### Manual development commands

```powershell
.\.venv\Scripts\python.exe backend\localdb.py start
.\.venv\Scripts\python.exe backend\manage.py migrate --noinput
.\.venv\Scripts\python.exe backend\manage.py owner --initialize
.\.venv\Scripts\python.exe backend\manage.py runserver 127.0.0.1:8000 --noreload
```

For a separately managed PostgreSQL database, omit localdb.py and the launcher. Copy .env.example outside the checkout, set PORTFOLIO_ENV_FILE to its absolute path, then use the migrate, owner and runserver commands. Supply a random DJANGO_SECRET_KEY of at least 50 characters, DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD. Choose DB_SSLMODE appropriate to the host. Set PRIVATE_MEDIA_ROOT to an external persistent directory for development. Never expose it through static routing. Do not run integration tests against production.

### Hosting boundary

PRODUCTION=1 requires a private MEDIA_BUCKET, AWS_REGION, managed storage credentials, a fresh secret and PostgreSQL credentials. Restrict ALLOWED_HOSTS and CSRF_TRUSTED_ORIGINS to the site's hosts and HTTPS origins. Use TLS to the application with a trusted host setup. The server must see the real scheme and client address. The rate limiter uses REMOTE_ADDR. Configure the hosting layer accordingly. Run Django through a production WSGI server with access to the preview files. Django runserver is for development only. Real object storage, backup restoration, domain and HSTS scope await Stage 7 verification.
