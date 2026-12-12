"""Rehearse recovery with an isolated temporary PostgreSQL cluster and draft data."""
import hashlib
import os
from pathlib import Path
import secrets
import shutil
import socket
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
BIN = Path(os.getenv('PG_BIN') or Path(os.getenv('ProgramFiles', '')) / 'PostgreSQL/18/bin')


def rehearse(folder):
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = str(sock.getsockname()[1])
    data = folder / 'cluster'
    password = secrets.token_urlsafe(40)
    pwfile = folder / 'init'
    pwfile.write_text(password, encoding='ascii')
    host = '127.0.0.1'
    env = dict(os.environ, PORTFOLIO_ENV_FILE=str(folder / 'unused.env'), PRODUCTION='0',
               DJANGO_SECRET_KEY=secrets.token_urlsafe(64), MEDIA_BUCKET='', DB_HOST=host,
               DB_USER='rehearsal', DB_PASSWORD=password, DB_PORT=port, DB_NAME='before',
               PRIVATE_MEDIA_ROOT=str(folder / 'media'), DB_SSLMODE='disable')

    def pg(name, *args):
        exe = BIN / (name + '.exe')
        subprocess.run([str(exe) if exe.exists() else name, *args], check=True,
                       env=dict(env, PGHOST=host, PGPORT=port, PGUSER='rehearsal', PGPASSWORD=password))

    def manage(*args):
        subprocess.run([sys.executable, 'backend/manage.py', *args], cwd=ROOT, env=env, check=True)

    def hashes(path):
        return {p.relative_to(path): hashlib.sha256(p.read_bytes()).digest()
                for p in path.rglob('*') if p.is_file()}

    pg('initdb', '-D', data, '-U', 'rehearsal', '--auth=scram-sha-256',
       '--pwfile', pwfile, '--locale=C', '-E', 'UTF8')
    pg('pg_ctl', '-D', data, '-l', folder / 'server.log', '-o', f'-h {host} -p {port}', '-w', 'start')
    try:
        pg('createdb', 'before')
        manage('migrate', '--noinput')
        manage('owner', '--reserve')
        manage('import_prototype')
        pg('pg_dump', '-Fc', '-f', folder / 'snapshot.dump', 'before')
        shutil.copytree(folder / 'media', folder / 'snapshot')
        pg('pg_ctl', '-D', data, '-l', folder / 'server.log', '-w', 'restart')
        verify = """from cms.models import Owner, Project, Media, Skill, Technology, State
assert Owner.objects.count() == 1
for model, count in [(Project, 2), (Skill, 19), (Technology, 20)]:
    assert model.objects.count() == model.objects.filter(state=State.DRAFT).count() == count
assert all(p.technologies.exists() and p.artwork_id for p in Project.objects.all())
assert Media.objects.count() == 5
assert all(m.file.size == m.size for m in Media.objects.all())
"""
        manage('shell', '-c', verify)
        pg('createdb', 'restored')
        pg('pg_restore', '--exit-on-error', '--no-owner', '-d', 'restored', folder / 'snapshot.dump')
        shutil.copytree(folder / 'snapshot', folder / 'restored')
        env.update(DB_NAME='restored', PRIVATE_MEDIA_ROOT=str(folder / 'restored'))
        manage('migrate', '--check')
        manage('shell', '-c', verify)
        assert hashes(folder / 'media') == hashes(folder / 'restored')
        print('Restart, restore, draft relations and five media checksums passed.')
    finally:
        pg('pg_ctl', '-D', data, '-m', 'fast', '-w', 'stop')


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(prefix='portfolio-recovery-') as temp:
        rehearse(Path(temp))
