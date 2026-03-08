"""
ViewSets pour l'API REST des catégories.
"""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema
from categories.models import Categorie
from categories.serializers import CategorieSerializer


class CategorieViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les catégories de médicaments.
    
    Fournit les opérations CRUD complètes sur les catégories.
    """
    queryset = Categorie.objects.all()
    serializer_class = CategorieSerializer

    @extend_schema(
        description="Récupère la liste paginée des catégories",
        tags=['Catégories'],
    )
    def list(self, request, *args, **kwargs):
        """Liste toutes les catégories."""
        return super().list(request, *args, **kwargs)

    @extend_schema(
        description="Crée une nouvelle catégorie",
        tags=['Catégories'],
    )
    def create(self, request, *args, **kwargs):
        """Crée une nouvelle catégorie."""
        return super().create(request, *args, **kwargs)

    @extend_schema(
        description="Récupère les détails d'une catégorie",
        tags=['Catégories'],
    )
    def retrieve(self, request, *args, **kwargs):
        """Récupère les détails d'une catégorie."""
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(
        description="Modifie une catégorie existante",
        tags=['Catégories'],
    )
    def update(self, request, *args, **kwargs):
        """Modifie une catégorie existante."""
        return super().update(request, *args, **kwargs)

    @extend_schema(
        description="Supprime une catégorie",
        tags=['Catégories'],
    )
    def destroy(self, request, *args, **kwargs):
        """Supprime une catégorie."""
        return super().destroy(request, *args, **kwargs)

