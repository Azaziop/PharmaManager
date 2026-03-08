/**
 * Configuration Axios pour les requêtes API
 */

import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter des headers personnalisés si nécessaire
axiosInstance.interceptors.request.use(
  (config) => {
    // Ajouter ici les headers d'authentification si besoin (token JWT, etc.)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers login si non authentifié (bonus futur)
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
