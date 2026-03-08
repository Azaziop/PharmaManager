"""
Serializers pour l'API REST des catégories.
"""

from rest_framework import serializers
from categories.models import Categorie


class CategorieSerializer(serializers.ModelSerializer):
    """
    Serializer pour le modèle Categorie.
    
    Convertit les instances Categorie vers/depuis JSON.
    """
    class Meta:
        model = Categorie
        fields = ['id', 'nom', 'description', 'date_creation', 'date_modification']
        read_only_fields = ['date_creation', 'date_modification']

    def validate_nom(self, value):
        """Valide que le nom de la catégorie n'est pas vide."""
        if not value.strip():
            raise serializers.ValidationError(
                "Le nom de la catégorie ne peut pas être vide."
            )
        return value
