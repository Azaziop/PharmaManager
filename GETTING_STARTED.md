# Instructions de démarrage

## Démarrage Rapide

### 1. Backend (Terminal 1)

```bash
cd backend
source venv/bin/activate
python manage.py migrate
python manage.py runserver
```

**URL**: http://localhost:8000

### 2. Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

**URL**: http://localhost:5173

### 3. Tester l'API

Accédez à: http://localhost:8000/api/schema/swagger-ui/

## Chargement des données de test (Optionnel)

```bash
cd backend
source venv/bin/activate
python manage.py load_initial_data
```

Cela crée :
- 5 catégories de médicaments
- 4 médicaments avec différents stocks et alertes

## Admin Django

Créer un superutilisateur :

```bash
python manage.py createsuperuser
```

Accès: http://localhost:8000/admin/
