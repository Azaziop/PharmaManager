/**
 * Custom hook pour gérer les médicaments
 */

import { useState, useEffect } from 'react';
import {
  fetchMedicaments,
  fetchMedicamentsAlertes,
  createMedicament as createMedicamentAPI,
  updateMedicament as updateMedicamentAPI,
  deleteMedicament as deleteMedicamentAPI,
} from '../api/medicamentsApi';

/**
 * Hook pour la gestion des médicaments
 * @param {Object} filters - Filtres initiaux (search, page)
 * @returns {Object} État et fonctions de gestion
 */
export const useMedicaments = (filters = {}) => {
  const [medicaments, setMedicaments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    count: 0,
    next: null,
    previous: null,
    currentPage: 1,
  });

  useEffect(() => {
    loadMedicaments(filters);
  }, []);

  const loadMedicaments = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMedicaments(params);
      setMedicaments(data.results || data);
      if (data.count !== undefined) {
        setPagination({
          count: data.count,
          next: data.next,
          previous: data.previous,
          currentPage: params.page || 1,
        });
      }
    } catch (err) {
      setError(err.detail || 'Erreur lors du chargement des médicaments');
    } finally {
      setLoading(false);
    }
  };

  const createMedicament = async (data) => {
    try {
      const newMedicament = await createMedicamentAPI(data);
      setMedicaments([newMedicament, ...medicaments]);
      return newMedicament;
    } catch (err) {
      throw err;
    }
  };

  const updateMedicament = async (id, data) => {
    try {
      const updated = await updateMedicamentAPI(id, data);
      setMedicaments(
        medicaments.map((m) => (m.id === id ? updated : m))
      );
      return updated;
    } catch (err) {
      throw err;
    }
  };

  const deleteMedicament = async (id) => {
    try {
      await deleteMedicamentAPI(id);
      setMedicaments(medicaments.filter((m) => m.id !== id));
    } catch (err) {
      throw err;
    }
  };

  return {
    medicaments,
    loading,
    error,
    pagination,
    loadMedicaments,
    createMedicament,
    updateMedicament,
    deleteMedicament,
  };
};

/**
 * Hook pour les alertes de stock
 * @returns {Object} État et fonction de rafraîchissement
 */
export const useMedicamentsAlertes = () => {
  const [alertes, setAlertes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadAlertes();
  }, []);

  const loadAlertes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMedicamentsAlertes();
      setAlertes(data);
    } catch (err) {
      setError(err.detail || 'Erreur lors du chargement des alertes');
    } finally {
      setLoading(false);
    }
  };

  return {
    alertes,
    loading,
    error,
    loadAlertes,
  };
};
