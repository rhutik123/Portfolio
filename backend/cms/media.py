from io import BytesIO
from pathlib import PurePath
import logging
import uuid
import warnings

from django.conf import settings
from django.core.cache import cache
from django.core.files.base import ContentFile
from django.core.exceptions import ValidationError
from django.http import FileResponse, HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, render
from django.urls import reverse
from django.views.decorators.http import require_GET, require_POST
from PIL import Image, ImageOps

from .models import Media

FORMATS = {'JPEG': 'jpg', 'PNG': 'png', 'WEBP': 'webp', 'AVIF': 'avif'}
logger = logging.getLogger(__name__)


def ingest(upload):
    if not 0 < upload.size <= settings.MAX_IMAGE_BYTES:
        raise ValidationError('Select a nonempty image up to 10 MiB.')
    try:
        with warnings.catch_warnings():
            warnings.simplefilter('error', Image.DecompressionBombWarning)
            with Image.open(upload, formats=list(set(Image.registered_extensions().values()) & FORMATS.keys())) as source:
                fmt = source.format
                if source.width * source.height > settings.MAX_IMAGE_PIXELS or max(source.size) > 12000:
                    raise ValidationError('Choose an image up to 24 megapixels and 12,000 pixels per side.')
                if getattr(source, 'is_animated', False):
                    raise ValidationError('Use a still illustration.')
                source.load()
                image = ImageOps.exif_transpose(source)
                image = image.convert('RGBA' if image.has_transparency_data else 'RGB')
                image.info.clear()
                output = BytesIO()
                image.save(output, format=fmt, quality=94)
    except (Image.DecompressionBombError, Image.DecompressionBombWarning, ValueError,
            OSError, SyntaxError, KeyError, OverflowError):
        raise ValidationError('Choose a valid PNG, JPEG, WebP or supported AVIF image.')
    if output.tell() > settings.MAX_IMAGE_BYTES:
        raise ValidationError('Encoded image exceeds 10 MiB. Reduce its dimensions.')
    media = Media(original=PurePath(upload.name).name[:255], mime=Image.MIME[fmt],
                  size=output.tell(), width=image.width, height=image.height)
    key = f'illustrations/{uuid.uuid4().hex}.{FORMATS[fmt]}'
    media.file.save(key, ContentFile(output.getvalue()), save=False)
    try:
        media.save(force_insert=True)
    except Exception:
        media.file.delete(save=False)
        raise
    return media


@require_POST
def upload(request):
    if set(request.FILES) != {'image'} or len(request.FILES.getlist('image')) != 1:
        return JsonResponse({'error': 'Choose one image.'}, status=400)
    try:
        item = ingest(request.FILES['image'])
    except ValidationError as exc:
        return JsonResponse({'error': exc.messages[0]}, status=400)
    except Exception:
        logger.exception('Unable to store private artwork')
        return JsonResponse({'error': 'Upload storage unavailable. Retry later.'}, status=503)
    return JsonResponse({'id': str(item.pk), 'label': str(item),
                         'url': reverse('image', args=[item.pk]), 'warning':
                         'Small for the archive frame.' if item.width < 880 or item.height < 587 else ''},
                        status=201)


@require_GET
def image(request, pk):
    return image_response(request, get_object_or_404(Media, pk=pk))


def image_response(request, item):
    width = request.GET.get('width')
    try:
        if width in ('480', '960') and int(width) < item.width:
            # Authorization above runs even for a warm thumbnail cache.
            key = f'portfolio-thumb-{item.pk}-{width}'
            encoded = cache.get(key)
            if encoded is None:
                with item.file.open('rb') as stream, Image.open(stream) as image:
                    image.thumbnail((int(width), item.height), Image.Resampling.LANCZOS)
                    buf = BytesIO()
                    image.save(buf, 'WEBP', quality=90)
                    encoded = buf.getvalue()
                cache.set(key, encoded, 300)
            return HttpResponse(encoded, content_type='image/webp')
        return FileResponse(item.file.open('rb'), content_type=item.mime, filename=str(item.pk))
    except (FileNotFoundError, OSError, ValueError):
        return HttpResponse(status=404)


@require_GET
def library(request):
    items = Media.objects.prefetch_related('project_set', 'technology_set', 'skill_set__technology', 'galleries')
    return render(request, 'library.html', {'items': items})
