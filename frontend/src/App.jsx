/**
 * App principal - Navigation et layout
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import MedicamentsPage from './pages/MedicamentsPage';
import VentesPage from './pages/VentesPage';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-container">
            <Link to="/" className="navbar-brand">
              💊 PharmaManager
            </Link>
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>
          </div>
        </nav>

        <div className="app-body">
          <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
            <nav className="sidebar-nav">
              <Link to="/" className="nav-link" onClick={() => setSidebarOpen(false)}>
                📊 Tableau de bord
              </Link>
              <Link to="/medicaments" className="nav-link" onClick={() => setSidebarOpen(false)}>
                💊 Médicaments
              </Link>
              <Link to="/ventes" className="nav-link" onClick={() => setSidebarOpen(false)}>
                🧾 Ventes
              </Link>
            </nav>
          </aside>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/medicaments" element={<MedicamentsPage />} />
              <Route path="/ventes" element={<VentesPage />} />
            </Routes>
          </main>
        </div>

        <footer className="app-footer">
          <p>© 2024 PharmaManager - Développé avec React & Django REST Framework</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
