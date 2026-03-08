/**
 * Formulaire pour créer/modifier un médicament
 */

import { useState, useEffect } from 'react';
import './MedicamentForm.css';

const MedicamentForm = ({ medicament, categories, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    nom: '',
    dci: '',
    categorie: '',
    forme: '',
    dosage: '',
    prix_achat: '',
    prix_vente: '',
    stock_actuel: '',
    stock_minimum: '',
    date_expiration: '',
    ordonnance_requise: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (medicament) {
      setFormData(medicament);
    }
  }, [medicament]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    // Effacer l'erreur pour ce champ
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
    } catch (error) {
      if (error.detail) {
        setErrors({ ...errors, submit: error.detail });
      } else if (typeof error === 'object') {
        setErrors(error);
      } else {
        setErrors({ submit: error });
      }
    }
  };

  return (
    <form className="medicament-form" onSubmit={handleSubmit}>
      {errors.submit && <div className="form-error">{errors.submit}</div>}

      <div className="form-group">
        <label htmlFor="nom">Nom du médicament *</label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          required
          placeholder="Ex: Doliprane"
        />
        {errors.nom && <span className="error">{errors.nom}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="dci">DCI (Dénomination Commune) *</label>
        <input
          type="text"
          id="dci"
          name="dci"
          value={formData.dci}
          onChange={handleChange}
          required
          placeholder="Ex: Paracétamol"
        />
        {errors.dci && <span className="error">{errors.dci}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="categorie">Catégorie *</label>
          <select
            id="categorie"
            name="categorie"
            value={formData.categorie}
            onChange={handleChange}
            required
          >
            <option value="">-- Sélectionner --</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>
          {errors.categorie && <span className="error">{errors.categorie}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="forme">Forme *</label>
          <input
            type="text"
            id="forme"
            name="forme"
            value={formData.forme}
            onChange={handleChange}
            required
            placeholder="Ex: Comprimé"
          />
          {errors.forme && <span className="error">{errors.forme}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="dosage">Dosage *</label>
        <input
          type="text"
          id="dosage"
          name="dosage"
          value={formData.dosage}
          onChange={handleChange}
          required
          placeholder="Ex: 500mg"
        />
        {errors.dosage && <span className="error">{errors.dosage}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prix_achat">Prix d'achat (€) *</label>
          <input
            type="number"
            id="prix_achat"
            name="prix_achat"
            value={formData.prix_achat}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
          />
          {errors.prix_achat && <span className="error">{errors.prix_achat}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="prix_vente">Prix de vente (€) *</label>
          <input
            type="number"
            id="prix_vente"
            name="prix_vente"
            value={formData.prix_vente}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
          />
          {errors.prix_vente && <span className="error">{errors.prix_vente}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="stock_actuel">Stock actuel *</label>
          <input
            type="number"
            id="stock_actuel"
            name="stock_actuel"
            value={formData.stock_actuel}
            onChange={handleChange}
            required
            min="0"
          />
          {errors.stock_actuel && <span className="error">{errors.stock_actuel}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="stock_minimum">Stock minimum *</label>
          <input
            type="number"
            id="stock_minimum"
            name="stock_minimum"
            value={formData.stock_minimum}
            onChange={handleChange}
            required
            min="0"
          />
          {errors.stock_minimum && <span className="error">{errors.stock_minimum}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="date_expiration">Date d'expiration *</label>
        <input
          type="date"
          id="date_expiration"
          name="date_expiration"
          value={formData.date_expiration}
          onChange={handleChange}
          required
        />
        {errors.date_expiration && <span className="error">{errors.date_expiration}</span>}
      </div>

      <div className="form-group checkbox">
        <input
          type="checkbox"
          id="ordonnance_requise"
          name="ordonnance_requise"
          checked={formData.ordonnance_requise}
          onChange={handleChange}
        />
        <label htmlFor="ordonnance_requise">Ordonnance requise</label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Enregistrement...' : 'Enregistrer'}
      </button>
    </form>
  );
};

export default MedicamentForm;
