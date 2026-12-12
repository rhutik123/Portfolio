import uuid

from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.db.models.functions import Lower


class Owner(AbstractBaseUser):
    id = models.PositiveSmallIntegerField(primary_key=True, default=1, editable=False)
    username = models.CharField(unique=True, max_length=80, default='owner')
    USERNAME_FIELD = 'username'
    objects = BaseUserManager()

    class Meta:
        constraints = [models.CheckConstraint(condition=Q(id=1), name='one_owner_only')]


class LoginWindow(models.Model):
    key = models.CharField(primary_key=True, max_length=64)
    started = models.DateTimeField()
    attempts = models.PositiveIntegerField(default=0)


class State(models.TextChoices):
    DRAFT = 'draft', 'Draft'
    PUBLIC = 'published', 'Published'
    ARCHIVED = 'archived', 'Archived'


class Ordered(models.Model):
    position = models.PositiveIntegerField(default=0)
    updated = models.DateTimeField(auto_now=True)
    state = models.CharField(max_length=12, choices=State, default=State.DRAFT)

    class Meta:
        abstract = True
        ordering = ['position', 'id']
        constraints = [models.CheckConstraint(condition=Q(state__in=State.values),
                                               name='%(class)s_state_valid')]


class Media(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    original = models.CharField(max_length=255)
    file = models.FileField(max_length=200, unique=True)
    mime = models.CharField(max_length=32)
    size = models.PositiveIntegerField()
    width = models.PositiveIntegerField()
    height = models.PositiveIntegerField()
    uploaded = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-uploaded']

    def __str__(self):
        return f'{self.original} · {self.width} × {self.height} · {str(self.id)[:6]}'


class Illustrated(Ordered):
    artwork = models.ForeignKey(Media, on_delete=models.PROTECT, blank=True, null=True)
    alt = models.CharField('Illustration alt text', max_length=300, blank=True)
    description = models.TextField(blank=True)

    class Meta(Ordered.Meta):
        abstract = True


class Named(Ordered):
    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True)

    class Meta(Ordered.Meta):
        abstract = True
        constraints = Ordered.Meta.constraints + [
            models.UniqueConstraint(Lower('name'), name='%(class)s_name_ci')]

    def __str__(self):
        return self.name


class Category(Named):
    pass


class Technology(Named, Illustrated):
    category = models.ForeignKey(Category, on_delete=models.PROTECT)
    placement = models.CharField(max_length=8, default='stack', choices=[
        ('stack', 'Technology Stack and projects'), ('credits', 'Project credits only')])

    def clean(self):
        if self.pk and self.state != State.PUBLIC and self.project_set.filter(state=State.PUBLIC).exists():
            raise ValidationError('Remove this technology from published projects before hiding it.')


class Skill(Illustrated):
    technology = models.OneToOneField(Technology, on_delete=models.PROTECT)
    notes = models.TextField(blank=True)
    code = models.TextField(blank=True)

    def __str__(self):
        return self.technology.name


class Project(Illustrated):
    name = models.CharField(max_length=240)
    slug = models.SlugField(max_length=240, unique=True)
    highlight = models.CharField(max_length=240, blank=True)
    technologies = models.ManyToManyField(Technology, blank=True)
    problem = models.TextField(blank=True)
    implementation = models.TextField(blank=True)
    decisions = models.TextField(blank=True)
    architecture = models.TextField(blank=True)
    features = models.TextField(blank=True, help_text='One feature per line.')
    gallery = models.ManyToManyField(Media, related_name='galleries', blank=True)
    github = models.URLField(blank=True, max_length=500)
    demo = models.URLField(blank=True, max_length=500)
    seo_title = models.CharField(max_length=160, blank=True)
    seo_description = models.CharField(max_length=320, blank=True)

    def __str__(self):
        return self.name

    class Meta(Ordered.Meta):
        constraints = Ordered.Meta.constraints + [
            models.UniqueConstraint(Lower('name'), name='project_name_ci'),
            models.CheckConstraint(condition=~Q(state=State.PUBLIC) | (
                Q(artwork__isnull=False) & ~Q(highlight='') & ~Q(name='') & ~Q(alt='') & ~Q(slug='')),
                name='published_project_fields')
        ]


class ProjectSlug(models.Model):
    slug = models.SlugField(max_length=240, primary_key=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE)
