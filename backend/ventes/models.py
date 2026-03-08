"""
Modèles pour la gestion des ventes.
"""

from django.db import models
from django.core.validators import MinValueValidator
from django.db.models import F, Sum
from medicaments.models import Medicament
import uuid


class Vente(models.Model):
    """
    Modèle représentant une transaction de vente.
    
    Une vente peut contenir plusieurs articles (LigneVente).
    Le total est calculé automatiquement à partir des lignes.
    """
    
    STATUT_CHOICES = [
        ('en_cours', 'En cours'),
        ('completee', 'Complétée'),
        ('annulee', 'Annulée'),
    ]

    reference = models.CharField(
        max_length=50,
        unique=True,
        default=None,
        null=True,
        help_text="Code unique auto-généré (ex: VNT-2024-0001)"
    )
    date_vente = models.DateTimeField(auto_now_add=True)
    total_ttc = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        default=0,
        validators=[MinValueValidator(0)],
        help_text="Montant total calculé automatiquement"
    )
    statut = models.CharField(
        max_length=20,
        choices=STATUT_CHOICES,
        default='completee',
        help_text="Statut de la vente"
    )
    notes = models.TextField(
        blank=True,
        null=True,
        help_text="Remarques optionnelles"
    )

    class Meta:
        ordering = ['-date_vente']
        verbose_name = 'Vente'
        verbose_name_plural = 'Ventes'
        indexes = [
            models.Index(fields=['-date_vente']),
            models.Index(fields=['statut']),
        ]

    def __str__(self):
        return f"{self.reference} - {self.date_vente.strftime('%d/%m/%Y')}"

    def save(self, *args, **kwargs):
        """Génère automatiquement une référence unique avant sauvegarde."""
        if not self.reference:
            # Génère une référence du type VNT-2024-XXXX
            from datetime import datetime
            year = datetime.now().year
            # Compte le nombre de ventes pour cette année
            count = Vente.objects.filter(
                reference__startswith=f'VNT-{year}'
            ).count() + 1
            self.reference = f'VNT-{year}-{count:04d}'
        super().save(*args, **kwargs)

    def calculer_total(self) -> None:
        """Recalcule le total TTC basé sur les lignes de vente."""
        total = self.lignes.aggregate(
            total=Sum(F('sous_total'))
        )['total'] or 0
        self.total_ttc = total
        self.save(update_fields=['total_ttc'])


class LigneVente(models.Model):
    """
    Modèle représentant une ligne d'une vente.
    
    Une ligne associe un médicament à une vente avec quantité et prix.
    Le prix unitaire est un snapshot du prix au moment de la vente.
    """
    vente = models.ForeignKey(
        Vente,
        on_delete=models.CASCADE,
        related_name='lignes',
        help_text="Vente parente"
    )
    medicament = models.ForeignKey(
        Medicament,
        on_delete=models.PROTECT,
        help_text="Médicament vendu"
    )
    quantite = models.IntegerField(
        validators=[MinValueValidator(1)],
        help_text="Quantité vendue"
    )
    prix_unitaire = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
        help_text="Prix au moment de la vente (snapshot)"
    )
    sous_total = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        validators=[MinValueValidator(0)],
        help_text="Calculé: quantité × prix_unitaire"
    )

    class Meta:
        verbose_name = 'Ligne de vente'
        verbose_name_plural = 'Lignes de vente'

    def __str__(self):
        return f"{self.medicament.nom} x{self.quantite}"

    def save(self, *args, **kwargs):
        """Calcule le sous-total avant sauvegarde."""
        self.sous_total = self.quantite * self.prix_unitaire
        super().save(*args, **kwargs)

