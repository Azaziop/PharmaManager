"""
Modèles pour la gestion des catégories de médicaments.
"""

from django.db import models


class Categorie(models.Model):
    """
    Modèle représentant une catégorie de médicament.
    
    Les catégories permettent de classifier les médicaments
    (ex: antibiotiques, antalgiques, etc.)
    """
    nom = models.CharField(
        max_length=100,
        unique=True,
        help_text="Nom de la catégorie"
    )
    description = models.TextField(
        blank=True,
        null=True,
        help_text="Description optionnelle de la catégorie"
    )
    date_creation = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['nom']
        verbose_name = 'Catégorie'
        verbose_name_plural = 'Catégories'

    def __str__(self):
        return self.nom

