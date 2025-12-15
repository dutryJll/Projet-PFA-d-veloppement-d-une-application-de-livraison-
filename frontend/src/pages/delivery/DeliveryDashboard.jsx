import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './DeliveryDashboard.css';

function DeliveryDashboard() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    todayDeliveries: 0,
    todayEarnings: 0,
    rating: 4.9,
    totalDeliveries: 0,
  });
  const [isAvailable, setIsAvailable] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'livreur') {
      navigate('/login');
      return;
    }

    setUser(parsedUser);
    loadOrders();
  }, [navigate]);

  const loadOrders = async () => {
    try {
      // Charger toutes les commandes en cours
      const response = await api.get('/orders/my-orders');

      // Filtrer les commandes en livraison ou en préparation
      const activeOrders = response.data.filter(
        (order) =>
          order.status === 'en_preparation' || order.status === 'expediee'
      );

      setOrders(activeOrders);

      // Calculer les stats (simulation)
      setStats({
        todayDeliveries: activeOrders.length,
        todayEarnings: activeOrders.reduce(
          (sum, order) => sum + order.total * 0.15,
          0
        ),
        rating: 4.9,
        totalDeliveries: 156,
      });
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
    }
  };

  const acceptOrder = async (orderId) => {
    try {
      await api.put(`/orders/${orderId}/position`, {
        lat: 36.8165,
        lng: 10.1915,
      });

      alert('✅ Commande acceptée!');
      loadOrders();
    } catch (error) {
      console.error('Erreur acceptation:', error);
      alert("❌ Erreur lors de l'acceptation");
    }
  };

  const completeDelivery = async (orderId) => {
    try {
      // Marquer comme livrée (vous devrez ajouter cette route dans le backend)
      alert('✅ Livraison marquée comme terminée!');
      loadOrders();
    } catch (error) {
      console.error('Erreur complétion:', error);
    }
  };

  const toggleAvailability = () => {
    setIsAvailable(!isAvailable);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    const colors = {
      en_preparation: '#FFC107',
      expediee: '#2196F3',
      livree: '#4CAF50',
      annulee: '#F44336',
    };
    return colors[status] || '#999';
  };

  const getStatusText = (status) => {
    const texts = {
      en_preparation: 'En préparation',
      expediee: 'En cours',
      livree: 'Livrée',
      annulee: 'Annulée',
    };
    return texts[status] || status;
  };

  return (
    <div className="delivery-dashboard">
      {/* Navbar */}
      <nav className="dashboard-navbar">
        <div className="navbar-content">
          <h1>🚚 Delivery Dashboard</h1>
          <div className="navbar-right">
            <span className="welcome-text">
              Welcome, {user?.firstName || 'Delivery Partner'}!
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        {/* Status Toggle */}
        <div className="status-card">
          <h2>Your Status</h2>
          <div className="status-toggle-container">
            <button
              className={`status-toggle-btn ${
                isAvailable ? 'available' : 'unavailable'
              }`}
              onClick={toggleAvailability}
            >
              {isAvailable ? '🟢 Available' : '🔴 Offline'}
            </button>
            <p className="status-info">
              {isAvailable
                ? 'You are currently accepting orders'
                : "You are offline and won't receive new orders"}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{stats.todayDeliveries}</div>
            <div className="stat-label">Today's Deliveries</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-value">
              {stats.todayEarnings.toFixed(2)} DT
            </div>
            <div className="stat-label">Today's Earnings</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">{stats.rating}</div>
            <div className="stat-label">Your Rating</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-value">{stats.totalDeliveries}</div>
            <div className="stat-label">Total Deliveries</div>
          </div>
        </div>

        {/* Active Orders */}
        <div className="orders-section">
          <h2>Active Deliveries</h2>

          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">📭</div>
              <p>No active deliveries at the moment</p>
              <p className="no-orders-hint">
                {isAvailable
                  ? 'New orders will appear here automatically'
                  : 'Turn on availability to receive orders'}
              </p>
            </div>
          ) : (
            <div className="orders-grid">
              {orders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div className="order-id">Order #{order._id.slice(-6)}</div>
                    <div
                      className="order-status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {getStatusText(order.status)}
                    </div>
                  </div>

                  <div className="order-details">
                    <div className="detail-row">
                      <span className="detail-icon">👤</span>
                      <div>
                        <strong>Customer:</strong>
                        <p>Client #{order.clientId.toString().slice(-6)}</p>
                      </div>
                    </div>

                    <div className="detail-row">
                      <span className="detail-icon">📍</span>
                      <div>
                        <strong>Address:</strong>
                        <p>{order.deliveryAddress || 'Address not provided'}</p>
                      </div>
                    </div>

                    <div className="detail-row">
                      <span className="detail-icon">📦</span>
                      <div>
                        <strong>Items:</strong>
                        <p>{order.items?.length || 0} products</p>
                      </div>
                    </div>

                    <div className="detail-row">
                      <span className="detail-icon">💰</span>
                      <div>
                        <strong>Total:</strong>
                        <p className="order-total">{order.total} DT</p>
                      </div>
                    </div>
                  </div>

                  <div className="order-actions">
                    {order.status === 'en_preparation' && (
                      <button
                        className="btn-accept"
                        onClick={() => acceptOrder(order._id)}
                      >
                        Accept Delivery
                      </button>
                    )}

                    {order.status === 'expediee' && (
                      <>
                        <button
                          className="btn-navigate"
                          onClick={() =>
                            window.open(
                              `https://www.google.com/maps/search/${encodeURIComponent(
                                order.deliveryAddress
                              )}`,
                              '_blank'
                            )
                          }
                        >
                          📍 Navigate
                        </button>
                        <button
                          className="btn-complete"
                          onClick={() => completeDelivery(order._id)}
                        >
                          ✅ Mark as Delivered
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn">
              <span>📊</span>
              View Statistics
            </button>
            <button className="action-btn">
              <span>💰</span>
              Earnings History
            </button>
            <button className="action-btn">
              <span>⚙️</span>
              Settings
            </button>
            <button className="action-btn">
              <span>❓</span>
              Help & Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryDashboard;
