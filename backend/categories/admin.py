"""Configuration de l'interface admin Django pour les catégories."""

from django.contrib import admin
from categories.models import Categorie


@admin.register(Categorie)
class CategorieAdmin(admin.ModelAdmin):
    """Admin personnalisé pour la gestion des catégories."""
    list_display = ['nom', 'date_creation', 'date_modification']
    search_fields = ['nom']
    readonly_fields = ['date_creation', 'date_modification']
    fieldsets = (
        ('Informations de base', {
            'fields': ('nom', 'description')
        }),
        ('Dates', {
            'fields': ('date_creation', 'date_modification'),
            'classes': ('collapse',)
        }),
    )
