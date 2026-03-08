"""
ViewSets pour l'API REST des ventes.
"""

from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema
from ventes.models import Vente, LigneVente
from ventes.serializers import VenteListSerializer, VenteDetailSerializer
from medicaments.models import Medicament


class VenteViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les ventes.
    
    Fournit les opérations CRUD complètes et des actions pour
    annuler une vente avec réintégration du stock.
    """
    queryset = Vente.objects.all()
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['reference', 'notes']
    ordering_fields = ['date_vente', 'total_ttc', 'statut']
    ordering = ['-date_vente']

    def get_serializer_class(self):
        """Utilise le serializer détail pour create et retrieve."""
        if self.action in ['create', 'retrieve']:
            return VenteDetailSerializer
        return VenteListSerializer

    @extend_schema(
        description="Récupère l'historique des ventes avec filtrage par date et statut",
        tags=['Ventes'],
    )
    def list(self, request, *args, **kwargs):
        """Liste toutes les ventes avec filtres."""
        return super().list(request, *args, **kwargs)

    @extend_schema(
        description="Crée une nouvelle vente avec ses articles",
        tags=['Ventes'],
        request=VenteDetailSerializer,
        responses=VenteDetailSerializer,
    )
    def create(self, request, *args, **kwargs):
        """
        Crée une nouvelle vente.
        
        Body attendu:
        {
            "statut": "completee",
            "notes": "Remarques optionnelles",
            "lignes_data": [
                {"medicament": 1, "quantite": 5, "prix_unitaire": 10.50},
                {"medicament": 2, "quantite": 2, "prix_unitaire": 15.00}
            ]
        }
        """
        return super().create(request, *args, **kwargs)

    @extend_schema(
        description="Récupère le détail d'une vente avec tous ses articles",
        tags=['Ventes'],
    )
    def retrieve(self, request, *args, **kwargs):
        """Récupère le détail d'une vente."""
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(
        description="Modifie une vente existante",
        tags=['Ventes'],
    )
    def update(self, request, *args, **kwargs):
        """Modifie une vente existante."""
        return super().update(request, *args, **kwargs)

    @extend_schema(
        description="Supprime une vente",
        tags=['Ventes'],
    )
    def destroy(self, request, *args, **kwargs):
        """Supprime une vente."""
        return super().destroy(request, *args, **kwargs)

    @extend_schema(
        description="Annule une vente et réintègre les stocks",
        tags=['Ventes'],
        responses={200: {'description': 'Vente annulée avec succès'}},
    )
    @action(detail=True, methods=['post'])
    def annuler(self, request, pk=None):
        """
        Annule une vente et réintègre les quantités vendues au stock.
        
        Cette action remet à disposition les médicaments qui ont été vendus.
        """
        vente = self.get_object()

        if vente.statut == 'annulee':
            return Response(
                {'detail': 'Cette vente est déjà annulée.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Réintégrer les stocks pour chaque ligne
        for ligne in vente.lignes.all():
            medicament = ligne.medicament
            medicament.stock_actuel += ligne.quantite
            medicament.save(update_fields=['stock_actuel'])

        # Marquer la vente comme annulée
        vente.statut = 'annulee'
        vente.save(update_fields=['statut'])

        return Response(
            {
                'detail': 'Vente annulée avec succès.',
                'reference': vente.reference,
                'statut': vente.statut
            },
            status=status.HTTP_200_OK
        )

