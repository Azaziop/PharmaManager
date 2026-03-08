"""Configuration de l'interface admin Django pour les médicaments."""

from django.contrib import admin
from medicaments.models import Medicament


@admin.register(Medicament)
class MedicamentAdmin(admin.ModelAdmin):
    """Admin personnalisé pour la gestion des médicaments."""
    list_display = ['nom', 'dci', 'categorie', 'stock_actuel', 'prix_vente', 'est_sous_stock_minimum']
    list_filter = ['categorie', 'est_actif', 'ordonnance_requise', 'date_creation']
    search_fields = ['nom', 'dci']
    readonly_fields = ['date_creation', 'date_modification']
    
    fieldsets = (
        ('Informations de base', {
            'fields': ('nom', 'dci', 'categorie', 'forme', 'dosage')
        }),
        ('Tarification', {
            'fields': ('prix_achat', 'prix_vente')
        }),
        ('Stock', {
            'fields': ('stock_actuel', 'stock_minimum', 'date_expiration')
        }),
        ('Informations légales', {
            'fields': ('ordonnance_requise',)
        }),
        ('Gestion', {
            'fields': ('est_actif', 'date_creation', 'date_modification'),
            'classes': ('collapse',)
        }),
    )
    
    def est_sous_stock_minimum(self, obj):
        """Affiche un indicateur si le stock est sous le minimum."""
        if obj.est_sous_stock_minimum():
            return '⚠️ Stock bas'
        return '✓ OK'
    est_sous_stock_minimum.short_description = 'Alerte stock'
