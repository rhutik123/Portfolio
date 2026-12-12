"""Shared JSON shapes for owner previews and publication-filtered public views."""
from django.urls import reverse
from .models import Skill


def picture(item, alt, public=False):
    if not item:
        return None
    url = reverse('public-image' if public else 'image', args=[item.pk])
    result = {'url': url, 'alt': alt, 'width': item.width, 'height': item.height}
    if public and item.width > 480:
        sources = [f'{url}?width={w} {w}w' for w in (480, 960) if w < item.width]
        result['srcset'] = ', '.join(sources + [f'{url} {item.width}w'])
    return result


def project_data(obj, *, public=False, listing=False):
    result = dict(name=obj.name, slug=obj.slug, highlight=obj.highlight,
                  technologies=[x.name for x in obj.technologies.all()],
                  illustration=picture(obj.artwork, obj.alt, public))
    if not listing:
        result.update(summary=obj.description, problem=obj.problem, implementation=obj.implementation,
                      decision=obj.decisions, architecture=obj.architecture,
                      features=[x.strip() for x in obj.features.splitlines() if x.strip()],
                      gallery=[picture(x, f'{obj.name} screenshot {i}', public)
                               for i, x in enumerate(sorted(obj.gallery.all(), key=lambda m: (m.uploaded, m.pk)), 1)],
                      githubUrl=obj.github, demoUrl=obj.demo)
    if public and not listing:
        result.update(title=obj.seo_title or f'{obj.name} — Rhutik Bhoir',
                      description=obj.seo_description or obj.highlight)
    return result


def skill_data(obj, *, public=False):
    tech = obj.technology if isinstance(obj, Skill) else obj
    return {'name': tech.category.name, 'items': [dict(
        name=tech.name, slug=tech.slug, description=obj.description or tech.description,
        notes=getattr(obj, 'notes', ''), code=getattr(obj, 'code', ''),
        illustration=picture(obj.artwork, obj.alt, public) or picture(tech.artwork, tech.alt, public))]}
