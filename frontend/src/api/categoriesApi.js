/**
 * Services API pour les catégories
 */

import axiosInstance from './axiosConfig';

/**
 * Récupère la liste des catégories
 * @returns {Promise<Array>} Liste des catégories
 */
export const fetchCategories = async () => {
  try {
    const response = await axiosInstance.get('/categories/');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Récupère une catégorie
 * @param {number} id - ID de la catégorie
 * @returns {Promise<Object>} Détails de la catégorie
 */
export const fetchCategorie = async (id) => {
  try {
    const response = await axiosInstance.get(`/categories/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Crée une nouvelle catégorie
 * @param {Object} data - Données de la catégorie
 * @returns {Promise<Object>} Catégorie créée
 */
export const createCategorie = async (data) => {
  try {
    const response = await axiosInstance.post('/categories/', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
