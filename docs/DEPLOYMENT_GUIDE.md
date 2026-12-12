# Deployment and recovery

Stage 7 prepares a same-origin deployment. No hosting provider or domain has been selected. Obtain Rhutik's approval before publishing, merging to production or switching traffic.

## Release layout

1. Build from a reviewed commit with the versions in [development setup](DEVELOPMENT_SETUP.md). Run `npm ci`, `npm run build`, then install `backend/requirements.txt` into a clean Python environment. Run the [suite](TESTING.md) against isolated local data.
2. Package backend code, templates and migrations, `dist` including its hidden Vite manifest, the shared files listed in `backend/cms/assets.py` under `src`, and the four Fontsource WOFF2 files at their original node_modules paths. An alternative is to keep production npm dependencies installed in the private application directory. Never expose the checkout as a web root.
3. Use a production WSGI service supplied by the hosting platform with working directory `backend` and callable `config.wsgi:application`. Use a TLS listener with the original validated host, client address and HTTPS scheme passed to WSGI. Keep the application port private. Check redirects and client attribution before enabling traffic. Login throttling uses REMOTE_ADDR. A shared proxy address would group visitors together.
4. Serve only `dist/assets/` at `/assets/` through the static host. Compress JS and CSS. Cache fingerprinted files long-term, revalidate fixed artwork names. Forward other routes to Django including /, /projects/, /api/, /owner/, /editor-assets/ and /media/. Preserve status, cookies and no-store headers. Disable CDN caching on dynamic routes. Never map /media/ to storage directly. Run collectstatic for /static/ if installed apps provide assets.
5. Provision managed PostgreSQL with a dedicated role, backups and capacity for migrations. Use a private versioned S3 bucket with [Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html), encryption and a workload identity limited to the required illustration objects. Enable storage monitoring. Allow a 10 MiB image plus multipart overhead per upload. Images are limited to 24 MP and 12,000 pixels per side. Budget worker memory for concurrent decoding. Project counts depend on storage and response size.

## Runtime settings

Inject secrets via the platform. Use [.env.example](../.env.example) as a list of keys. Never put these in Vite or commit the populated file.

- Set PRODUCTION=1 and provide a unique random DJANGO_SECRET_KEY (at least 50 characters). DEBUG stays off. Set ALLOWED_HOSTS to exact comma-separated domain names. Keep CSRF_TRUSTED_ORIGINS empty for same-origin requests or list only required exact HTTPS origins. No cross-origin API access is needed.
- Supply DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT and DB_SSLMODE. Prefer verify-full with the provider CA in PGSSLROOTCERT and the correct DNS name per [PostgreSQL TLS guidance](https://www.postgresql.org/docs/18/libpq-ssl.html).
- Set MEDIA_BUCKET and AWS_REGION. Keep the bucket private even for published records. Django checks current publication before serving originals and resized images.
- Sessions last one hour. Production sets secure, HTTP-only, Strict cookies and redirects HTTP to HTTPS. HSTS lasts one year. Validate certificate renewal and HTTPS everywhere before enabling this configuration. Review subdomain coverage and preload separately with the domain owner per [Django settings](https://docs.djangoproject.com/en/5.2/ref/settings/#secure-hsts-include-subdomains).

## Release checks

From the application root in the configured runtime, follow the [Django deployment checklist](https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/). Take a recovery point before migrations.

```sh
python backend/manage.py check --deploy
python backend/manage.py migrate --plan
python backend/manage.py migrate --noinput
python backend/manage.py collectstatic --noinput
python backend/manage.py owner --initialize
```

Use a private interactive administration console for the owner prompt. Run `python backend/manage.py owner` there for recovery. Schedule clearsessions daily. Keep production separate from all test runs. Never automatically import or publish prototype data.

Before launch, verify the browser workflow on private staging including login, editor fonts and previews, draft privacy, published media and removal after unpublishing. Restart the service and roll out the same build again. Verify original uploads, thumbnails, draft counts and public reads after each step. Check real mobile performance and accessibility. Keep the prior artifact available. If schema compatibility permits, roll back to that artifact. Otherwise pause writes and restore a matched database and media snapshot before switching back.

## Matched backups and restore

Follow [PostgreSQL backup guidance](https://www.postgresql.org/docs/18/backup-dump.html). Use encrypted backups in a separate restricted location. Agree on retention and recovery targets before launch.

1. Pause writes. Capture a managed snapshot or use `pg_dump -Fc -f portfolio.dump portfolio` with the correct private connection settings. Store the build commit, migration list and a matching private media snapshot with object keys, version IDs and checksums. For local data copy the entire private-media directory. Verify both backups before resuming writes.
2. Restore to a new isolated database owned by the application role. Use `pg_restore --exit-on-error --no-owner -d portfolio_restore portfolio.dump` with the correct host and role. Restore object versions into a separate private bucket or directory under the same keys.
3. Point a private copy of the matching release to those restored resources. Run `python backend/manage.py migrate --check`. Compare owner, draft, published and association counts, file sizes and checksums. Verify preview, public visibility and login. Prevent old sessions from being reused after disaster recovery. Reconcile changes since the snapshot before any approved cutover.
4. Run `python tests/recovery.py` locally to rehearse on temporary PostgreSQL databases with prototype drafts. This checks local file storage only. A managed recovery drill remains required.
