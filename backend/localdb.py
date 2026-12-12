"""Manage a dedicated, loopback-only development cluster. Never targets a system service."""
import argparse
import os
from pathlib import Path
import secrets
import shutil
import subprocess

import psycopg
from psycopg import sql

home = Path(os.environ.get('LOCALAPPDATA', Path.home())) / 'RhutikPortfolio'
data = home / 'postgres'
config = home / 'development.env'
admin_file = home / 'cluster-password'
port = 55438
bin_dir = Path(os.getenv('PG_BIN') or Path(os.getenv('ProgramFiles', '')) / 'PostgreSQL' / '18' / 'bin')


def run(tool, *args, check=True):
    exe = bin_dir / (tool + '.exe')
    path = str(exe) if exe.exists() else shutil.which(tool)
    if not path:
        raise SystemExit('Set PG_BIN to the PostgreSQL bin directory.')
    return subprocess.run([path, *args], check=check).returncode


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['start', 'stop', 'setup'])
    action = parser.parse_args().action
    home.mkdir(mode=0o700, parents=True, exist_ok=True)
    if action == 'setup' and not (data / 'PG_VERSION').exists():
        if config.exists() or data.exists():
            raise SystemExit('Existing development files found. Inspect before initializing.')
        if not admin_file.exists():
            with admin_file.open('x') as stream:
                stream.write(secrets.token_urlsafe(42))
        run('initdb', '-D', data, '-U', 'portfolio_cluster', '-E', 'UTF8',
            '--locale=C', '--auth=scram-sha-256', '--pwfile', admin_file)
        with (data / 'postgresql.conf').open('a') as stream:
            stream.write(f"\nlisten_addresses = '127.0.0.1'\nport = {port}\n")
    if not (data / 'PG_VERSION').exists():
        raise SystemExit('Run localdb.py setup first.')
    running = run('pg_ctl', '-D', data, 'status', check=False) == 0
    if action == 'stop':
        if running:
            run('pg_ctl', '-D', data, '-m', 'fast', '-w', 'stop')
        return
    if not running:
        run('pg_ctl', '-D', data, '-l', home / 'postgres.log', '-w', 'start')
    if action != 'setup':
        return
    with psycopg.connect(host='127.0.0.1', port=port, dbname='postgres',
                         user='portfolio_cluster', password=admin_file.read_text(),
                         autocommit=True) as conn:
        if Path(conn.execute('SHOW data_directory').fetchone()[0]).resolve() != data.resolve():
            raise SystemExit('Unexpected cluster.')
        if not config.exists():
            password = secrets.token_urlsafe(42)
            conn.execute(sql.SQL('CREATE ROLE portfolio LOGIN PASSWORD {}').format(sql.Literal(password)))
            with config.open('x') as stream:
                stream.write(f'DJANGO_SECRET_KEY={secrets.token_urlsafe(64)}\n'
                             f'DB_PASSWORD={password}\nDB_PORT={port}\n')
        for name in ['portfolio', 'test_portfolio']:
            if not conn.execute('SELECT 1 FROM pg_database WHERE datname=%s', (name,)).fetchone():
                conn.execute(sql.SQL('CREATE DATABASE {} OWNER portfolio').format(sql.Identifier(name)))
    print('Development and isolated test databases are ready.')


if __name__ == '__main__':
    main()
