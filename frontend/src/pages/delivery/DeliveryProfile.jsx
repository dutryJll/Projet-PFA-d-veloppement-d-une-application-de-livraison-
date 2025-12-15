import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DeliveryProfile.css';

function DeliveryProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.role !== 'livreur') {
        navigate('/login');
        return;
      }
      setUser(parsedUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return <div>Chargement...</div>;

  return (
    <div className="delivery-profile">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1>🚚 Dashboard Livreur</h1>
          <div className="nav-actions">
            <button
              className="nav-btn"
              onClick={() => navigate('/delivery-dashboard')}
            >
              🏠 Dashboard
            </button>
            <button
              className="nav-btn active"
              onClick={() => navigate('/delivery-profile')}
            >
              👤 Profil
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
        </div>
      </nav>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.firstName?.charAt(0)}
              {user.lastName?.charAt(0)}
            </div>
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p className="role-badge">🚚 Livreur</p>
          </div>

          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">📧 Email:</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">📱 Téléphone:</span>
              <span className="info-value">
                {user.phone || 'Non renseigné'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">📍 Adresse:</span>
              <span className="info-value">
                {user.address || 'Non renseignée'}
              </span>
            </div>
          </div>

          <div className="profile-actions">
            <button className="edit-btn">✏️ Modifier le profil</button>
            <button className="danger-btn" onClick={handleLogout}>
              🚪 Déconnexion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryProfile;
