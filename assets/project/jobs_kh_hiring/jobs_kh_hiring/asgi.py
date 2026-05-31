"""
ASGI config for jobs_kh_hiring project.

This exposes the ASGI callable as a module-level variable named `application`.

For more information, see
https://docs.djangoproject.com/en/6.0/howto/deployment/asgi/
"""

import os
from django.core.asgi import get_asgi_application

# Set the settings module for Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'jobs_kh_hiring.settings')

# Get ASGI application for serving the project
application = get_asgi_application()
