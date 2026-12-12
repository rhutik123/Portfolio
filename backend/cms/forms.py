from urllib.parse import urlsplit
from django import forms
from django.utils.text import slugify
from .models import Category, Technology, Skill, Project, ProjectSlug, State


class RecordForm(forms.ModelForm):
    version = forms.CharField(widget=forms.HiddenInput, required=False)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance.pk:
            self.initial['version'] = self.instance.updated.isoformat()
            if self.is_bound:
                # An omitted field must not silently wipe an existing value.
                self.data = self.data.copy()
                for name, field in self.fields.items():
                    if name in self.data or name == 'version':
                        continue
                    if isinstance(field, forms.ModelMultipleChoiceField):
                        if self.data.get('full_selection') != 'yes':
                            self.data.setlist(name, [str(x.pk) for x in self.initial[name]])
                    elif name in self.initial:
                        self.data[name] = self.initial[name] if self.initial[name] is not None else ''
        if 'slug' in self.fields:
            self.fields['slug'].required = False
            self.fields['slug'].help_text = 'Leave blank to derive from the name.'
        for field in self.fields.values():
            if isinstance(field.widget, forms.Textarea):
                field.widget.attrs['rows'] = 4

    def clean_slug(self):
        slug = slugify(self.cleaned_data.get('slug') or self.cleaned_data.get('name', ''))
        if not slug:
            raise forms.ValidationError('Enter a URL slug.')
        return slug

    def clean(self):
        data = super().clean()
        if self.instance.pk and data.get('version') != self.instance.updated.isoformat():
            raise forms.ValidationError('This record changed. Reload it before saving.')
        if set(self.data) - set(self.fields) - {'csrfmiddlewaretoken', 'action', 'full_selection'}:
            raise forms.ValidationError('Unsupported field.')
        action = self.data.get('action', 'save')
        if action not in ('save', 'publish', 'unpublish', 'restore'):
            raise forms.ValidationError('Unsupported action.')
        if action == 'publish':
            self.instance.state = State.PUBLIC
        elif action in ('unpublish', 'restore'):
            self.instance.state = State.DRAFT
        if self.instance.state == State.PUBLIC:
            if data.get('artwork') and not data.get('alt'):
                self.add_error('alt', 'Describe the illustration for readers.')
            for media in [data.get('artwork'), *(data.get('gallery') or [])]:
                if media and not media.file.storage.exists(media.file.name):
                    self.add_error(None, 'A stored image is missing. Replace it before publishing.')
            self.publication_checks(data)
        return data

    def publication_checks(self, data):
        pass


class CategoryForm(RecordForm):
    class Meta:
        model = Category
        fields = ['name', 'slug', 'position']


class TechnologyForm(RecordForm):
    class Meta:
        model = Technology
        fields = ['name', 'slug', 'category', 'description', 'artwork', 'alt', 'position']


class SkillForm(RecordForm):
    class Meta:
        model = Skill
        fields = ['technology', 'description', 'notes', 'code', 'artwork', 'alt', 'position']
        labels = {'notes': 'Technical notes', 'code': 'Code example'}

    def publication_checks(self, data):
        tech = data.get('technology')
        if tech and (tech.state != State.PUBLIC or tech.category.state != State.PUBLIC):
            self.add_error('technology', 'Publish the technology and its category first.')


class ProjectForm(RecordForm):
    class Meta:
        model = Project
        fields = ['name', 'slug', 'highlight', 'technologies', 'artwork', 'alt', 'position',
                  'description', 'problem', 'implementation', 'decisions', 'architecture',
                  'features', 'gallery', 'github', 'demo', 'seo_title', 'seo_description']
        labels = {'description': 'Overview', 'decisions': 'Technical decisions',
                  'github': 'GitHub URL', 'demo': 'Live demo URL', 'gallery': 'Gallery illustrations'}
        widgets = {'technologies': forms.CheckboxSelectMultiple, 'gallery': forms.CheckboxSelectMultiple}

    def clean_slug(self):
        slug = super().clean_slug()
        if ProjectSlug.objects.filter(slug=slug).exclude(project=self.instance.pk).exists():
            raise forms.ValidationError('This current or historical project slug is reserved.')
        return slug

    def clean(self):
        data = super().clean()
        for field in ['github', 'demo']:
            if data.get(field) and urlsplit(data[field]).scheme not in ('http', 'https'):
                self.add_error(field, 'Use an HTTP or HTTPS address.')
        return data

    def publication_checks(self, data):
        for field in ['highlight', 'artwork', 'technologies']:
            if not data.get(field):
                self.add_error(field, 'Required to publish.')
        techs = data.get('technologies')
        pending = [item.name for item in techs or [] if item.state != State.PUBLIC]
        if pending:
            self.add_error('technologies', 'Publish these technologies first: ' + ', '.join(pending))
