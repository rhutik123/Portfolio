import secrets
import subprocess
import tempfile
from io import BytesIO
from unittest.mock import patch
from pathlib import Path

from django.conf import settings
from django.core.management import call_command
from django.core.files.uploadedfile import SimpleUploadedFile
from django.db import IntegrityError, transaction
from django.db.models.deletion import ProtectedError
from django.test import Client, LiveServerTestCase, TestCase, override_settings
from PIL import Image

from .models import Category, Media, Owner, Project, ProjectSlug, Skill, State, Technology


def make_owner():
    owner = Owner()
    password = secrets.token_urlsafe(30)
    owner.set_password(password)
    owner.save()
    return owner, password


def illustration(name='print.png', fmt='PNG'):
    stream = BytesIO()
    Image.new('RGB', (64, 48), 'green').save(stream, fmt)
    return SimpleUploadedFile(name, stream.getvalue(), content_type='image/png')


class EditorTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.owner, cls.password = make_owner()
        cls.category = Category.objects.get_or_create(
            slug='programming-languages', defaults={'name': 'Programming Languages', 'state': State.PUBLIC})[0]
        cls.tech = Technology.objects.create(name='Python', slug='python', category=cls.category,
                                             state=State.PUBLIC)

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.enterContext(override_settings(MEDIA_ROOT=temp.name, STORAGES={
            'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
            'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'}}))
        self.client.force_login(self.owner)

    def upload(self):
        response = self.client.post('/owner/media/upload/', {'image': illustration()})
        self.assertEqual(response.status_code, 201, response.content[:150])
        return Media.objects.get(pk=response.json()['id'])

    def project(self, **extra):
        data = dict(name='DataForge', slug='dataforge', highlight='Linked records', position=1,
                    technologies=[self.tech.pk], artwork=self.upload().pk, alt='Machine', action='publish')
        data.update(extra)
        return data

    def write(self, path, data):
        result = self.client.post(path, data)
        if result.status_code == 200:
            self.fail(str(result.context['form'].errors))
        self.assertEqual(result.status_code, 302)

    def test_single_owner_and_no_registration(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            Owner.objects.create(pk=2, username='other')
        self.assertEqual(Owner.objects.count(), 1)
        self.assertNotEqual(self.password, self.owner.password)
        for url in ['/signup/', '/register/', '/owner/register/', '/accounts/signup/']:
            self.assertEqual(self.client.get(url).status_code, 404)

    def test_first_launch_and_password_recovery(self):
        self.owner.set_unusable_password()
        self.owner.save()
        for mode in ['--initialize', None]:
            secret = secrets.token_urlsafe(32)
            with patch('cms.management.commands.owner.getpass', return_value=secret):
                call_command('owner', *([mode] if mode else []))
            self.owner.refresh_from_db()
            self.assertTrue(self.owner.check_password(secret))
            self.assertEqual(Owner.objects.count(), 1)
            with patch('cms.management.commands.owner.getpass') as prompt:
                call_command('owner', '--initialize')
                prompt.assert_not_called()

    def test_login_csrf_and_logout(self):
        c = Client(enforce_csrf_checks=True)
        credentials = {'username': 'owner', 'password': self.password}
        self.assertEqual(c.post('/owner/login/', credentials).status_code, 403)
        c.get('/owner/login/')
        credentials['csrfmiddlewaretoken'] = c.cookies['csrftoken'].value
        self.assertEqual(c.post('/owner/login/', credentials).status_code, 302)
        self.assertEqual(c.get('/owner/projects/').status_code, 200)
        self.assertEqual(c.post('/owner/projects/new/', {}).status_code, 403)
        self.assertEqual(c.get('/owner/logout/').status_code, 405)
        self.assertEqual(c.post('/owner/logout/', {'csrfmiddlewaretoken': c.cookies['csrftoken'].value}).status_code, 302)
        self.assertRedirects(c.get('/owner/'), '/owner/login/')

    def test_expired_editor(self):
        session = self.client.session
        session.set_expiry(-1)
        session.save()
        path = '/owner/projects/new/'
        self.assertContains(self.client.post(path, {}), 'Your changes were not saved', status_code=403)
        response = self.client.post('/owner/media/upload/', {}, HTTP_X_REQUESTED_WITH='XMLHttpRequest')
        self.assertEqual(response.status_code, 403)
        self.assertIn('Sign in again', response.json()['error'])
        self.assertFalse(Project.objects.exists())

    @override_settings(SESSION_COOKIE_SECURE=True, CSRF_COOKIE_SECURE=True, SECURE_SSL_REDIRECT=True)
    def test_https_editor(self):
        c = Client()
        self.assertEqual(c.get('/owner/').status_code, 301)
        response = c.post('/owner/login/', {'username': 'owner', 'password': self.password}, secure=True)
        self.assertEqual(response.status_code, 302)
        for key in (settings.SESSION_COOKIE_NAME, settings.CSRF_COOKIE_NAME):
            cookie = response.cookies[key]
            self.assertTrue(cookie['secure'] and cookie['httponly'])
            self.assertEqual(cookie['samesite'], 'Strict')
        self.assertIn('no-store', response['Cache-Control'])
        self.assertIn("frame-ancestors 'none'", response['Content-Security-Policy'])

    def test_login_limit(self):
        c = Client()
        for _ in range(5):
            self.assertEqual(c.post('/owner/login/', {}).status_code, 200)
        self.assertEqual(c.post('/owner/login/', {}).status_code, 429)

    def test_private_routes(self):
        item = self.upload()
        c = Client()
        for path in ['projects/', 'projects/new/', 'projects/1/', 'skills/', 'categories/',
                     'technologies/', 'projects/1/preview/', 'media/', f'media/{item.pk}/']:
            self.assertRedirects(c.get('/owner/' + path), '/owner/login/')
        for path in ['projects/new/', 'projects/1/', 'projects/1/move/', 'projects/1/archive/',
                     'media/upload/', 'skills/new/', 'technologies/new/']:
            self.assertEqual(c.post('/owner/' + path).status_code, 403)
        self.assertEqual(c.get('/' + item.file.name).status_code, 404)

    def test_media_validation_and_private_library(self):
        item = self.upload()
        self.assertEqual((item.width, item.height, item.mime), (64, 48, 'image/png'))
        self.assertNotIn('print.png', item.file.name)
        self.assertTrue(item.file.storage.exists(item.file.name))
        self.assertContains(self.client.get('/owner/media/'), 'print.png')
        self.assertEqual(self.client.post('/owner/media/upload/', {
            'image': SimpleUploadedFile('bad.png', b'invalid', content_type='image/png')}).status_code, 400)
        for fmt in ['JPEG', 'WEBP', 'AVIF']:
            if fmt not in Image.SAVE:
                continue
            result = self.client.post('/owner/media/upload/', {'image': illustration('wrong.png', fmt)})
            self.assertEqual(result.status_code, 201)
            self.assertEqual(Media.objects.get(pk=result.json()['id']).mime, Image.MIME[fmt])
        for limits in [{'MAX_IMAGE_BYTES': 1}, {'MAX_IMAGE_PIXELS': 2}]:
            with self.settings(**limits):
                self.assertEqual(self.client.post('/owner/media/upload/', {'image': illustration()}).status_code, 400)

    def test_draft_preview_publication_replacement_archive(self):
        path = '/owner/projects/'
        self.write(path + 'new/', {'name': 'Sample', 'position': 1})
        item = Project.objects.get()
        url = f'{path}{item.pk}/'
        response = self.client.get(url + 'preview/')
        self.assertContains(response, 'Sample')
        self.assertIn('no-store', response['Cache-Control'])
        item.refresh_from_db()
        self.assertEqual(item.state, State.DRAFT)
        data = self.project(version=item.updated.isoformat(), description='Overview')
        self.write(url, data)
        item.refresh_from_db()
        self.assertEqual(item.state, State.PUBLIC)
        self.assertEqual(item.technologies.get(), self.tech)
        self.assertEqual(ProjectSlug.objects.count(), 2)
        self.assertContains(self.client.get(path + '?q=Python&state=published'), 'DataForge')
        old = item.artwork
        data.update(name='Changed', artwork=self.upload().pk, version=item.updated.isoformat())
        self.write(url, data)
        self.assertTrue(old.file.storage.exists(old.file.name))
        item.refresh_from_db()
        self.assertEqual(item.description, 'Overview')
        self.assertEqual(item.name, 'Changed')
        self.assertEqual(self.client.post(url, data).status_code, 200)
        for action, state in [('unpublish', State.DRAFT), ('publish', State.PUBLIC)]:
            data.update(version=item.updated.isoformat(), action=action)
            self.write(url, data)
            item.refresh_from_db()
            self.assertEqual(item.state, state)
        self.assertEqual(self.client.post(url+'archive/', {}).status_code, 200)
        self.client.post(url+'archive/', {'confirm': item.pk, 'version': item.updated.isoformat()})
        item.refresh_from_db()
        self.assertEqual(item.state, State.ARCHIVED)
        with self.assertRaises(ProtectedError):
            item.artwork.delete()

    def test_validation_and_design_boundary(self):
        data = self.project()
        for change in [{'artwork': ''}, {'technologies': []}, {'highlight': ''}, {'alt': ''},
                       {'theme': 'override'}, {'demo': 'invalid'}]:
            result = self.client.post('/owner/projects/new/', {**data, **change})
            self.assertTrue(result.context['form'].errors)
        self.assertEqual(Project.objects.count(), 0)

    def test_old_project_slug_remains_reserved(self):
        self.write('/owner/projects/new/', self.project())
        current = Project.objects.get()
        self.write(f'/owner/projects/{current.pk}/', {
            'version': current.updated.isoformat(), 'slug': 'changed'})
        response = self.client.post('/owner/projects/new/', self.project())
        self.assertIn('slug', response.context['form'].errors)
        self.assertEqual(Project.objects.count(), 1)

    def test_partial_edits_preserve_associations_and_content(self):
        data = self.project(description='Original', gallery=[self.upload().pk])
        self.write('/owner/projects/new/', data)
        obj = Project.objects.get()
        url = f'/owner/projects/{obj.pk}/'
        self.write(url, {'name': 'New name', 'version': obj.updated.isoformat()})
        obj.refresh_from_db()
        self.assertEqual(obj.name, 'New name')
        self.assertEqual(obj.description, 'Original')
        self.assertEqual(obj.technologies.get(), self.tech)
        self.assertEqual(obj.gallery.get().pk, data['gallery'][0])
        self.assertEqual(obj.artwork.pk, data['artwork'])

    def test_catalog_and_skills(self):
        techs = '/owner/technologies/'
        fields = dict(name='Django', category=self.category.pk, action='publish', position=2)
        self.write(techs+'new/', fields)
        duplicate = self.client.post(techs+'new/', {**fields, 'name':'django'})
        self.assertTrue(duplicate.context['form'].errors)
        django = Technology.objects.get(slug='django')
        self.assertEqual(self.client.get('/owner/skills/').status_code, 302)
        self.assertTrue(Skill.objects.filter(technology=django, state=State.PUBLIC).exists())
        skill = Skill.objects.get(technology=django)
        url = f'/owner/technologies/{django.pk}/'
        self.assertContains(self.client.get(url+'preview/'), 'Django')
        self.client.post(url+'move/', {'direction':'up'})
        self.assertEqual(Technology.objects.first(), django)
        django.refresh_from_db()
        skill.refresh_from_db()
        self.write(url, dict(notes='Notes', code='example',
                             version=django.updated.isoformat(), action='unpublish'))
        skill.refresh_from_db()
        self.assertEqual((skill.notes, skill.state), ('Notes', State.DRAFT))
        django.refresh_from_db()
        self.client.post(url+'archive/', {'confirm': django.pk, 'version': django.updated.isoformat()})
        django.refresh_from_db()
        self.assertEqual(django.state, State.ARCHIVED)
        self.assertEqual(self.client.get('/api/skills').json(), [])

    def test_technology_reuse_and_project_order(self):
        data = self.project()
        for i in range(2):
            self.write('/owner/projects/new/', {**data, 'name': f'Project {i}', 'slug': f'project-{i}', 'position': i})
        self.assertEqual(self.tech.project_set.count(), 2)
        first, second = Project.objects.all()
        self.client.post(f'/owner/projects/{second.pk}/move/', {'target': first.pk})
        self.assertEqual(Project.objects.first(), second)
        self.client.post(f'/owner/technologies/{self.tech.pk}/archive/',
                         {'confirm': self.tech.pk, 'version': self.tech.updated.isoformat()})
        self.tech.refresh_from_db()
        self.assertEqual(self.tech.state, State.PUBLIC)

    def test_project_identity_and_quick_actions(self):
        self.write('/owner/projects/new/', self.project())
        obj = Project.objects.get()
        self.assertNotContains(self.client.get('/owner/projects/'), 'class="handle"')
        path = f'/owner/projects/{obj.pk}/'
        self.assertNotContains(self.client.get(path), 'id_position')
        duplicate = self.client.post('/owner/projects/new/', self.project(name='dataforge',slug='other'))
        self.assertTrue(duplicate.context['form'].errors)
        self.assertEqual(Project.objects.count(), 1)
        for action in ['unpublish', 'publish']:
            self.write(path+'?list=1', {'version':obj.updated.isoformat(), 'action':action})
            obj.refresh_from_db()
            self.assertEqual(obj.technologies.count(), 1)
            self.assertEqual(len(self.client.get('/api/projects').json()), int(action=='publish'))

    def test_catalog_quick_publish_preserves_notes_and_credits(self):
        url = f'/owner/technologies/{self.tech.pk}/'
        def change(action, **updates):
            self.tech.refresh_from_db()
            self.write(url+'?list=1',dict(action=action,version=self.tech.updated.isoformat(),**updates))
        change('save',notes='Preserve this note',code='print(42)')
        change('unpublish')
        self.assertEqual(self.client.get('/api/skills').json(), [])
        change('publish')
        item = self.client.get('/api/skills').json()[0]['items'][0]
        self.assertEqual((item['notes'],item['code']),('Preserve this note','print(42)'))
        change('save',placement='credits')
        self.assertEqual(self.client.get('/api/skills').json(), [])
        self.assertEqual(Skill.objects.count(),1)
        self.assertEqual(Technology.objects.get().state, State.PUBLIC)

    def test_large_list(self):
        Project.objects.bulk_create([Project(name=f'Title {i}', slug=f'p-{i}') for i in range(100)])
        self.assertContains(self.client.get('/owner/projects/'), 'class="record"', count=100)


class OwnerBrowserTests(LiveServerTestCase):
    def test_dashboard(self):
        _, password = make_owner()
        Category.objects.get_or_create(slug='programming-languages', defaults={
            'name': 'Programming Languages', 'state': State.PUBLIC})
        with tempfile.TemporaryDirectory() as temp, self.settings(
            MEDIA_ROOT=temp, STORAGES={
                'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
                'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'}}):
            subprocess.run(['node', 'tests/owner.js', self.live_server_url],
                           input=password, text=True, check=True, timeout=90, cwd=settings.BASE_DIR.parent)
            self.assertEqual(Project.objects.get(slug='project-specimen').state, State.ARCHIVED)
            self.assertEqual(Skill.objects.get(technology__name='Python').state, State.PUBLIC)
