from datetime import timedelta

from django.contrib.auth import login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.db import transaction
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.utils import timezone
from django.utils.cache import add_never_cache_headers
from django.utils.crypto import salted_hmac
from django.views.decorators.http import require_http_methods, require_POST

from .models import LoginWindow


def csrf_failure(request, reason=''):
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        return JsonResponse({'error': 'Session expired. Sign in again.'}, status=403)
    return render(request, 'expired.html', status=403)


class OwnerBoundary:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        private = request.path_info.startswith('/owner/')
        if private and request.path_info != '/owner/login/' and (
            not request.user.is_authenticated or request.user.pk != 1
        ):
            response = redirect('login') if request.method == 'GET' else csrf_failure(request)
        else:
            response = self.get_response(request)
        if private:
            add_never_cache_headers(response)
            response['X-Robots-Tag'] = 'noindex, nofollow'
            response['Content-Security-Policy'] = (
                "default-src 'self'; img-src 'self' blob:; object-src 'none'; "
                "frame-ancestors 'none'; form-action 'self'; base-uri 'none'")
        elif response.get('Content-Type', '').startswith('text/html'):
            response['Content-Security-Policy'] = (
                "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
                "object-src 'none'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'")
        return response


@transaction.atomic
def allow_attempt(key):
    now = timezone.now()
    window, _ = LoginWindow.objects.select_for_update().get_or_create(key=key, defaults={'started': now})
    if now - window.started >= timedelta(minutes=10):
        window.started, window.attempts = now, 0
    if window.attempts >= 5:
        return False
    window.attempts += 1
    window.save()
    return True


@require_http_methods(['GET', 'POST'])
def sign_in(request):
    if request.user.is_authenticated:
        return redirect('dashboard', kind='projects')
    form = AuthenticationForm(request, data=request.POST if request.method == 'POST' else None)
    if request.method == 'POST':
        key = salted_hmac('owner-login', request.META.get('REMOTE_ADDR', '')).hexdigest()
        if not allow_attempt(key):
            return render(request, 'login.html', {'limited': True}, status=429)
        if form.is_valid():
            login(request, form.get_user())
            LoginWindow.objects.filter(pk=key).delete()
            return redirect('dashboard', kind='projects')
    return render(request, 'login.html', {'form': form})


@require_POST
def sign_out(request):
    logout(request)
    return redirect('login')
