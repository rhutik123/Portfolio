from io import BytesIO
import tempfile
import subprocess

from django.conf import settings
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import LiveServerTestCase, TestCase, override_settings
from django.utils.text import slugify
from PIL import Image

from .media import ingest
from .models import Category, Media, Project, ProjectSlug, Skill, State, Technology


class PublicationTests(TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.enterContext(override_settings(MEDIA_ROOT=temp.name, STORAGES={
            'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
            'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'}}))
        self.category, _ = Category.objects.get_or_create(slug='programming-languages', defaults={
            'name':'Programming Languages', 'state':State.PUBLIC})
        self.category.state = State.PUBLIC
        self.category.save()

    def art(self):
        stream = BytesIO()
        Image.new('RGB', (1000, 600), 'green').save(stream, 'PNG')
        return ingest(SimpleUploadedFile('private-name.png', stream.getvalue()))

    def project(self, slug, **extra):
        return Project.objects.create(name=slug, slug=slug, highlight='highlight',
                                      artwork=self.art(), alt='art', **extra)

    def test_import_and_publication(self):
        for name in ['Web Development', 'Databases', 'Systems and Development Tools', 'Data and Machine Learning']:
            Category.objects.get_or_create(slug=slugify(name), defaults={'name':name,'state':State.PUBLIC})
        call_command('import_prototype')
        self.assertEqual(Project.objects.count(), 2)
        self.assertEqual(Media.objects.count(), 5)
        self.assertEqual(self.client.get('/api/projects').json(), [])
        self.assertEqual(self.client.get('/api/skills').json(), [])
        with self.assertRaises(CommandError):
            call_command('import_prototype')
        Technology.objects.update(state=State.PUBLIC)
        Project.objects.update(state=State.PUBLIC)
        Skill.objects.update(state=State.PUBLIC)
        self.assertEqual(len(self.client.get('/api/skills').json()), 5)
        self.assertEqual(len(self.client.get('/api/projects').json()), 2)
        self.assertEqual(len(self.client.get('/api/projects/signavision-ai').json()['gallery']), 2)

    def test_detail_alias_seo_and_public_revocation(self):
        obj = self.project('one', seo_title='A & B', seo_description='Project details', description='Overview')
        ProjectSlug.objects.create(slug='old', project=obj)
        image = f'/media/{obj.artwork_id}'
        gallery = self.art()
        obj.gallery.add(gallery)
        urls = ['/projects/one', '/projects/old', '/api/projects/one', '/api/projects/old',
                image, image+'?width=480', f'/media/{gallery.pk}']
        for state in (State.DRAFT, State.PUBLIC, State.DRAFT, State.PUBLIC, State.ARCHIVED):
            obj.state = state
            obj.save()
            if state != State.PUBLIC:
                for url in urls:
                    response = self.client.get(url)
                    self.assertEqual(response.status_code, 404, url)
                    self.assertIn('no-store', response['Cache-Control'])
                    self.assertNotContains(response, 'Project details', status_code=404)
                continue
            self.assertRedirects(self.client.get('/projects/old'), '/projects/one', status_code=302)
            page = self.client.get('/projects/one')
            self.assertContains(page, '<title>A &amp; B</title>')
            self.assertContains(page, 'property="og:description" content="Project details"')
            self.assertContains(page, 'rel="canonical"')
            self.assertNotContains(page, 'private-name.png')
            self.assertNotContains(page, '/owner/')
            self.assertContains(page, 'Overview')
            self.assertEqual(self.client.get(image)['Content-Type'], 'image/png')
            thumb = self.client.get(image+'?width=480')
            self.assertEqual(Image.open(BytesIO(thumb.content)).size, (480, 288))
            self.assertEqual(self.client.get(f'/media/{gallery.pk}').status_code, 200)
        self.assertEqual(self.client.get('/assets/projects/forge.webp').status_code, 404)
        self.assertEqual(self.client.get('/backend/prototype/forge.webp').status_code, 404)

    def test_shared_media_and_stack_visibility(self):
        original, replacement = self.art(), self.art()
        tech = Technology.objects.create(category=self.category, name='Python', slug='python',
                                         state=State.PUBLIC, artwork=original, alt='Icon')
        skill = Skill.objects.create(technology=tech, state=State.PUBLIC, description='Example')
        url = f'/media/{original.pk}'
        with self.assertNumQueries(1):
            group = self.client.get('/api/skills').json()[0]
        self.assertEqual(group['items'][0]['illustration']['url'], url)
        skill.artwork = replacement
        skill.save()
        self.assertEqual(self.client.get(url).status_code, 404)
        project = self.project('shared', state=State.PUBLIC)
        project.technologies.add(tech)
        project.gallery.add(replacement)
        for record in [self.category, tech, skill]:
            record.state = State.DRAFT
            record.save()
            self.assertEqual(self.client.get('/api/skills').json(), [])
            self.assertEqual(self.client.get(f'/media/{replacement.pk}').status_code, 200)
            if record == tech:
                self.assertEqual(self.client.get('/api/projects').json()[0]['technologies'], [])
            record.state = State.PUBLIC
            record.save()
        project.delete()
        skill.delete()
        self.assertEqual(self.client.get(f'/media/{replacement.pk}').status_code, 404)

    def test_order_counts_and_contract(self):
        self.project('unpublished')
        media = self.art()
        Project.objects.bulk_create([
            Project(name=str(i), slug=f'p-{i}', state=State.PUBLIC, position=100-i,
                    highlight='Test', artwork=media, alt='Test') for i in range(100)])
        with self.assertNumQueries(2):
            response = self.client.get('/api/projects')
        rows = response.json()
        self.assertEqual([x['name'] for x in rows], [str(i) for i in reversed(range(100))])
        self.assertEqual(set(rows[0]), {'name','slug','highlight','illustration','technologies'})
        self.assertIn('no-store', response['Cache-Control'])
        self.assertNotContains(response, 'unpublished')


