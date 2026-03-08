#!/bin/bash
# Script pour démarrer le projet en local

echo "🏥 PharmaManager - Démarrage du projet"
echo "======================================"

# Démarrer le backend
echo "🚀 Démarrage du backend Django..."
cd backend
source venv/bin/activate
python manage.py migrate
python manage.py runserver &
BACKEND_PID=$!

# Attendre que le serveur démarre
sleep 2

# Démarrer le frontend
echo "⚛️  Démarrage du frontend React..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Application lancée!"
echo "📱 Frontend: http://localhost:5173"
echo "🔌 Backend: http://localhost:8000"
echo "📚 Swagger: http://localhost:8000/api/schema/swagger-ui/"
echo ""
echo "Pour arrêter: Ctrl+C"

# Attendre les processus
wait
