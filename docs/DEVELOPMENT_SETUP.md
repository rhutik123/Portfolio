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

The current prototype needs no .env, database, migrations, credentials or uploads. Future backend work must add ignore rules before local secrets, a safe .env.example, pinned dependencies, separate local PostgreSQL databases, versioned migrations and private media configuration. Git will transfer schema changes, not local records or uploads. No backend commands exist yet.
