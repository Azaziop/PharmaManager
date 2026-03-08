"""
Configuration des URLs pour l'app medicaments.
"""

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from medicaments.views import MedicamentViewSet

router = DefaultRouter()
router.register(r'', MedicamentViewSet, basename='medicament')

urlpatterns = [
    path('', include(router.urls)),
]
