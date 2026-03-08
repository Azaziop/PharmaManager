/**
 * Services API pour les médicaments
 */

import axiosInstance from './axiosConfig';

/**
 * Récupère la liste paginée des médicaments
 * @param {Object} params - Paramètres de filtrage (search, page, ordering)
 * @returns {Promise<Object>} Données paginées des médicaments
 */
export const fetchMedicaments = async (params = {}) => {
  try {
    const response = await axiosInstance.get('/medicaments/', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Récupère les médicaments dont le stock est sous le minimum
 * @returns {Promise<Array>} Liste des médicaments en alerte
 */
export const fetchMedicamentsAlertes = async () => {
  try {
    const response = await axiosInstance.get('/medicaments/alertes/');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Récupère le détail d'un médicament
 * @param {number} id - ID du médicament
 * @returns {Promise<Object>} Détails du médicament
 */
export const fetchMedicament = async (id) => {
  try {
    const response = await axiosInstance.get(`/medicaments/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Crée un nouveau médicament
 * @param {Object} data - Données du médicament
 * @returns {Promise<Object>} Médicament créé
 */
export const createMedicament = async (data) => {
  try {
    const response = await axiosInstance.post('/medicaments/', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Modifie un médicament existant
 * @param {number} id - ID du médicament
 * @param {Object} data - Données à mettre à jour
 * @returns {Promise<Object>} Médicament modifié
 */
export const updateMedicament = async (id, data) => {
  try {
    const response = await axiosInstance.patch(`/medicaments/${id}/`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Supprime un médicament (soft delete)
 * @param {number} id - ID du médicament
 * @returns {Promise<void>}
 */
export const deleteMedicament = async (id) => {
  try {
    await axiosInstance.delete(`/medicaments/${id}/`);
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
