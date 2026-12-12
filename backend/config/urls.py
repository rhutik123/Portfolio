from django.urls import path
from cms import access, assets, media, public, views

urlpatterns = [
    path('', public.home, name='home'),
    path('assets/<path:path>', public.static_asset),
    path('api/projects', public.archive, name='public-projects'),
    path('api/skills', public.stack, name='public-skills'),
    path('api/projects/<slug:slug>', public.detail, {'api': True}, name='project-json'),
    path('projects/<slug:slug>', public.detail, name='project'),
    path('media/<uuid:pk>', public.public_image, name='public-image'),
    path('editor-assets/<str:name>', assets.asset, name='asset'),
    path('owner/', views.dashboard),
    path('owner/login/', access.sign_in, name='login'),
    path('owner/logout/', access.sign_out, name='logout'),
    path('owner/media/', media.library, name='library'),
    path('owner/media/upload/', media.upload, name='upload'),
    path('owner/media/<uuid:pk>/', media.image, name='image'),
    path('owner/<str:kind>/', views.dashboard, name='dashboard'),
    path('owner/<str:kind>/new/', views.edit, name='new'),
    path('owner/<str:kind>/<int:pk>/', views.edit, name='edit'),
    path('owner/<str:kind>/<int:pk>/move/', views.move, name='move'),
    path('owner/<str:kind>/<int:pk>/archive/', views.archive, name='archive'),
    path('owner/<str:kind>/<int:pk>/preview/', views.preview, name='preview'),
]
