/**
 * Page Ventes - Enregistrement et suivi des ventes
 */

import { useState } from 'react';
import { useVentes } from '../hooks/useVentes';
import { useMedicaments } from '../hooks/useMedicaments';
import { fetchCategories } from '../api/categoriesApi';
import Modal from '../components/common/Modal';
import Alert from '../components/common/Alert';
import './VentesPage.css';

const VentesPage = () => {
  const { ventes, loading, createVente, annulerVente } = useVentes();
  const { medicaments } = useMedicaments();
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [lignes, setLignes] = useState([]);
  const [notes, setNotes] = useState('');
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  // Charger les catégories
  useState(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  const handleAddLigne = () => {
    setLignes([...lignes, { medicament: '', quantite: 1, prix_unitaire: 0 }]);
  };

  const handleRemoveLigne = (index) => {
    setLignes(lignes.filter((_, i) => i !== index));
  };

  const handleLigneChange = (index, field, value) => {
    const newLignes = [...lignes];
    newLignes[index][field] = value;

    // Auto-remplir le prix quand on sélectionne un médicament
    if (field === 'medicament') {
      const med = medicaments.find((m) => m.id === parseInt(value));
      if (med) {
        newLignes[index].prix_unitaire = med.prix_vente;
      }
    }

    setLignes(newLignes);
  };

  const calculateTotal = () => {
    return lignes.reduce((sum, ligne) => {
      return sum + (ligne.quantite * ligne.prix_unitaire || 0);
    }, 0).toFixed(2);
  };

  const handleSubmit = async () => {
    if (lignes.length === 0) {
      setAlert({ type: 'error', message: 'Ajoutez au moins une ligne' });
      return;
    }

    // Valider que tous les champs sont remplis
    for (let ligne of lignes) {
      if (!ligne.medicament || !ligne.quantite || !ligne.prix_unitaire) {
        setAlert({ type: 'error', message: 'Complétez tous les champs' });
        return;
      }
    }

    setSubmitting(true);
    try {
      const data = {
        lignes_data: lignes.map((ligne) => ({
          medicament: parseInt(ligne.medicament),
          quantite: parseInt(ligne.quantite),
          prix_unitaire: parseFloat(ligne.prix_unitaire),
        })),
        notes,
        statut: 'completee',
      };

      await createVente(data);
      setAlert({ type: 'success', message: 'Vente enregistrée avec succès' });
      setShowModal(false);
      setLignes([]);
      setNotes('');
    } catch (error) {
      setAlert({ type: 'error', message: error.detail || error[0] || 'Erreur lors de la vente' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelVente = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler cette vente ?')) {
      try {
        await annulerVente(id);
        setAlert({ type: 'success', message: 'Vente annulée et stock réintégré' });
      } catch (error) {
        setAlert({ type: 'error', message: error.detail || 'Erreur lors de l\'annulation' });
      }
    }
  };

  return (
    <div className="ventes-page">
      <div className="page-header">
        <h1>Gestion des Ventes</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ➕ Nouvelle vente
        </button>
      </div>

      {alert.message && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ type: '', message: '' })}
        />
      )}

      {loading ? (
        <div className="loading">Chargement des ventes...</div>
      ) : ventes.length === 0 ? (
        <div className="empty-state">
          <p>Aucune vente enregistrée. Commencez par en créer une.</p>
        </div>
      ) : (
        <div className="ventes-table-wrapper">
          <table className="ventes-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Date</th>
                <th>Articles</th>
                <th>Total</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ventes.map((vente) => (
                <tr key={vente.id}>
                  <td>{vente.reference}</td>
                  <td>{new Date(vente.date_vente).toLocaleDateString('fr-FR')}</td>
                  <td>{vente.nombre_articles}</td>
                  <td>{vente.total_ttc}€</td>
                  <td>
                    <span className={`badge badge-${vente.statut === 'completee' ? 'success' : 'secondary'}`}>
                      {vente.statut}
                    </span>
                  </td>
                  <td>
                    {vente.statut !== 'annulee' && (
                      <button
                        className="btn-small btn-delete"
                        onClick={() => handleCancelVente(vente.id)}
                        title="Annuler la vente"
                      >
                        ❌
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={showModal} title="Nouvelle vente" onClose={() => setShowModal(false)}>
        <div className="vente-form">
          <div className="form-section">
            <h3>Articles de la vente</h3>
            <div className="lignes-container">
              {lignes.map((ligne, index) => (
                <div key={index} className="ligne-row">
                  <select
                    value={ligne.medicament}
                    onChange={(e) => handleLigneChange(index, 'medicament', e.target.value)}
                    className="form-control"
                  >
                    <option value="">-- Sélectionner un médicament --</option>
                    {medicaments.map((med) => (
                      <option key={med.id} value={med.id}>
                        {med.nom} ({med.dosage}) - Stock: {med.stock_actuel}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={ligne.quantite}
                    onChange={(e) => handleLigneChange(index, 'quantite', e.target.value)}
                    className="form-control"
                    placeholder="Quantité"
                  />

                  <input
                    type="number"
                    step="0.01"
                    value={ligne.prix_unitaire}
                    onChange={(e) => handleLigneChange(index, 'prix_unitaire', e.target.value)}
                    className="form-control"
                    placeholder="Prix"
                  />

                  <div className="ligne-total">
                    {(ligne.quantite * ligne.prix_unitaire || 0).toFixed(2)}€
                  </div>

                  <button
                    className="btn-small btn-delete"
                    onClick={() => handleRemoveLigne(index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <button className="btn btn-secondary" onClick={handleAddLigne}>
              + Ajouter un article
            </button>
          </div>

          <div className="form-section">
            <label>Notes optionnelles</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-control"
              rows="3"
              placeholder="Remarques sur la vente..."
            />
          </div>

          <div className="total-section">
            <h3>Total: <span>{calculateTotal()}€</span></h3>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
              Annuler
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting || lignes.length === 0}
            >
              {submitting ? 'Enregistrement...' : 'Enregistrer la vente'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default VentesPage;
