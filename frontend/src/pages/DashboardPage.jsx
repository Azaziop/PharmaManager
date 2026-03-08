/**
 * Dashboard - Vue d'ensemble du système
 */

import { useState, useEffect } from 'react';
import { useMedicaments, useMedicamentsAlertes } from '../hooks/useMedicaments';
import { useVentes } from '../hooks/useVentes';
import Alert from '../components/common/Alert';
import './DashboardPage.css';

const DashboardPage = () => {
  const { medicaments } = useMedicaments();
  const { alertes } = useMedicamentsAlertes();
  const { ventes } = useVentes();
  const [stats, setStats] = useState({
    totalMedicaments: 0,
    totalAlertes: 0,
    ventesAujourdhui: 0,
    totalVentes: 0,
  });

  useEffect(() => {
    // Calculer les statistiques
    const today = new Date().toLocaleDateString('fr-FR');
    const ventesToday = ventes.filter(
      (v) => new Date(v.date_vente).toLocaleDateString('fr-FR') === today
    ).length;

    setStats({
      totalMedicaments: medicaments.length,
      totalAlertes: alertes.length,
      ventesAujourdhui: ventesToday,
      totalVentes: ventes.length,
    });
  }, [medicaments, alertes, ventes]);

  return (
    <div className="dashboard-page">
      <h1>Tableau de Bord</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💊</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalMedicaments}</div>
            <div className="stat-label">Médicaments en stock</div>
          </div>
        </div>

        <div className="stat-card alert-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalAlertes}</div>
            <div className="stat-label">Stock faible</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{stats.ventesAujourdhui}</div>
            <div className="stat-label">Ventes aujourd'hui</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalVentes}</div>
            <div className="stat-label">Total des ventes</div>
          </div>
        </div>
      </div>

      {alertes.length > 0 && (
        <div className="alerts-section">
          <h2>Alertes de Stock</h2>
          <Alert
            type="warning"
            message={`${alertes.length} médicament(s) en stock faible`}
          />
          <div className="alerts-list">
            {alertes.map((med) => (
              <div key={med.id} className="alert-item">
                <div className="alert-info">
                  <h4>{med.nom}</h4>
                  <p>{med.dosage} - Catégorie: {med.categorie_nom}</p>
                  <p className="stock-info">
                    Stock actuel: <strong>{med.stock_actuel}</strong> / Minimum: <strong>{med.stock_minimum}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.totalMedicaments === 0 && (
        <div className="empty-state">
          <p>Commencez par ajouter des médicaments et enregistrer vos premières ventes.</p>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
