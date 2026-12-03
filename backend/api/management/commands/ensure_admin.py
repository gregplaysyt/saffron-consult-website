"""Create or update the admin (superuser) account from environment variables.

Run on every deploy so the admin account always exists, without ever putting a
password in the (public) code. Example:

    ADMIN_EMAIL=admin@saffronconsult.com
    ADMIN_PASSWORD=your-strong-password
    ADMIN_NAME=Saffron Admin
"""

import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

User = get_user_model()


class Command(BaseCommand):
    help = 'Create or update the admin account from environment variables.'

    def handle(self, *args, **options):
        email = os.environ.get('ADMIN_EMAIL', 'admin@saffronconsult.com').strip().lower()
        password = os.environ.get('ADMIN_PASSWORD', '').strip()
        name = os.environ.get('ADMIN_NAME', 'Saffron Admin').strip()

        if not password:
            self.stdout.write(self.style.WARNING(
                'ADMIN_PASSWORD is not set; admin account was not created or updated.'
            ))
            return

        user, created = User.objects.get_or_create(
            username='admin',
            defaults={'email': email, 'first_name': name},
        )
        user.email = email
        user.first_name = name
        user.set_password(password)
        user.is_staff = True
        user.is_superuser = True
        user.save()

        action = 'Created' if created else 'Updated'
        self.stdout.write(self.style.SUCCESS(f'{action} admin account {email}'))
