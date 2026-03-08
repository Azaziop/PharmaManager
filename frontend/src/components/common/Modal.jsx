/**
 * Composant Modal réutilisable
 */

import './Modal.css';

const Modal = ({ isOpen, title, children, onClose, onConfirm, confirmText = 'Confirmer', cancelText = 'Annuler' }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>{cancelText}</button>
          {onConfirm && (
            <button className="btn btn-primary" onClick={onConfirm}>{confirmText}</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
