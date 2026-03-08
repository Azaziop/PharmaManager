"""
Configuration des URLs pour l'app categories.
"""

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from categories.views import CategorieViewSet

router = DefaultRouter()
router.register(r'', CategorieViewSet, basename='categorie')

urlpatterns = [
    path('', include(router.urls)),
]
