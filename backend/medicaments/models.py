"""
Modèles pour la gestion des médicaments.
"""

from django.db import models
from django.core.validators import MinValueValidator
from categories.models import Categorie


class Medicament(models.Model):
    """
    Modèle représentant un médicament dans la pharmacie.
    
    Contient toutes les informations essentielles d'un médicament
    incluant les prix, stocks et contraintes légales.
    """
    nom = models.CharField(
        max_length=255,
        help_text="Nom commercial du médicament"
    )
    dci = models.CharField(
        max_length=255,
        help_text="Dénomination Commune Internationale (DCI)"
    )
    categorie = models.ForeignKey(
        Categorie,
        on_delete=models.PROTECT,
        related_name='medicaments',
        help_text="Catégorie du médicament"
    )
    forme = models.CharField(
        max_length=100,
        help_text="Forme galénique (comprimé, sirop, injection, etc.)"
    )
    dosage = models.CharField(
        max_length=100,
        help_text="Dosage (ex: 500mg, 250mg/5ml)"
    )
    prix_achat = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
        help_text="Prix d'achat unitaire"
    )
    prix_vente = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
        help_text="Prix de vente public unitaire"
    )
    stock_actuel = models.IntegerField(
        default=0,
        validators=[MinValueValidator(0)],
        help_text="Quantité disponible en stock"
    )
    stock_minimum = models.IntegerField(
        default=10,
        validators=[MinValueValidator(0)],
        help_text="Seuil d'alerte de réapprovisionnement"
    )
    date_expiration = models.DateField(
        help_text="Date de péremption"
    )
    ordonnance_requise = models.BooleanField(
        default=False,
        help_text="Indique si le médicament est soumis à ordonnance"
    )
    est_actif = models.BooleanField(
        default=True,
        help_text="Soft delete - indique si le médicament est actif"
    )
    date_creation = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date_creation']
        verbose_name = 'Médicament'
        verbose_name_plural = 'Médicaments'
        indexes = [
            models.Index(fields=['nom']),
            models.Index(fields=['dci']),
            models.Index(fields=['est_actif']),
        ]

    def __str__(self):
        return f"{self.nom} - {self.dosage}"

    def est_sous_stock_minimum(self) -> bool:
        """Retourne True si le stock actuel est inférieur au stock minimum."""
        return self.stock_actuel < self.stock_minimum

    def est_expire(self) -> bool:
        """Retourne True si la date d'expiration est dépassée."""
        from datetime import date
        return self.date_expiration < date.today()

