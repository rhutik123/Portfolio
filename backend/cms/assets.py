"""Only the fixed editor and shared public preview resources are served here."""
from pathlib import Path
from django.conf import settings
from django.http import FileResponse, Http404
from django.views.decorators.http import require_GET

ROOT = settings.BASE_DIR.parent
ASSETS = {name: ROOT / 'src' / name for name in (
    'tokens.css', 'style.css', 'collections.css', 'renderers.js')}
ASSETS.update({name: Path(__file__).parent / 'assets' / name for name in (
    'owner.css', 'editor.js', 'preview.js', 'fonts.css')})
for font, weight in [('barlow-condensed', 800), ('ibm-plex-mono', 500), ('dm-sans', 400), ('dm-sans', 600)]:
    name = f'{font}-latin-{weight}-normal.woff2'
    ASSETS[name] = ROOT / 'node_modules' / '@fontsource' / font / 'files' / name


@require_GET
def asset(request, name):
    if name not in ASSETS or not ASSETS[name].is_file():
        raise Http404
    mime = {'js': 'text/javascript', 'css': 'text/css', 'woff2': 'font/woff2'}
    return FileResponse(ASSETS[name].open('rb'), content_type=mime[name.split('.')[-1]])
