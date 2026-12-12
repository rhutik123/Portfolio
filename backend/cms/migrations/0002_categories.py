from django.db import migrations
from django.utils.text import slugify


def seed(apps, schema_editor):
    Category = apps.get_model('cms', 'Category')
    for index, name in enumerate([
        'Programming Languages', 'Web Development', 'Databases',
        'Systems and Development Tools', 'Data and Machine Learning'
    ]):
        Category.objects.create(name=name, slug=slugify(name), state='published', position=index)


class Migration(migrations.Migration):
    dependencies = [('cms', '0001_initial')]
    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]
