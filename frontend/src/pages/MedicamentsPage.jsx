/**
 * Page Médicaments - Gestion complète des médicaments
 */

import { useState } from 'react';
import { useMedicaments } from '../hooks/useMedicaments';
import { fetchCategories } from '../api/categoriesApi';
import MedicamentForm from '../components/medicaments/MedicamentForm';
import Modal from '../components/common/Modal';
import Alert from '../components/common/Alert';
import './MedicamentsPage.css';

const MedicamentsPage = () => {
  const { medicaments, loading, error, createMedicament, updateMedicament, deleteMedicament } = useMedicaments();
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingMedicament, setEditingMedicament] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  // Charger les catégories
  useState(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  const filteredMedicaments = medicaments.filter(
    (med) =>
      med.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.dci.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingId(null);
    setEditingMedicament(null);
    setShowModal(true);
  };

  const handleEdit = (medicament) => {
    setEditingId(medicament.id);
    setEditingMedicament(medicament);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce médicament ?')) {
      try {
        await deleteMedicament(id);
        setAlert({ type: 'success', message: 'Médicament supprimé avec succès' });
      } catch (error) {
        setAlert({ type: 'error', message: error.detail || 'Erreur lors de la suppression' });
      }
    }
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingId) {
        await updateMedicament(editingId, formData);
        setAlert({ type: 'success', message: 'Médicament modifié avec succès' });
      } else {
        await createMedicament(formData);
        setAlert({ type: 'success', message: 'Médicament créé avec succès' });
      }
      setShowModal(false);
    } catch (error) {
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="medicaments-page">
      <div className="page-header">
        <h1>Gestion des Médicaments</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          ➕ Ajouter un médicament
        </button>
      </div>

      {alert.message && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ type: '', message: '' })}
        />
      )}

      {error && (
        <Alert
          type="error"
          message={error}
          onClose={() => {}}
        />
      )}

      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher par nom ou DCI..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading">Chargement des médicaments...</div>
      ) : filteredMedicaments.length === 0 ? (
        <div className="empty-state">
          <p>Aucun médicament trouvé. Commencez par en ajouter un.</p>
        </div>
      ) : (
        <div className="medicaments-table-wrapper">
          <table className="medicaments-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>DCI</th>
                <th>Catégorie</th>
                <th>Dosage</th>
                <th>Stock</th>
                <th>Alerte</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMedicaments.map((med) => (
                <tr key={med.id} className={med.alerte_stock ? 'row-alert' : ''}>
                  <td>{med.nom}</td>
                  <td>{med.dci}</td>
                  <td>{med.categorie_nom}</td>
                  <td>{med.dosage}</td>
                  <td className="stock-cell">
                    {med.stock_actuel}
                    {med.stock_minimum && (
                      <span className="stock-min">/ Min: {med.stock_minimum}</span>
                    )}
                  </td>
                  <td>
                    {med.alerte_stock ? (
                      <span className="badge badge-warning">⚠️ Bas</span>
                    ) : (
                      <span className="badge badge-success">✓ OK</span>
                    )}
                  </td>
                  <td>{med.prix_vente}€</td>
                  <td className="actions-cell">
                    <button
                      className="btn-small btn-edit"
                      onClick={() => handleEdit(med)}
                      title="Modifier"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-small btn-delete"
                      onClick={() => handleDelete(med.id)}
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={showModal}
        title={editingId ? 'Modifier le médicament' : 'Ajouter un médicament'}
        onClose={() => setShowModal(false)}
      >
        <MedicamentForm
          medicament={editingMedicament}
          categories={categories}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      </Modal>
    </div>
  );
};

export default MedicamentsPage;
