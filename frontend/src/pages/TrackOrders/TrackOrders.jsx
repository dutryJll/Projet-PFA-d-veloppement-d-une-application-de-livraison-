import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './TrackOrders.css';
import api from '../../services/api';

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function TrackOrders() {
  const [orders, setOrders] = useState([]);
  const [map, setMap] = useState(null);
  const [deliveryMarker, setDeliveryMarker] = useState(null);
  const [customerMarker, setCustomerMarker] = useState(null);
  const [routeLine, setRouteLine] = useState(null);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [simulationInterval, setSimulationInterval] = useState(null);
  const [distance, setDistance] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(0);
  const navigate = useNavigate();

  // Load orders on mount
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
      // Données de démonstration si l'API échoue
      setOrders([
        {
          _id: '1',
          items: [
            { productId: { name: 'Laptop Pro' }, quantity: 1, price: 1299.99 },
            {
              productId: { name: 'Wireless Mouse' },
              quantity: 2,
              price: 29.99,
            },
          ],
          total: 1359.97,
          status: 'expediee',
          livreurId: {
            firstName: 'Mohamed',
            lastName: 'Ali',
            phone: '+216 12 345 678',
          },
        },
        {
          _id: '2',
          items: [
            { productId: { name: 'Smartphone X' }, quantity: 1, price: 899.99 },
          ],
          total: 899.99,
          status: 'en_preparation',
        },
      ]);
    }
  };

  const initMap = () => {
    const mapInstance = L.map('map').setView([36.8065, 10.1815], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(mapInstance);

    // Customer marker (red)
    const custMarker = L.marker([36.8065, 10.1815], {
      icon: L.icon({
        iconUrl:
          'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
      }),
    })
      .addTo(mapInstance)
      .bindPopup('<b>📍 Your Location</b><br>Delivery destination');

    // Delivery marker (blue)
    const delMarker = L.marker([36.8265, 10.2015], {
      icon: L.icon({
        iconUrl:
          'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
      }),
    })
      .addTo(mapInstance)
      .bindPopup('<b>🚚 Delivery Driver</b><br>On the way');

    setMap(mapInstance);
    setCustomerMarker(custMarker);
    setDeliveryMarker(delMarker);
  };

  const trackOrder = (order) => {
    setCurrentOrder(order);
    document.getElementById('mapSection').classList.add('active');

    if (!map) {
      setTimeout(initMap, 100);
    }

    setTimeout(() => {
      startGPSSimulation();
      document
        .getElementById('mapSection')
        .scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const startGPSSimulation = () => {
    if (simulationInterval) clearInterval(simulationInterval);

    let lat = 36.8265;
    let lng = 10.2015;
    const targetLat = 36.8065;
    const targetLng = 10.1815;

    // Draw route
    if (routeLine && map) map.removeLayer(routeLine);
    const newRouteLine = L.polyline(
      [
        [lat, lng],
        [targetLat, targetLng],
      ],
      { color: '#C76B85', weight: 3, opacity: 0.7, dashArray: '10, 10' }
    );
    if (map) newRouteLine.addTo(map);
    setRouteLine(newRouteLine);

    const interval = setInterval(() => {
      lat += (targetLat - lat) * 0.08;
      lng += (targetLng - lng) * 0.08;

      if (deliveryMarker) {
        deliveryMarker.setLatLng([lat, lng]);
      }

      const dist = calculateDistance(lat, lng, targetLat, targetLng);
      const time = Math.ceil(dist * 3);

      setDistance(dist);
      setEstimatedTime(time);

      if (deliveryMarker) {
        deliveryMarker.bindPopup(`
          <b>🚚 ${currentOrder?.livreurId?.firstName || 'Driver'}</b><br>
          Distance: ${dist.toFixed(2)} km<br>
          ETA: ${time} minutes
        `);
      }

      // Update route
      if (routeLine && map) map.removeLayer(routeLine);
      const updatedRoute = L.polyline(
        [
          [lat, lng],
          [targetLat, targetLng],
        ],
        { color: '#C76B85', weight: 3, opacity: 0.7, dashArray: '10, 10' }
      );
      if (map) updatedRoute.addTo(map);
      setRouteLine(updatedRoute);

      if (dist < 0.05) {
        clearInterval(interval);
        if (deliveryMarker) {
          deliveryMarker.bindPopup('<b>✅ Delivered!</b>').openPopup();
        }
        alert('🎉 Your order has been delivered successfully!');
      }
    }, 2000);

    setSimulationInterval(interval);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const closeMap = () => {
    if (simulationInterval) clearInterval(simulationInterval);
    document.getElementById('mapSection').classList.remove('active');
    setCurrentOrder(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getStatusClass = (status) => {
    const classes = {
      en_preparation: 'status-preparing',
      expediee: 'status-shipping',
      livree: 'status-delivered',
    };
    return classes[status] || 'status-preparing';
  };

  const getStatusText = (status) => {
    const texts = {
      en_preparation: 'Preparing',
      expediee: 'Out for Delivery',
      livree: 'Delivered',
      annulee: 'Cancelled',
    };
    return texts[status] || status;
  };

  return (
    <div className="track-orders-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <h1 onClick={() => navigate('/home')}>🚚 Smart Delivery</h1>
          <div className="nav-actions">
            <button className="nav-btn" onClick={() => navigate('/home')}>
              🏠 Home
            </button>
            <button className="nav-btn" onClick={() => navigate('/contact')}>
              📧 Contact
            </button>
            <button className="nav-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="track-container">
        <h1 className="page-title">Track Your Orders 📦</h1>

        {/* Orders Grid */}
        <div className="orders-grid">
          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">📦</div>
              <p>No orders yet</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-id">Order #{order._id.slice(-6)}</div>
                  <div
                    className={`order-status ${getStatusClass(order.status)}`}
                  >
                    {getStatusText(order.status)}
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <span>
                        {item.quantity}x {item.productId?.name || 'Product'}
                      </span>
                      <span>{(item.price * item.quantity).toFixed(2)} DT</span>
                    </div>
                  ))}
                </div>

                <div className="order-total">
                  <span>Total</span>
                  <span>{order.total.toFixed(2)} DT</span>
                </div>

                {order.status === 'expediee' && (
                  <button
                    className="track-btn"
                    onClick={() => trackOrder(order)}
                  >
                    📍 Track on Map
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Map Section */}
        <div className="map-section" id="mapSection">
          <div className="map-header">
            <h2 className="map-title">
              📍 Live GPS Tracking
              <span className="distance-badge">
                {distance > 0 ? `${distance.toFixed(2)} km away` : 'Loading...'}
              </span>
            </h2>
            <button className="close-map-btn" onClick={closeMap}>
              ✕ Close
            </button>
          </div>

          <div id="map"></div>

          <div className="delivery-info">
            <div className="delivery-info-item">
              <i className="fas fa-user"></i>
              <div>
                <strong>Driver</strong>
                <span>
                  {currentOrder?.livreurId?.firstName || 'Mohamed'}{' '}
                  {currentOrder?.livreurId?.lastName || 'Ali'}
                </span>
              </div>
            </div>
            <div className="delivery-info-item">
              <i className="fas fa-phone"></i>
              <div>
                <strong>Phone</strong>
                <span>
                  {currentOrder?.livreurId?.phone || '+216 12 345 678'}
                </span>
              </div>
            </div>
            <div className="delivery-info-item">
              <i className="fas fa-clock"></i>
              <div>
                <strong>Estimated Time</strong>
                <span>
                  {estimatedTime > 0
                    ? `${estimatedTime} min`
                    : 'Calculating...'}
                </span>
              </div>
            </div>
            <div className="delivery-info-item">
              <i className="fas fa-motorcycle"></i>
              <div>
                <strong>Vehicle</strong>
                <span>Motorcycle • ABC-1234</span>
              </div>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-icon completed">
                <i className="fas fa-check"></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-title">Order Confirmed</div>
                <div className="timeline-time">10:30 AM</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon completed">
                <i className="fas fa-box"></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-title">Package Prepared</div>
                <div className="timeline-time">10:45 AM</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">
                <i className="fas fa-motorcycle"></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-title">Out for Delivery</div>
                <div className="timeline-time">In progress...</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon pending">
                <i className="fas fa-home"></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-title">Delivered</div>
                <div className="timeline-time">Pending...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackOrders;
