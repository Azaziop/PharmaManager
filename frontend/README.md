# PharmaManager Frontend

Interface React pour le système de gestion de pharmacie.

## Stack Technique

- **Framework**: React 18
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Node**: 18+

## Installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Éditez `.env` avec l'URL de votre backend:

```
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### 3. Démarrer le serveur de développement

```bash
npm run dev
```

L'application est accessible sur `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Démarrer le serveur de développement
- `npm run build` - Créer une build de production
- `npm run preview` - Prévisualiser la build de production

## Architecture

```
src/
├── api/                          # Services API
│   ├── axiosConfig.js           # Configuration Axios
│   ├── medicamentsApi.js        # Services API médicaments
│   ├── ventesApi.js             # Services API ventes
│   └── categoriesApi.js         # Services API catégories
├── components/
│   ├── common/                  # Composants réutilisables
│   │   ├── Modal.jsx
│   │   ├── Alert.jsx
│   │   └── ...
│   ├── medicaments/             # Composants spécifiques
│   │   └── MedicamentForm.jsx
│   └── ventes/                  # Composants ventes
├── hooks/                       # Custom React hooks
│   ├── useMedicaments.js
│   └── useVentes.js
├── pages/                       # Pages de l'application
│   ├── DashboardPage.jsx
│   ├── MedicamentsPage.jsx
│   └── VentesPage.jsx
├── App.jsx                      # Composant principal
└── main.jsx                     # Point d'entrée
```

## Fonctionnalités

### Dashboard
- Vue d'ensemble des statistiques (nombre de médicaments, alertes, ventes)
- Affichage des alertes de stock bas
- Indicateurs en temps réel

### Gestion des Médicaments
- Liste paginée des médicaments avec recherche
- Indicateurs visuels pour les stocks bas
- Formulaire d'ajout/modification
- Soft delete des médicaments
- Filtres par catégorie

### Gestion des Ventes
- Création de ventes avec articles multiples
- Déduction automatique du stock
- Calcul du total TTC
- Annulation de ventes avec réintégration du stock
- Historique des ventes

## Gestion des États

### useMedicaments Hook
```javascript
const {
  medicaments,    // Liste des médicaments
  loading,        // État de chargement
  error,          // Messages d'erreur
  pagination,     // Infos pagination
  loadMedicaments,// Fonction de chargement
  createMedicament,
  updateMedicament,
  deleteMedicament
} = useMedicaments();
```

### useVentes Hook
```javascript
const {
  ventes,         // Liste des ventes
  loading,        // État de chargement
  error,          // Messages d'erreur
  loadVentes,     // Fonction de chargement
  createVente,
  annulerVente
} = useVentes();
```

## Gestion des Erreurs

Tous les appels API incluent une gestion d'erreurs:
- Messages d'erreur clairs pour l'utilisateur
- Distinction entre erreurs de validation et erreurs serveur
- Composant Alert pour notifications

## Configuration CORS

La configuration Axios est dans `src/api/axiosConfig.js`. Les erreurs CORS doivent être gérées côté backend avec les headers appropriés.

## Styles

Les styles sont organisés par composant:
- Chaque composant a un fichier `.css` associé
- CSS personnalisé (pas de framework CSS)
- Responsive design avec media queries

## Development Best Practices

### Séparation des responsabilités
- ✅ Les composants ne font **pas** d'appels API directs
- ✅ Tous les appels passent par `src/api/`
- ✅ La logique réutilisable est dans les hooks
- ✅ Les styles sont séparés des composants

### Composants courts et focalisés
- Les composants font une seule chose
- Idéalement < 150 lignes par composant
- Nommage clair en PascalCase

### Gestion des états
- États d'erreur gérés pour chaque requête
- États de chargement visibles
- Feedback utilisateur clair

## Variables d'Environnement

`.env.example` contient le template pour les variables requises:

```
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## Déploiement

### Build pour production
```bash
npm run build
```

Cela crée un dossier `dist/` avec l'application optimisée.

### Servir avec un serveur HTTP
```bash
npm install -g serve
serve -s dist
```

## Troubleshooting

### Erreurs CORS
Assurez-vous que le backend accepte les requêtes depuis `http://localhost:5173`

### Erreurs de connexion API
Vérifiez que `VITE_API_BASE_URL` pointe vers le bon serveur Django

### Port 5173 déjà utilisé
```bash
npm run dev -- --port 3000
```

## Support

Pour plus de détails:
- [Documentation Vite](https://vitejs.dev/)
- [Documentation React](https://react.dev/)
- [Documentation React Router](https://reactrouter.com/)
- [Documentation Axios](https://axios-http.com/)
