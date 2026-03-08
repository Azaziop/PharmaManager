# PharmaManager Backend

Backend Django REST Framework pour le système de gestion de pharmacie.

## Stack Technique

- **Framework**: Django 6.0
- **API REST**: Django REST Framework 3.16
- **Base de données**: PostgreSQL (configurable)
- **Documentation API**: Swagger (drf-spectacular)
- **Python**: 3.12+

## Installation

### 1. Cloner le dépôt et naviguer au backend

```bash
cd backend
```

### 2. Créer et activer l'environnement virtuel

```bash
python3 -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate
```

### 3. Installer les dépendances

```bash
pip install -r requirements.txt
```

### 4. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Éditez `.env` avec vos configurations (base de données, SECRET_KEY, etc.)

### 5. Exécuter les migrations

```bash
python manage.py migrate
```

### 6. Créer un superutilisateur (optionnel)

```bash
python manage.py createsuperuser
```

### 7. Démarrer le serveur

```bash
python manage.py runserver
```

L'API est maintenant accessible sur `http://localhost:8000`

## Documentation API

La documentation Swagger est accessible sur:
- **Swagger UI**: http://localhost:8000/api/schema/swagger-ui/
- **ReDoc**: http://localhost:8000/api/schema/redoc/
- **Schema JSON**: http://localhost:8000/api/schema/

## Endpoints Principaux

### Médicaments
- `GET /api/v1/medicaments/` - Liste des médicaments
- `POST /api/v1/medicaments/` - Créer un médicament
- `GET /api/v1/medicaments/{id}/` - Détail d'un médicament
- `PUT/PATCH /api/v1/medicaments/{id}/` - Modifier un médicament
- `DELETE /api/v1/medicaments/{id}/` - Soft delete
- `GET /api/v1/medicaments/alertes/` - Médicaments sous stock minimum

### Catégories
- `GET /api/v1/categories/` - Liste des catégories
- `POST /api/v1/categories/` - Créer une catégorie
- `GET /api/v1/categories/{id}/` - Détail d'une catégorie
- `PUT/PATCH /api/v1/categories/{id}/` - Modifier une catégorie
- `DELETE /api/v1/categories/{id}/` - Supprimer une catégorie

### Ventes
- `GET /api/v1/ventes/` - Historique des ventes
- `POST /api/v1/ventes/` - Enregistrer une vente
- `GET /api/v1/ventes/{id}/` - Détail d'une vente
- `POST /api/v1/ventes/{id}/annuler/` - Annuler une vente

## Développement

### Créer les migrations après modification des modèles

```bash
python manage.py makemigrations
python manage.py migrate
```

### Accéder à l'interface admin

```
http://localhost:8000/admin/
```

Connectez-vous avec les identifiants du superutilisateur créé lors de l'installation.

## Architecture

```
backend/
├── config/              # Configuration principale du projet
│   ├── settings.py      # Settings Django
│   ├── urls.py          # URLs racine
│   └── wsgi.py
├── medicaments/         # App gestion des médicaments
├── ventes/              # App gestion des ventes
├── categories/          # App catégories
├── requirements.txt     # Dépendances Python
├── manage.py            # CLI Django
└── .env.example         # Variables d'environnement exemple
```

## Variables d'Environnement (.env)

```
# Debug
DEBUG=True
SECRET_KEY=votre-secret-key-changez-en-production

# Database
DB_ENGINE=django.db.backends.postgresql
DB_NAME=pharma_db
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432

# Frontend
FRONTEND_URL=http://localhost:5173
```

## Migrations

Toutes les migrations sont versionnées dans `{app}/migrations/`. Assurez-vous de:
- Créer une migration après chaque modification de modèle
- Vérifier que les migrations peuvent s'appliquer sans erreur
- Committer les fichiers de migration

## Clean Code

Ce projet respecte les standards:
- ✅ Docstrings sur tous les modèles, serializers et viewsets
- ✅ Nommage snake_case pour variables/fonctions, PascalCase pour classes
- ✅ Responsabilité unique des views/viewsets
- ✅ Utilisation de ViewSets DRF
- ✅ Validation des données dans les serializers
- ✅ Gestion d'erreurs avec status codes HTTP appropriés
- ✅ Aucun secret dans le code (utilisation de .env)

## Tester l'API

### Avec curl

```bash
# Créer une catégorie
curl -X POST http://localhost:8000/api/v1/categories/ \
  -H "Content-Type: application/json" \
  -d '{"nom": "Antibiotiques", "description": "Médicaments antibiotiques"}'

# Lister les médicaments
curl http://localhost:8000/api/v1/medicaments/

# Voir les alertes de stock
curl http://localhost:8000/api/v1/medicaments/alertes/
```

### Avec Swagger UI

Rendez-vous sur http://localhost:8000/api/schema/swagger-ui/ et testez directement depuis l'interface.

## Support

Pour les problèmes de configuration ou de déploiement, consultez:
- [Documentation Django](https://docs.djangoproject.com/)
- [Documentation DRF](https://www.django-rest-framework.org/)
- [Documentation drf-spectacular](https://drf-spectacular.readthedocs.io/)
