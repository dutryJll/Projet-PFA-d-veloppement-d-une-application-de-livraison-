import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusText = (status) => {
    const texts = {
      en_preparation: '⏳ En préparation',
      expediee: '🚚 Expédiée',
      livree: '✅ Livrée',
      annulee: '❌ Annulée',
    };
    return texts[status] || status;
  };

  return (
    <div className="orders-page">
      <nav className="navbar">
        <h1 onClick={() => navigate('/home')}>🛍️ Smart Delivery</h1>
        <div className="nav-menu">
          <button onClick={() => navigate('/home')}>Home</button>
          <button onClick={() => navigate('/orders')} className="active">
            Orders
          </button>
          <button onClick={() => navigate('/profile')}>Profile</button>
          <button
            onClick={() => {
              localStorage.clear();
              navigate('/login');
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container">
        <h2>📦 My Orders</h2>

        {loading ? (
          <div className="loading">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
            <button onClick={() => navigate('/home')}>Start Shopping</button>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <span>Order #{order._id.slice(-6)}</span>
                  <span className={`status-${order.status}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item">
                      <span>
                        {item.quantity}x {item.productId?.name || 'Product'}
                      </span>
                      <span>{(item.price * item.quantity).toFixed(2)} DT</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <strong>Total:</strong>
                  <strong>{order.total.toFixed(2)} DT</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
