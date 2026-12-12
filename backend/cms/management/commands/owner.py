from getpass import getpass
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError
from cms.models import Owner


class Command(BaseCommand):
    help = 'Reserve the sole owner login or set its password privately.'

    def add_arguments(self, parser):
        group = parser.add_mutually_exclusive_group()
        group.add_argument('--reserve', action='store_true')
        group.add_argument('--initialize', action='store_true')

    def handle(self, **options):
        owner = Owner.objects.filter(pk=1).first()
        if options['initialize'] and owner and owner.has_usable_password():
            self.stdout.write('Owner already initialized.')
            return
        if options['reserve']:
            if not owner:
                owner = Owner()
                owner.set_unusable_password()
                owner.save(force_insert=True)
            self.stdout.write('Owner reserved. Run manage.py owner to set or reset the password.')
            return
        owner = owner or Owner()
        password = getpass('New owner password (12+ characters): ')
        if password != getpass('Confirm owner password: '):
            raise CommandError('Passwords do not match.')
        try:
            validate_password(password, owner)
        except ValidationError as exc:
            raise CommandError(' '.join(exc.messages))
        owner.set_password(password)
        owner.save()
        self.stdout.write('Password set for owner.')
