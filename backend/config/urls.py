from django.urls import path
from cms import access, assets, media, views

urlpatterns = [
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
