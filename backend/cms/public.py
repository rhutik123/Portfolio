"""The public site never depends on editor authentication or private querysets."""
import json
from io import BytesIO

from django.conf import settings
from django.core.cache import cache
from django.db.models import Prefetch, Q
from django.http import FileResponse, Http404, HttpResponse, JsonResponse
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_safe
from django.views.static import serve
from PIL import Image

from .models import Media, Project, Skill, State, Technology
from .presenters import project_data, skill_data

DIST = settings.BASE_DIR.parent / 'dist'
PUBLIC = State.PUBLIC


def visible_projects():
    return Project.objects.filter(state=PUBLIC).select_related('artwork').prefetch_related(
        Prefetch('technologies', queryset=Technology.objects.filter(state=PUBLIC)))


def visible_skills():
    return Skill.objects.filter(state=PUBLIC, technology__state=PUBLIC,
                                technology__category__state=PUBLIC)


@require_safe
@never_cache
def home(request):
    index = DIST / 'index.html'
    if not index.is_file():
        return HttpResponse('Frontend build missing. Run npm run build.', status=503)
    return FileResponse(index.open('rb'), content_type='text/html; charset=utf-8')


@require_safe
def static_asset(request, path):
    # Restrict this fallback to the built assets directory, including on Windows.
    if not path or path.replace('\\', '/').split('/')[0].lower() == 'projects':
        raise Http404
    return serve(request, path, document_root=DIST / 'assets')


@require_safe
@never_cache
def archive(request):
    return JsonResponse([project_data(p, public=True, listing=True)
                         for p in visible_projects()], safe=False)


@require_safe
@never_cache
def stack(request):
    rows = visible_skills().select_related(
        'artwork', 'technology__artwork', 'technology__category').order_by(
            'technology__category__position', 'technology__category_id', 'position', 'pk')
    groups = {}
    for row in rows:
        category = row.technology.category
        group = groups.setdefault(category.pk, {'name': category.name, 'slug': category.slug, 'items': []})
        group['items'].extend(skill_data(row, public=True)['items'])
    return JsonResponse(list(groups.values()), safe=False)


@require_safe
@never_cache
def detail(request, slug, api=False):
    obj = visible_projects().prefetch_related('gallery').filter(
        Q(slug=slug) | Q(projectslug__slug=slug)).distinct().first()
    if obj and obj.slug != slug:
        return redirect('project-json' if api else 'project', slug=obj.slug)
    data = project_data(obj, public=True) if obj else None
    status = 200 if obj else 404
    if api:
        return JsonResponse(data or {'error': 'Project unavailable'}, status=status)
    manifest = DIST / '.vite' / 'manifest.json'
    if not manifest.exists():
        return HttpResponse('Frontend build missing. Run npm run build.', status=503)
    entry = json.loads(manifest.read_text(encoding='utf-8'))['index.html']
    return render(request, 'project.html', {
        'project': data, 'entry': entry,
        'canonical': request.build_absolute_uri(reverse('project', args=[slug])),
        'share_image': request.build_absolute_uri(data['illustration']['url']) if data else '',
    }, status=status)


def referenced(pk):
    # Check effective artwork, not every image attached to a visible technology.
    if visible_projects().filter(Q(artwork_id=pk) | Q(gallery__pk=pk)).exists():
        return True
    return visible_skills().filter(
        Q(artwork_id=pk) | Q(artwork__isnull=True, technology__artwork_id=pk)).exists()


@require_safe
@never_cache
def public_image(request, pk):
    if not referenced(pk):
        return HttpResponse(status=404)
    item = Media.objects.filter(pk=pk).first()
    if not item:
        return HttpResponse(status=404)
    width = request.GET.get('width')
    try:
        if width in ('480', '960') and int(width) < item.width:
            # Authorization above runs even for a warm thumbnail cache.
            key = f'portfolio-thumb-{pk}-{width}'
            encoded = cache.get(key)
            if encoded is None:
                with item.file.open('rb') as stream, Image.open(stream) as image:
                    image.thumbnail((int(width), item.height), Image.Resampling.LANCZOS)
                    buf = BytesIO()
                    image.save(buf, 'WEBP', quality=90)
                    encoded = buf.getvalue()
                cache.set(key, encoded, 300)
            return HttpResponse(encoded, content_type='image/webp')
        return FileResponse(item.file.open('rb'), content_type=item.mime, filename=str(pk))
    except (FileNotFoundError, OSError, ValueError):
        return HttpResponse(status=404)
