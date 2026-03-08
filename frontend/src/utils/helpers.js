/**
 * Fonctions utilitaires pour le frontend
 */

/**
 * Formate une date en format français
 * @param {string|Date} date - Date à formater
 * @returns {string} Date formatée
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Formate une date et heure
 * @param {string|Date} date - Date à formater
 * @returns {string} Date et heure formatées
 */
export const formatDateTime = (date) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formate un prix en euros
 * @param {number} amount - Montant
 * @returns {string} Montant formaté
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
};

/**
 * Obtient le message d'erreur d'une exception API
 * @param {Error} error - Erreur
 * @returns {string} Message d'erreur
 */
export const getErrorMessage = (error) => {
  if (error?.detail) {
    return error.detail;
  }
  if (error?.message) {
    return error.message;
  }
  if (Array.isArray(error)) {
    return error[0];
  }
  return 'Une erreur est survenue';
};

/**
 * Débounce une fonction
 * @param {Function} func - Fonction à débouncer
 * @param {number} delay - Délai en ms
 * @returns {Function} Fonction debounced
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
