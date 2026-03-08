/**
 * Composant pour afficher les messages d'erreur et de succès
 */

import './Alert.css';

const Alert = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  setTimeout(() => {
    if (type !== 'error') onClose?.();
  }, 4000);

  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
      {onClose && (
        <button className="alert-close" onClick={onClose}>×</button>
      )}
    </div>
  );
};

export default Alert;
