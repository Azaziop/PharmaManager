"""
Serializers pour l'API REST des médicaments.
"""

from rest_framework import serializers
from medicaments.models import Medicament
from categories.models import Categorie


class MedicamentListSerializer(serializers.ModelSerializer):
    """
    Serializer léger pour la liste des médicaments.
    
    Utilisé pour l'affichage en liste avec informations essentielles.
    """
    categorie_nom = serializers.CharField(source='categorie.nom', read_only=True)
    alerte_stock = serializers.SerializerMethodField()

    class Meta:
        model = Medicament
        fields = [
            'id', 'nom', 'dci', 'dosage', 'forme', 'categorie', 'categorie_nom',
            'prix_vente', 'stock_actuel', 'stock_minimum', 'ordonnance_requise',
            'alerte_stock', 'date_expiration'
        ]

    def get_alerte_stock(self, obj) -> bool:
        """Indique si le médicament est sous le stock minimum."""
        return obj.est_sous_stock_minimum()


class MedicamentDetailSerializer(serializers.ModelSerializer):
    """
    Serializer complet pour le détail d'un médicament.
    
    Inclut tous les champs et les validations métier.
    """
    categorie_nom = serializers.CharField(source='categorie.nom', read_only=True)
    alerte_stock = serializers.SerializerMethodField()
    est_expire = serializers.SerializerMethodField()

    class Meta:
        model = Medicament
        fields = [
            'id', 'nom', 'dci', 'dosage', 'forme', 'categorie', 'categorie_nom',
            'prix_achat', 'prix_vente', 'stock_actuel', 'stock_minimum',
            'date_expiration', 'ordonnance_requise', 'alerte_stock',
            'est_expire', 'est_actif', 'date_creation', 'date_modification'
        ]
        read_only_fields = ['date_creation', 'date_modification']

    def get_alerte_stock(self, obj) -> bool:
        """Indique si le médicament est sous le stock minimum."""
        return obj.est_sous_stock_minimum()

    def get_est_expire(self, obj) -> bool:
        """Indique si le médicament est expiré."""
        return obj.est_expire()

    def validate(self, data):
        """Valide que le prix de vente est supérieur au prix d'achat."""
        if data.get('prix_vente') and data.get('prix_achat'):
            if data['prix_vente'] < data['prix_achat']:
                raise serializers.ValidationError(
                    "Le prix de vente doit être supérieur ou égal au prix d'achat."
                )
        return data

    def validate_stock_actuel(self, value):
        """Valide que le stock actuel est positif."""
        if value < 0:
            raise serializers.ValidationError(
                "Le stock actuel ne peut pas être négatif."
            )
        return value
