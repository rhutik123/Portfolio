import os
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
LOCAL = Path(os.environ.get('LOCALAPPDATA', Path.home())) / 'RhutikPortfolio'
if os.getenv('PORTFOLIO_ENV_FILE'):
    load_dotenv(os.environ['PORTFOLIO_ENV_FILE'])
elif os.getenv('PRODUCTION') != '1':
    load_dotenv(LOCAL / 'development.env')
PRODUCTION = os.getenv('PRODUCTION') == '1'
DEBUG = False
SECRET_KEY = os.environ['DJANGO_SECRET_KEY']
if len(SECRET_KEY) < 50:
    raise ImproperlyConfigured('Generate a unique, long DJANGO_SECRET_KEY.')
ALLOWED_HOSTS = [h.strip() for h in os.getenv('ALLOWED_HOSTS', '127.0.0.1,localhost').split(',') if h.strip()]
CSRF_TRUSTED_ORIGINS = [o.strip() for o in os.getenv('CSRF_TRUSTED_ORIGINS', '').split(',') if o.strip()]
if PRODUCTION:
    if not ALLOWED_HOSTS or any('*' in h or h.startswith('.') or h in ('localhost', '127.0.0.1')
                                for h in ALLOWED_HOSTS):
        raise ImproperlyConfigured('Specify exact public hostnames in ALLOWED_HOSTS.')
    if any('*' in o or not o.startswith('https://') for o in CSRF_TRUSTED_ORIGINS):
        raise ImproperlyConfigured('Specify exact HTTPS origins or leave trusted origins empty.')
    if not os.getenv('DB_PASSWORD') or os.getenv('DB_SSLMODE', 'require') not in ('require', 'verify-ca', 'verify-full'):
        raise ImproperlyConfigured('Production requires a database password and TLS.')
ROOT_URLCONF = 'config.urls'
WSGI_APPLICATION = 'config.wsgi.application'
AUTH_USER_MODEL = 'cms.Owner'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
USE_TZ = True
TIME_ZONE = 'Asia/Kolkata'
INSTALLED_APPS = ['django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions',
                  'django.contrib.messages', 'django.contrib.staticfiles', 'cms']
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    'cms.access.OwnerBoundary',
]
TEMPLATES = [dict(BACKEND='django.template.backends.django.DjangoTemplates', APP_DIRS=True,
                  OPTIONS={'context_processors': [
                      'django.template.context_processors.request',
                      'django.contrib.messages.context_processors.messages',
                  ]})]
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.' + name}
    for name in ('UserAttributeSimilarityValidator', 'MinimumLengthValidator',
                 'CommonPasswordValidator', 'NumericPasswordValidator')
]
AUTH_PASSWORD_VALIDATORS[1]['OPTIONS'] = {'min_length': 12}
SESSION_COOKIE_NAME = 'portfolio_owner'
SESSION_COOKIE_AGE = 3600
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'Strict'
CSRF_COOKIE_SAMESITE = 'Strict'
CSRF_COOKIE_HTTPONLY = True
SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = SECURE_SSL_REDIRECT = PRODUCTION
SECURE_HSTS_SECONDS = 31536000 if PRODUCTION else 0
SECURE_HSTS_INCLUDE_SUBDOMAINS = False
SECURE_REFERRER_POLICY = 'same-origin'
DATABASES = {'default': {
    'ENGINE': 'django.db.backends.postgresql', 'HOST': os.getenv('DB_HOST', '127.0.0.1'),
    'PORT': os.getenv('DB_PORT', '5432'), 'NAME': os.getenv('DB_NAME', 'portfolio'),
    'USER': os.getenv('DB_USER', 'portfolio'), 'PASSWORD': os.environ['DB_PASSWORD'],
    'OPTIONS': {'sslmode': os.getenv('DB_SSLMODE', 'require' if PRODUCTION else 'prefer')},
}}
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
MEDIA_ROOT = Path(os.getenv('PRIVATE_MEDIA_ROOT', LOCAL / 'private-media')).resolve()
if MEDIA_ROOT.is_relative_to(BASE_DIR.parent):
    raise ImproperlyConfigured('Keep private uploads outside the checkout.')
if PRODUCTION and not (os.getenv('MEDIA_BUCKET') and os.getenv('AWS_REGION')):
    raise ImproperlyConfigured('Production requires a private MEDIA_BUCKET and AWS_REGION.')
if os.getenv('MEDIA_BUCKET'):
    STORAGES = {
        'default': {'BACKEND': 'storages.backends.s3.S3Storage', 'OPTIONS': {
            'bucket_name': os.environ['MEDIA_BUCKET'], 'region_name': os.getenv('AWS_REGION'),
            'file_overwrite': False, 'querystring_auth': True,
        }},
        'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'},
    }
MAX_IMAGE_BYTES = 10 * 1024 * 1024
MAX_IMAGE_PIXELS = 24_000_000
CSRF_FAILURE_VIEW = 'cms.access.csrf_failure'
