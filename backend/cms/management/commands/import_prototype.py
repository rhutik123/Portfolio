"""Explicit one-time transfer of the repository's prototype into the owner editor."""
import json
from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify
from cms.media import ingest
from cms.models import Category, Project, ProjectSlug, Skill, State, Technology


class Command(BaseCommand):
    help = 'Import original portfolio records into an empty catalog as drafts.'

    def handle(self, **options):
        state = State.DRAFT
        folder = settings.BASE_DIR / 'prototype'
        records = json.loads((folder / 'records.json').read_text(encoding='utf-8'))
        written = []

        def store(name):
            with (folder / name).open('rb') as stream:
                item = ingest(File(stream, name=name))
            written.append(item.file)
            return item

        try:
            with transaction.atomic():
                if Technology.objects.exists() or Project.objects.exists():
                    raise CommandError('Catalog already contains records. No changes made.')
                catalog = {}
                for category_name, names in records['groups']:
                    category = Category.objects.get(slug=slugify(category_name))
                    for position, name in enumerate(names, 1):
                        slug = slugify(name)
                        example = records['examples'].get(slug.removeprefix('local-'), {})
                        tech = Technology.objects.create(name=name, slug=slug, category=category,
                                                         position=len(catalog)+1, state=state)
                        catalog[name] = tech
                        Skill.objects.create(technology=tech, state=state, position=position,
                                             notes=example.get('detail', ''), code=example.get('code', ''))
                catalog['Streamlit'] = Technology.objects.create(
                    name='Streamlit', slug='streamlit', category=Category.objects.get(slug='web-development'),
                    position=len(catalog)+1, state=state, placement='credits')
                for position, row in enumerate(records['projects'], 1):
                    obj = Project(name=row['name'], slug=row['slug'], highlight=row['intro'],
                                  description=row['summary'], problem=row['problem'], alt=row['alt'],
                                  implementation=row['implementation'], decisions=row['decision'],
                                  architecture=row['architecture'], artwork=store(row['art'] + '.webp'),
                                  github='https://github.com/rhutik123/' + row['repo'],
                                  position=position, state=state)
                    obj.full_clean()
                    obj.save()
                    ProjectSlug.objects.create(slug=obj.slug, project=obj)
                    names = row['stack'].replace('TensorFlow/Keras', 'TensorFlow · Keras').split(' · ')
                    obj.technologies.set([catalog[name] for name in names])
                    if row.get('samples'):
                        obj.gallery.add(store(row['samples']))
                    obj.gallery.add(store(row['capture'] + '.jpg'))
        except Exception:
            for file in written:
                file.delete(save=False)
            raise
        self.stdout.write(f'Imported {Project.objects.count()} projects and {Skill.objects.count()} skills as {state}.')
