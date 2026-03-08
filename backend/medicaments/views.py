"""
ViewSets pour l'API REST des médicaments.
"""

from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema
from medicaments.models import Medicament
from medicaments.serializers import MedicamentListSerializer, MedicamentDetailSerializer


class MedicamentViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les médicaments.
    
    Fournit les opérations CRUD complètes et des actions personnalisées
    comme la récupération des alertes de stock bas.
    """
    queryset = Medicament.objects.filter(est_actif=True)
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['nom', 'dci', 'categorie__nom']
    ordering_fields = ['nom', 'prix_vente', 'stock_actuel', 'date_creation']
    ordering = ['-date_creation']

    def get_serializer_class(self):
        """Utilise le serializer léger pour list, détail pour retrieve."""
        if self.action == 'retrieve':
            return MedicamentDetailSerializer
        elif self.action == 'alertes':
            return MedicamentDetailSerializer
        return MedicamentListSerializer

    @extend_schema(
        description="Récupère la liste paginée des médicaments actifs",
        tags=['Médicaments'],
    )
    def list(self, request, *args, **kwargs):
        """Liste tous les médicaments actifs avec filtres."""
        return super().list(request, *args, **kwargs)

    @extend_schema(
        description="Crée un nouveau médicament",
        tags=['Médicaments'],
    )
    def create(self, request, *args, **kwargs):
        """Crée un nouveau médicament."""
        return super().create(request, *args, **kwargs)

    @extend_schema(
        description="Récupère les détails d'un médicament",
        tags=['Médicaments'],
    )
    def retrieve(self, request, *args, **kwargs):
        """Récupère les détails d'un médicament."""
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(
        description="Modifie un médicament existant",
        tags=['Médicaments'],
    )
    def update(self, request, *args, **kwargs):
        """Modifie un médicament existant (PUT)."""
        return super().update(request, *args, **kwargs)

    @extend_schema(
        description="Modifie partiellement un médicament",
        tags=['Médicaments'],
    )
    def partial_update(self, request, *args, **kwargs):
        """Modifie partiellement un médicament (PATCH)."""
        return super().partial_update(request, *args, **kwargs)

    @extend_schema(
        description="Soft delete d'un médicament (marque comme inactif)",
        tags=['Médicaments'],
    )
    def destroy(self, request, *args, **kwargs):
        """Soft delete d'un médicament."""
        medicament = self.get_object()
        medicament.est_actif = False
        medicament.save(update_fields=['est_actif'])
        return Response(
            {'detail': 'Médicament supprimé avec succès.'},
            status=status.HTTP_204_NO_CONTENT
        )

    @extend_schema(
        description="Récupère les médicaments dont le stock est inférieur au seuil minimum",
        tags=['Médicaments'],
        responses=MedicamentDetailSerializer(many=True),
    )
    @action(detail=False, methods=['get'])
    def alertes(self, request):
        """
        Retourne la liste des médicaments sous le stock minimum.
        
        Utile pour alerter le pharmacien sur les réapprovisionnements nécessaires.
        """
        medicaments = Medicament.objects.filter(
            est_actif=True
        ).filter(
            models.Q(stock_actuel__lt=models.F('stock_minimum'))
        )

        serializer = self.get_serializer(medicaments, many=True)
        return Response(serializer.data)


# Import Q et models pour la requête ORM
from django.db import models

