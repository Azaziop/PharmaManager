/**
 * Constantes de l'application
 */

export const API_ENDPOINTS = {
  MEDICAMENTS: '/medicaments',
  MEDICAMENTS_ALERTES: '/medicaments/alertes',
  CATEGORIES: '/categories',
  VENTES: '/ventes',
};

export const MEDICAMENT_STATUT = {
  ACTIF: true,
  INACTIF: false,
};

export const VENTE_STATUT = {
  EN_COURS: 'en_cours',
  COMPLETEE: 'completee',
  ANNULEE: 'annulee',
};

export const PAGINATION = {
  PAGE_SIZE: 20,
  DEFAULT_PAGE: 1,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erreur réseau. Veuillez vérifier votre connexion.',
  SERVER_ERROR: 'Erreur serveur. Veuillez réessayer plus tard.',
  VALIDATION_ERROR: 'Veuillez vérifier vos données.',
  NOT_FOUND: 'Ressource non trouvée.',
  UNAUTHORIZED: 'Authentification requise.',
};

export const SUCCESS_MESSAGES = {
  CREATED: 'Créé avec succès',
  UPDATED: 'Modifié avec succès',
  DELETED: 'Supprimé avec succès',
  SAVED: 'Enregistré avec succès',
};
