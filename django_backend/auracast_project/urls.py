"""
URL Configuration for auracast_project
"""

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auracast/', include('django_backend.auracast.urls')),
]