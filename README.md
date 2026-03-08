# PharmaManager - Application de Gestion de Pharmacie

Système complet de gestion de pharmacie avec Django REST Framework et React.

## 📋 Vue d'ensemble

PharmaManager est une application web moderne pour la gestion complète d'une pharmacie:
- **Gestion des médicaments** : Catalogue, stock, alertes automatiques
- **Suivi des ventes** : Enregistrement, historique, annulation avec réintégration du stock
- **Tableau de bord** : Vue d'ensemble en temps réel des stocks et alertes
- **API REST documentée** : Swagger/OpenAPI accessible

## 🏗️ Architecture

```
pharma-manager/
├── backend/                    # Django REST Framework API
│   ├── config/                # Configuration Django
│   ├── medicaments/           # App médicaments
│   ├── ventes/                # App ventes
│   ├── categories/            # App catégories
│   ├── manage.py
│   ├── requirements.txt
│   ├── README.md
│   └── .env.example
│
├── frontend/                  # React + Vite
│   ├── src/
│   │   ├── api/              # Services API
│   │   ├── components/       # Composants React
│   │   ├── hooks/            # Custom hooks
│   │   ├── pages/            # Pages
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── .env.example
│
└── README.md (ce fichier)
```

## 🚀 Démarrage Rapide

### Backend (Django)

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt

# Configuration PostgreSQL (optionnel)
cp .env.example .env
# Éditez .env avec vos paramètres DB

# Migrations et serveur
python manage.py migrate
python manage.py runserver
```

**API accessible sur**: `http://localhost:8000`
**Swagger UI**: `http://localhost:8000/api/schema/swagger-ui/`

### Frontend (React)

```bash
cd frontend
npm install
cp .env.example .env

npm run dev
```

**Application accessible sur**: `http://localhost:5173`

## ✨ Fonctionnalités

### 💊 Gestion des Médicaments
- ✅ CRUD complet (créer, lire, modifier, supprimer)
- ✅ Recherche et filtres
- ✅ Gestion du stock avec alertes automatiques
- ✅ Informations complètes (prix, dosage, expiration, ordonnance)

### 🧾 Gestion des Ventes
- ✅ Création de ventes avec articles multiples
- ✅ Déduction automatique du stock
- ✅ Calcul du total TTC
- ✅ Annulation avec réintégration du stock
- ✅ Historique complet

### 📊 Dashboard
- ✅ Statistiques en temps réel
- ✅ Alertes de stock bas
- ✅ Ventes du jour
- ✅ Total des ventes

### 📚 Documentation API
- ✅ Swagger UI interactif
- ✅ ReDoc pour la documentation
- ✅ Schémas OpenAPI complets
- ✅ Exemples de requêtes/réponses

## 🛠️ Stack Technique

### Backend
- **Framework**: Django 6.0
- **API**: Django REST Framework 3.16
- **Base de données**: SQLite (dev), PostgreSQL (production)
- **Documentation**: drf-spectacular
- **Python**: 3.12+

### Frontend
- **Framework**: React 18
- **Build**: Vite
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Node**: 18+

## 📖 Documentation Complète

Consultez les README détaillés pour chaque partie:

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)

## 🗂️ API Endpoints

### Médicaments
```
GET    /api/v1/medicaments/              # Liste
POST   /api/v1/medicaments/              # Créer
GET    /api/v1/medicaments/{id}/         # Détail
PUT/PATCH /api/v1/medicaments/{id}/     # Modifier
DELETE /api/v1/medicaments/{id}/        # Supprimer
GET    /api/v1/medicaments/alertes/     # Alertes stock
```

### Catégories
```
GET    /api/v1/categories/              # Liste
POST   /api/v1/categories/              # Créer
GET    /api/v1/categories/{id}/         # Détail
PUT/PATCH /api/v1/categories/{id}/     # Modifier
DELETE /api/v1/categories/{id}/        # Supprimer
```

### Ventes
```
GET    /api/v1/ventes/                  # Historique
POST   /api/v1/ventes/                  # Créer
GET    /api/v1/ventes/{id}/             # Détail
POST   /api/v1/ventes/{id}/annuler/     # Annuler
```

## ⚙️ Configuration

### Variables d'Environnement Backend

Créez un fichier `.env` à partir de `.env.example`:

```env
DEBUG=True
SECRET_KEY=your-secret-key-here
DB_ENGINE=django.db.backends.postgresql
DB_NAME=pharma_db
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
FRONTEND_URL=http://localhost:5173
```

### Variables d'Environnement Frontend

Créez un fichier `.env` à partir de `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## 📊 Clean Code & Standards

Ce projet respecte les meilleurs pratiques:

### Backend
- ✅ Docstrings sur tous les modèles, serializers, viewsets
- ✅ Nommage cohérent (snake_case, PascalCase)
- ✅ Responsabilité unique par classe
- ✅ Validation des données dans les serializers
- ✅ Gestion d'erreurs avec status codes HTTP appropriés
- ✅ Aucun secret dans le code (variables d'environnement)
- ✅ Migrations propres et versionées

### Frontend
- ✅ Séparation api/composants/pages
- ✅ Custom hooks pour logique réutilisable
- ✅ Gestion des états loading/error
- ✅ Composants courts et focalisés
- ✅ Styles organisés par composant
- ✅ Variables d'environnement pour configuration

## 🧪 Testing

### Tester l'API

#### Via Swagger UI
Rendez-vous sur `http://localhost:8000/api/schema/swagger-ui/` et testez directement.

#### Via cURL
```bash
# Créer une catégorie
curl -X POST http://localhost:8000/api/v1/categories/ \
  -H "Content-Type: application/json" \
  -d '{"nom": "Antibiotiques"}'

# Lister les médicaments
curl http://localhost:8000/api/v1/medicaments/
```

## 📝 Commits Git

Ce projet suit les conventions de commits conventionnels:

```
feat: add medicament list endpoint
fix: correct stock deduction on sale cancellation
docs: update API documentation
refactor: extract stock validation to service layer
chore: add .env.example and update gitignore
```

## 🚢 Déploiement

### Backend - Production

1. Installer dépendances production:
```bash
pip install -r requirements.txt
```

2. Configurer `.env` avec les paramètres de production
3. Collectionner les static files:
```bash
python manage.py collectstatic
```

4. Déployer avec Gunicorn, Nginx, etc.

### Frontend - Production

```bash
npm run build
# Servir le dossier `dist/` avec votre serveur HTTP
```

## 📋 Checklist Complète

- ✅ Modèles Django avec relations correctes
- ✅ Migrations propres
- ✅ API REST complète (CRUD + actions)
- ✅ Logique métier (stock, alertes, annulation)
- ✅ Documentation Swagger
- ✅ Frontend React avec pages complètes
- ✅ Gestion d'erreurs et états de chargement
- ✅ Clean code backend et frontend
- ✅ Git avec commits conventionnels
- ✅ README d'installation complets

## 🤝 Structure du Dépôt Git

```
.
├── backend/                    # Code backend
├── frontend/                   # Code frontend
├── .gitignore                  # Fichiers ignorés
└── README.md                   # Cette documentation
```

## 📞 Support & Ressources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [drf-spectacular](https://drf-spectacular.readthedocs.io/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)

## 📄 Licence

Confidentiel - SMARTHOLOL

---

**Développé dans le cadre du test technique SMARTHOLOL - Mars 2024**
