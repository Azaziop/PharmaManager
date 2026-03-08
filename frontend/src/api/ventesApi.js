/**
 * Services API pour les ventes
 */

import axiosInstance from './axiosConfig';

/**
 * Récupère l'historique des ventes
 * @param {Object} params - Paramètres de filtrage (page, statut, etc.)
 * @returns {Promise<Object>} Données paginées des ventes
 */
export const fetchVentes = async (params = {}) => {
  try {
    const response = await axiosInstance.get('/ventes/', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Récupère le détail d'une vente
 * @param {number} id - ID de la vente
 * @returns {Promise<Object>} Détails de la vente avec lignes
 */
export const fetchVente = async (id) => {
  try {
    const response = await axiosInstance.get(`/ventes/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Crée une nouvelle vente
 * @param {Object} data - Données de la vente (lignes_data, notes, etc.)
 * @returns {Promise<Object>} Vente créée
 */
export const createVente = async (data) => {
  try {
    const response = await axiosInstance.post('/ventes/', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Annule une vente existante
 * @param {number} id - ID de la vente
 * @returns {Promise<Object>} Réponse d'annulation
 */
export const annulerVente = async (id) => {
  try {
    const response = await axiosInstance.post(`/ventes/${id}/annuler/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