class PublicBrowserTests(LiveServerTestCase):
    def test_browser(self):
        for name in ['Programming Languages', 'Web Development', 'Databases',
                     'Systems and Development Tools', 'Data and Machine Learning']:
            Category.objects.get_or_create(slug=slugify(name), defaults={'name':name,'state':State.PUBLIC})
        with tempfile.TemporaryDirectory() as temp, self.settings(
            MEDIA_ROOT=temp, STORAGES={
                'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
                'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'}}):
            call_command('import_prototype')
            Technology.objects.update(state=State.PUBLIC)
            Project.objects.update(state=State.PUBLIC)
            Skill.objects.update(state=State.PUBLIC)
            subprocess.run(['node', 'tests/frontend.js', self.live_server_url],
                           check=True, timeout=120, cwd=settings.BASE_DIR.parent)

    def test_editor_and_case_study(self):
        from .tests import make_owner
        _, password = make_owner()
        for name in ['Programming Languages', 'Web Development', 'Databases',
                     'Systems and Development Tools', 'Data and Machine Learning']:
            Category.objects.get_or_create(slug=slugify(name), defaults={'name': name, 'state': State.PUBLIC})
        with tempfile.TemporaryDirectory() as temp, self.settings(
            MEDIA_ROOT=temp, STORAGES={
                'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
                'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'}}):
            call_command('import_prototype')
            Technology.objects.exclude(name__in=['TensorFlow','Keras','Streamlit','Local inference']).update(state=State.PUBLIC)
            Skill.objects.filter(technology__state=State.PUBLIC).update(state=State.PUBLIC)
            subprocess.run(['node', 'tests/refinement.js', self.live_server_url], input=password,
                           text=True, check=True, timeout=100, cwd=settings.BASE_DIR.parent)
            self.assertEqual(Project.objects.count(), 2)
            self.assertEqual(Project.objects.get(slug='signavision-ai').state, State.DRAFT)
