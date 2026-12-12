from urllib.parse import urlsplit
from django import forms
from django.utils.text import slugify
from .models import Category, Technology, Skill, Project, ProjectSlug, State


class RecordForm(forms.ModelForm):
    version = forms.CharField(widget=forms.HiddenInput, required=False)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['position'].disabled = True
        self.fields['position'].widget = forms.HiddenInput()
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
    notes = forms.CharField(label='Technical notes', required=False, widget=forms.Textarea)
    code = forms.CharField(label='Code example', required=False, widget=forms.Textarea)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        skill = getattr(self.instance, 'skill', None)
        self.initial.update(placement=self.instance.placement,
                            notes=skill.notes if skill else '', code=skill.code if skill else '')
        if skill and skill.description:
            self.fields['stack_copy'] = forms.CharField(label='Existing stack description override',
                required=False, widget=forms.Textarea, initial=skill.description)
        if skill and skill.artwork_id:
            self.fields['stack_art'] = forms.ModelChoiceField(label='Existing stack artwork override',
                queryset=self.fields['artwork'].queryset, initial=skill.artwork_id, required=False)
            self.fields['stack_alt'] = forms.CharField(label='Stack artwork alt text', required=False,
                                                       max_length=300, initial=skill.alt)
        if self.is_bound:
            self.data = self.data.copy()
            for key in ('placement', 'notes', 'code'):
                self.data.setdefault(key, self.initial[key])
            for key in ('stack_copy', 'stack_art', 'stack_alt'):
                if key in self.fields:
                    self.data.setdefault(key, self.fields[key].initial)

    def publication_checks(self, data):
        category = data.get('category')
        if data.get('stack_art') and not data.get('stack_alt'):
            self.add_error('stack_alt', 'Describe the stack illustration.')
        if category and category.state != State.PUBLIC and data.get('placement') != 'credits':
            self.add_error('category', 'Publish the category before showing this skill.')

    def save(self, commit=True):
        tech = super().save(commit)
        if commit:
            state = State.DRAFT if self.cleaned_data['placement'] == 'credits' else tech.state
            Skill.objects.update_or_create(technology=tech, defaults={
                'notes': self.cleaned_data['notes'], 'code': self.cleaned_data['code'],
                'state': state, 'position': tech.position,
                'description': self.cleaned_data.get('stack_copy', ''),
                'alt': self.cleaned_data.get('stack_alt', ''), 'artwork': self.cleaned_data.get('stack_art')})
        return tech

    class Meta:
        model = Technology
        fields = ['name', 'slug', 'category', 'description', 'artwork', 'alt', 'position', 'placement']
        labels = {'placement': 'When published'}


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
