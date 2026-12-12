from django.contrib import messages
from django.db import IntegrityError, transaction
from django.db.models import Max, Q
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.utils import timezone
from django.views.decorators.http import require_GET, require_http_methods, require_POST

from .forms import CategoryForm, ProjectForm, SkillForm, TechnologyForm
from .models import Owner, ProjectSlug, Skill, State, Technology

FORMS = {'projects': ProjectForm, 'skills': SkillForm, 'technologies': TechnologyForm,
         'categories': CategoryForm}


def records(kind):
    if kind not in FORMS:
        raise Http404
    items = FORMS[kind]._meta.model.objects.all()
    if kind == 'projects':
        return items.select_related('artwork').prefetch_related('technologies')
    if kind == 'skills':
        return items.select_related('technology__category', 'technology__artwork', 'artwork').order_by(
            'technology__category__position', 'technology__category_id', 'position', 'pk')
    if kind == 'technologies':
        return items.select_related('category', 'artwork')
    return items


def serialize_write():
    # The sole owner's concurrent tabs share this short transaction lock.
    Owner.objects.select_for_update().get(pk=1)


@require_GET
def dashboard(request, kind='projects'):
    items = records(kind)
    state = request.GET.get('state', '')
    query = request.GET.get('q', '').strip()
    if state:
        items = items.filter(state=state)
    if query:
        criteria = Q(technology__name__icontains=query) if kind == 'skills' else Q(name__icontains=query)
        if kind == 'projects':
            criteria |= Q(technologies__name__icontains=query)
        items = items.filter(criteria).distinct()
    return render(request, 'dashboard.html', {
        'items': items, 'kind': kind, 'query': query, 'state': state, 'states': State.choices,
        'singular': FORMS[kind]._meta.model._meta.verbose_name,
    })


@require_http_methods(['GET', 'POST'])
@transaction.atomic
def edit(request, kind, pk=None):
    if request.method == 'POST':
        serialize_write()
    items = records(kind)
    obj = get_object_or_404(items, pk=pk) if pk else None
    saved_state = obj.state if obj else State.DRAFT
    initial = {} if obj else {'position': (items.aggregate(last=Max('position'))['last'] or 0) + 1}
    form = FORMS[kind](request.POST if request.method == 'POST' else None, instance=obj,
                       initial=initial)
    if form.is_bound and form.is_valid():
        try:
            with transaction.atomic():
                saved = form.save()
                if kind == 'projects':
                    alias, _ = ProjectSlug.objects.get_or_create(slug=saved.slug, defaults={'project': saved})
                    if alias.project_id != saved.pk:
                        raise IntegrityError
        except IntegrityError:
            form.add_error(None, 'A record with that name or slug already exists.')
        else:
            if kind == 'technologies' and request.GET.get('inline'):
                return render(request, 'added.html', {'tech': saved})
            messages.success(request, f'{saved} saved · {saved.get_state_display()}')
            return redirect('edit', kind=kind, pk=saved.pk)
    if obj:
        obj.state = saved_state
    return render(request, 'edit.html', {'form': form, 'item': obj, 'kind': kind,
                                         'singular': form._meta.model._meta.verbose_name})


@require_POST
@transaction.atomic
def move(request, kind, pk):
    serialize_write()
    items = records(kind)
    obj = get_object_or_404(items, pk=pk)
    if kind == 'skills':
        items = items.filter(technology__category=obj.technology.category)
    ordered = list(items)
    index = ordered.index(obj)
    if request.POST.get('target'):
        target = get_object_or_404(items, pk=request.POST['target']) if request.POST['target'].isdigit() else None
        if not target:
            raise Http404
        destination = ordered.index(target)
    else:
        destination = index + {'up': -1, 'down': 1}.get(request.POST.get('direction'), 0)
    if 0 <= destination < len(ordered) and index != destination:
        ordered.insert(destination, ordered.pop(index))
        stamp = timezone.now()
        for position, item in enumerate(ordered, start=1):
            item.position, item.updated = position, stamp
        items.model.objects.bulk_update(ordered, ['position', 'updated'])
    return redirect('dashboard', kind=kind)


@require_http_methods(['GET', 'POST'])
@transaction.atomic
def archive(request, kind, pk):
    if request.method == 'POST':
        serialize_write()
    obj = get_object_or_404(records(kind), pk=pk)
    if request.method == 'POST' and request.POST.get('confirm') == str(pk):
        if isinstance(obj, Technology) and obj.project_set.filter(state=State.PUBLIC).exists():
            messages.error(request, 'Remove this technology from published projects first.')
        elif request.POST.get('version') != obj.updated.isoformat():
            messages.error(request, 'Record changed. Review it before archiving.')
        else:
            obj.state = State.ARCHIVED
            obj.save(update_fields=['state', 'updated'])
            messages.success(request, 'Archived. The record and shared media are preserved.')
        return redirect('dashboard', kind=kind)
    return render(request, 'archive.html', {'kind': kind, 'item': obj})


def picture(item, alt):
    if item:
        return {'url': reverse('image', args=[item.pk]), 'alt': alt,
                'width': item.width, 'height': item.height}


def project_data(obj):
    return dict(name=obj.name, slug=obj.slug, highlight=obj.highlight,
                technologies=[x.name for x in obj.technologies.all()],
                illustration=picture(obj.artwork, obj.alt), summary=obj.description,
                problem=obj.problem, implementation=obj.implementation, decision=obj.decisions,
                architecture=obj.architecture, features=obj.features.splitlines(),
                gallery=[picture(x, f'{obj.name} screenshot {i}') for i, x in enumerate(obj.gallery.all(), 1)],
                githubUrl=obj.github, demoUrl=obj.demo)


def skill_data(obj):
    tech = obj.technology if isinstance(obj, Skill) else obj
    return {'name': tech.category.name, 'items': [dict(
        name=tech.name, slug=tech.slug, description=obj.description or tech.description,
        notes=getattr(obj, 'notes', ''), code=getattr(obj, 'code', ''),
        illustration=picture(obj.artwork, obj.alt) or picture(tech.artwork, tech.alt))]}


@require_GET
def preview(request, kind, pk):
    if kind not in ('projects', 'skills', 'technologies'):
        raise Http404
    item = get_object_or_404(records(kind), pk=pk)
    content = project_data(item) if kind == 'projects' else skill_data(item)
    return render(request, 'preview.html', {'content': content, 'item': item, 'kind': kind})
