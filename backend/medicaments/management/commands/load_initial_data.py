"""
Fixture pour initialiser des données de test dans la base de données.
"""

import json
from django.core.management.base import BaseCommand
from categories.models import Categorie
from medicaments.models import Medicament
from datetime import date, timedelta


class Command(BaseCommand):
    help = 'Charge les données de test initiales'

    def handle(self, *args, **options):
        # Créer les catégories
        categories_data = [
            {'nom': 'Antibiotiques', 'description': 'Médicaments antibactériens'},
            {'nom': 'Antalgiques', 'description': 'Médicaments contre la douleur'},
            {'nom': 'Antiinflammatoires', 'description': 'Anti-inflammatoires et antirhumatismaux'},
            {'nom': 'Antihistaminiques', 'description': 'Médicaments antiallergiques'},
            {'nom': 'Antiviraux', 'description': 'Médicaments antiviraux'},
        ]

        for cat_data in categories_data:
            cat, created = Categorie.objects.get_or_create(
                nom=cat_data['nom'],
                defaults={'description': cat_data['description']}
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Catégorie créée: {cat.nom}'))

        # Créer les médicaments
        antibiotiques = Categorie.objects.get(nom='Antibiotiques')
        antalgiques = Categorie.objects.get(nom='Antalgiques')
        antiinflammatoires = Categorie.objects.get(nom='Antiinflammatoires')

        medicaments_data = [
            {
                'nom': 'Amoxicilline',
                'dci': 'Amoxicilline trihydratée',
                'categorie': antibiotiques,
                'forme': 'Comprimé',
                'dosage': '500mg',
                'prix_achat': 0.15,
                'prix_vente': 0.45,
                'stock_actuel': 150,
                'stock_minimum': 20,
                'date_expiration': date.today() + timedelta(days=365),
                'ordonnance_requise': True,
            },
            {
                'nom': 'Doliprane',
                'dci': 'Paracétamol',
                'categorie': antalgiques,
                'forme': 'Comprimé',
                'dosage': '500mg',
                'prix_achat': 0.08,
                'prix_vente': 0.30,
                'stock_actuel': 5,
                'stock_minimum': 50,
                'date_expiration': date.today() + timedelta(days=365),
                'ordonnance_requise': False,
            },
            {
                'nom': 'Ibuprofène',
                'dci': 'Ibuprofène',
                'categorie': antiinflammatoires,
                'forme': 'Comprimé',
                'dosage': '200mg',
                'prix_achat': 0.10,
                'prix_vente': 0.40,
                'stock_actuel': 200,
                'stock_minimum': 30,
                'date_expiration': date.today() + timedelta(days=365),
                'ordonnance_requise': False,
            },
            {
                'nom': 'Clamoxyl',
                'dci': 'Amoxicilline',
                'categorie': antibiotiques,
                'forme': 'Sirop',
                'dosage': '250mg/5ml',
                'prix_achat': 0.20,
                'prix_vente': 0.75,
                'stock_actuel': 8,
                'stock_minimum': 15,
                'date_expiration': date.today() + timedelta(days=180),
                'ordonnance_requise': True,
            },
        ]

        for med_data in medicaments_data:
            med, created = Medicament.objects.get_or_create(
                nom=med_data['nom'],
                defaults=med_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Médicament créé: {med.nom}'))

        self.stdout.write(self.style.SUCCESS('\n✅ Données de test chargées avec succès!'))
