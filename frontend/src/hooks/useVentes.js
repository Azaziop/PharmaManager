/**
 * Custom hook pour gérer les ventes
 */

import { useState, useEffect } from 'react';
import {
  fetchVentes,
  createVente as createVenteAPI,
  annulerVente as annulerVenteAPI,
} from '../api/ventesApi';

/**
 * Hook pour la gestion des ventes
 * @returns {Object} État et fonctions de gestion
 */
export const useVentes = () => {
  const [ventes, setVentes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadVentes();
  }, []);

  const loadVentes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVentes();
      setVentes(data.results || data);
    } catch (err) {
      setError(err.detail || 'Erreur lors du chargement des ventes');
    } finally {
      setLoading(false);
    }
  };

  const createVente = async (data) => {
    try {
      const newVente = await createVenteAPI(data);
      setVentes([newVente, ...ventes]);
      return newVente;
    } catch (err) {
      throw err;
    }
  };

  const annulerVente = async (id) => {
    try {
      const response = await annulerVenteAPI(id);
      setVentes(
        ventes.map((v) =>
          v.id === id ? { ...v, statut: 'annulee' } : v
        )
      );
      return response;
    } catch (err) {
      throw err;
    }
  };

  return {
    ventes,
    loading,
    error,
    loadVentes,
    createVente,
    annulerVente,
  };
};
