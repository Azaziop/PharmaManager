"""
Serializers pour l'API REST des ventes.
"""

from rest_framework import serializers
from ventes.models import Vente, LigneVente
from medicaments.models import Medicament


class LigneVenteSerializer(serializers.ModelSerializer):
    """
    Serializer pour une ligne de vente.
    
    Gère la création et l'affichage des articles d'une vente.
    """
    medicament_nom = serializers.CharField(source='medicament.nom', read_only=True)
    medicament_dosage = serializers.CharField(source='medicament.dosage', read_only=True)

    class Meta:
        model = LigneVente
        fields = [
            'id', 'medicament', 'medicament_nom', 'medicament_dosage',
            'quantite', 'prix_unitaire', 'sous_total'
        ]
        read_only_fields = ['sous_total']

    def validate_quantite(self, value):
        """Valide que la quantité est positive."""
        if value <= 0:
            raise serializers.ValidationError(
                "La quantité doit être supérieure à zéro."
            )
        return value

    def validate(self, data):
        """Valide que le médicament existe et que la quantité disponible suffit."""
        medicament = data.get('medicament')
        quantite = data.get('quantite')

        if medicament and quantite:
            if quantite > medicament.stock_actuel:
                raise serializers.ValidationError(
                    f"Stock insuffisant. Disponible: {medicament.stock_actuel}, "
                    f"demandé: {quantite}"
                )

        return data


class VenteListSerializer(serializers.ModelSerializer):
    """
    Serializer léger pour la liste des ventes.
    
    Utilisé pour l'affichage en liste.
    """
    nombre_articles = serializers.SerializerMethodField()

    class Meta:
        model = Vente
        fields = [
            'id', 'reference', 'date_vente', 'total_ttc',
            'statut', 'nombre_articles'
        ]

    def get_nombre_articles(self, obj) -> int:
        """Compte le nombre d'articles dans la vente."""
        return obj.lignes.count()


class VenteDetailSerializer(serializers.ModelSerializer):
    """
    Serializer complet pour le détail d'une vente.
    
    Inclut toutes les lignes avec leurs détails.
    """
    lignes = LigneVenteSerializer(many=True, read_only=True)
    lignes_data = serializers.ListField(
        child=serializers.DictField(),
        write_only=True,
        help_text="Liste des articles à vendre: [{'medicament': id, 'quantite': x, 'prix_unitaire': y}]"
    )

    class Meta:
        model = Vente
        fields = [
            'id', 'reference', 'date_vente', 'total_ttc', 'statut',
            'notes', 'lignes', 'lignes_data'
        ]
        read_only_fields = ['reference', 'date_vente', 'total_ttc']

    def create(self, validated_data):
        """Crée une vente avec ses lignes associées."""
        lignes_data = validated_data.pop('lignes_data', [])
        vente = Vente.objects.create(**validated_data)

        for ligne_data in lignes_data:
            try:
                medicament = Medicament.objects.get(id=ligne_data['medicament'])
                quantite = ligne_data['quantite']
                prix_unitaire = ligne_data['prix_unitaire']

                # Vérifier le stock
                if quantite > medicament.stock_actuel:
                    vente.delete()
                    raise serializers.ValidationError(
                        f"Stock insuffisant pour {medicament.nom}. "
                        f"Disponible: {medicament.stock_actuel}, demandé: {quantite}"
                    )

                # Créer la ligne de vente
                LigneVente.objects.create(
                    vente=vente,
                    medicament=medicament,
                    quantite=quantite,
                    prix_unitaire=prix_unitaire
                )

                # Déduire du stock
                medicament.stock_actuel -= quantite
                medicament.save(update_fields=['stock_actuel'])

            except Medicament.DoesNotExist:
                vente.delete()
                raise serializers.ValidationError(
                    f"Médicament avec l'id {ligne_data['medicament']} n'existe pas."
                )

        # Calculer le total
        vente.calculer_total()

        return vente

    def validate_lignes_data(self, value):
        """Valide la structure des lignes de vente."""
        if not value:
            raise serializers.ValidationError(
                "Une vente doit contenir au moins une ligne."
            )

        for ligne in value:
            required_fields = {'medicament', 'quantite', 'prix_unitaire'}
            if not required_fields.issubset(ligne.keys()):
                raise serializers.ValidationError(
                    f"Chaque ligne doit avoir: {required_fields}"
                )

        return value
