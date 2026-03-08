# PharmaManager - Architecture et Design

## Architecture Générale

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                     │
│  Dashboard | Médicaments | Ventes | Components          │
└───────────────────────┬─────────────────────────────────┘
                        │ Axios
                        │ http://localhost:8000/api/v1
                        ▼
┌─────────────────────────────────────────────────────────┐
│                  Backend (Django)                        │
│  ┌────────────────────────────────────────────────────┐ │
│  │ API REST (ViewSets)                                │ │
│  │ ├─ /medicaments (CRUD + alertes)                  │ │
│  │ ├─ /categories (CRUD)                             │ │
│  │ └─ /ventes (CRUD + annuler)                       │ │
│  └────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Serializers & Validation                           │ │
│  │ ├─ MedicamentDetailSerializer                     │ │
│  │ ├─ VenteDetailSerializer (avec LigneVente)       │ │
│  │ └─ CategorieSerializer                            │ │
│  └────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Models (ORM Django)                               │ │
│  │ ├─ Medicament (+ helper methods)                  │ │
│  │ ├─ Vente (auto-generate reference)                │ │
│  │ ├─ LigneVente (snapshot des prix)                 │ │
│  │ └─ Categorie                                      │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
│              PostgreSQL/SQLite Database                │
└─────────────────────────────────────────────────────────┘
```

## Flux de Données

### Créer une Vente

```
1. Utilisateur saisit les articles dans VentesPage
2. Frontend envoie POST /api/v1/ventes/
3. VenteDetailSerializer.create():
   - Crée la Vente
   - Pour chaque ligne:
     - Valide le stock du Medicament
     - Crée la LigneVente avec prix snapshot
     - Déduit le stock du Medicament
   - Calcule le total TTC
4. Response avec vente créée
5. Frontend affiche succès et réinitialise
```

### Annuler une Vente

```
1. Utilisateur clique "Annuler"
2. Frontend envoie POST /api/v1/ventes/{id}/annuler/
3. VenteViewSet.annuler():
   - Boucle sur les LigneVente
   - Réintègre le stock du Medicament
   - Marque la Vente comme annulée
4. Response confirmation
5. Frontend met à jour l'état
```

### Obtenir les Alertes

```
1. Dashboard charge au montage
2. useMedicamentsAlertes() appelle fetchMedicamentsAlertes()
3. GET /api/v1/medicaments/alertes/
4. MedicamentViewSet.alertes():
   - Filtre Medicament où stock_actuel < stock_minimum
   - Retourne les résultats
5. Frontend affiche dans Alert Section
```

## Patterns et Bonnes Pratiques

### Backend

#### Modèles
- Docstrings complètes sur chaque modèle
- Helpers methods pour logique métier (est_expire, est_sous_stock_minimum)
- Validateurs sur les champs numeriques
- Meta class avec ordering et indexes
- Soft delete avec `est_actif`

#### Serializers
- Dois valider les données entrantes
- Peut customiser les méthodes create/update
- Snapshot des données (ex: prix_unitaire dans LigneVente)
- SerializerMethodField pour données calculées

#### ViewSets
- Une responsabilité par ViewSet
- Utiliser @action pour actions personnalisées
- Documenter avec @extend_schema
- Filtrage et recherche natifs

### Frontend

#### Composants
- < 150 lignes idéalement
- Une seule responsabilité
- Props bien typées (JSDoc)
- Gestion d'erreur locale

#### Hooks
- Encapsulent la logique réutilisable
- Gèrent loading/error states
- Pas d'appels API directs (via api/)
- Retournent des objets avec plusieurs méthodes

#### Services API
- Tous les appels passent par `src/api/`
- Extraction des erreurs standardisée
- Pas de logique métier
- Pure async functions

## Structure des Dossiers

```
backend/
├── config/               # Configuration centrale
│   ├── settings.py      # Settings principaux
│   ├── settings_prod.py # Surcharge production
│   ├── urls.py          # Routage
│   └── wsgi.py
├── medicaments/         # App complète (models, views, etc)
├── ventes/
├── categories/
├── manage.py
└── requirements.txt

frontend/
├── src/
│   ├── api/            # Services API uniquement
│   ├── components/     # UI components
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page-level components
│   ├── utils/          # Helper functions
│   ├── constants/      # Application constants
│   └── App.jsx
└── vite.config.js
```

## Statuts et Codes HTTP

### Success
- 200: OK (GET, PUT, PATCH)
- 201: Created (POST)
- 204: No Content (DELETE, soft delete)

### Errors
- 400: Bad Request (validation errors)
- 401: Unauthorized (authentification)
- 403: Forbidden (permissions)
- 404: Not Found
- 422: Unprocessable Entity (business logic errors)
- 500: Server Error

## Sécurité

- ✅ Aucun secret en dur (fichiers .env)
- ✅ Variables d'environnement pour config sensibles
- ✅ CORS configuré
- ✅ Validation des inputs (serializers)
- ✅ Soft delete pour données sensibles
- ✅ Snapshots de prix dans Ventes (pas de ForeignKey)

## Performance

- ✅ Database indexes sur champs recherchés
- ✅ Pagination des listes
- ✅ Select_related/prefetch_related optimisations
- ✅ Debounce sur recherches frontend
- ✅ Lazy loading des composants

## Testing

- Tests unitaires sur modèles
- Tests d'intégration sur API
- Test cases préparés pour fixtures
- Préparation pour CI/CD

## Extensibilité

Points d'extension futurs:
- Authentification JWT (djangorestframework-simplejwt)
- Permissions utilisateurs (djangorestframework.permissions)
- Export CSV (django-extensions)
- Rappels de stock (celery tasks)
- Notifications (django-notifications)
