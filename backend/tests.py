"""
Configuration pour les tests Django
"""

from django.test import TestCase, APITestCase
from rest_framework.test import APIClient
from rest_framework import status
from categories.models import Categorie
from medicaments.models import Medicament
from datetime import date, timedelta


class CategorieAPITestCase(APITestCase):
    """Tests pour l'API Catégories"""

    def setUp(self):
        self.client = APIClient()
        self.categorie_data = {
            'nom': 'Antibiotiques',
            'description': 'Médicaments antibactériens'
        }

    def test_create_categorie(self):
        """Test création d'une catégorie"""
        response = self.client.post('/api/v1/categories/', self.categorie_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Categorie.objects.count(), 1)
        self.assertEqual(Categorie.objects.get().nom, 'Antibiotiques')

    def test_list_categories(self):
        """Test listage des catégories"""
        Categorie.objects.create(**self.categorie_data)
        response = self.client.get('/api/v1/categories/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreater(len(response.data), 0)

    def test_retrieve_categorie(self):
        """Test récupération d'une catégorie"""
        categorie = Categorie.objects.create(**self.categorie_data)
        response = self.client.get(f'/api/v1/categories/{categorie.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['nom'], 'Antibiotiques')


class MedicamentModelTestCase(TestCase):
    """Tests pour le modèle Medicament"""

    def setUp(self):
        self.categorie = Categorie.objects.create(nom='Test')
        self.medicament = Medicament.objects.create(
            nom='Test Med',
            dci='Test DCI',
            categorie=self.categorie,
            forme='Comprimé',
            dosage='500mg',
            prix_achat=1.0,
            prix_vente=2.0,
            stock_actuel=5,
            stock_minimum=10,
            date_expiration=date.today() + timedelta(days=365)
        )

    def test_medicament_creation(self):
        """Test création d'un médicament"""
        self.assertTrue(self.medicament.id)
        self.assertEqual(self.medicament.nom, 'Test Med')

    def test_est_sous_stock_minimum(self):
        """Test vérification du stock minimum"""
        self.assertTrue(self.medicament.est_sous_stock_minimum())

    def test_est_expire(self):
        """Test vérification de l'expiration"""
        self.assertFalse(self.medicament.est_expire())
