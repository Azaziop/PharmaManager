"""Configuration de l'interface admin Django pour les ventes."""

from django.contrib import admin
from ventes.models import Vente, LigneVente


class LigneVenteInline(admin.TabularInline):
    """Admin inline pour les lignes de vente."""
    model = LigneVente
    readonly_fields = ['sous_total']
    extra = 0


@admin.register(Vente)
class VenteAdmin(admin.ModelAdmin):
    """Admin personnalisé pour la gestion des ventes."""
    list_display = ['reference', 'date_vente', 'total_ttc', 'statut', 'nombre_articles']
    list_filter = ['statut', 'date_vente']
    search_fields = ['reference', 'notes']
    readonly_fields = ['reference', 'date_vente', 'total_ttc']
    inlines = [LigneVenteInline]
    
    fieldsets = (
        ('Informations de la vente', {
            'fields': ('reference', 'date_vente', 'statut')
        }),
        ('Totaux', {
            'fields': ('total_ttc',)
        }),
        ('Notes', {
            'fields': ('notes',),
            'classes': ('collapse',)
        }),
    )
    
    def nombre_articles(self, obj):
        """Affiche le nombre d'articles dans la vente."""
        return obj.lignes.count()
    nombre_articles.short_description = 'Articles'


@admin.register(LigneVente)
class LigneVenteAdmin(admin.ModelAdmin):
    """Admin pour les lignes de vente."""
    list_display = ['vente', 'medicament', 'quantite', 'prix_unitaire', 'sous_total']
    list_filter = ['vente__statut', 'medicament__categorie']
    search_fields = ['vente__reference', 'medicament__nom']
    readonly_fields = ['sous_total']
