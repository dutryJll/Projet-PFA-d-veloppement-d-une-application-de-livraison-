import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import './MerchantDashboard.css';

function MerchantDashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    rating: 4.8,
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Électronique',
    stock: '',
    image: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'commercant') {
      navigate('/login');
      return;
    }

    setUser(parsedUser);
    loadProducts();
    loadStats();
  }, [navigate]);

  const loadProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Erreur chargement produits:', error);
    }
  };

  const loadStats = async () => {
    try {
      const productsResponse = await api.get('/products');
      const products = productsResponse.data.products || [];

      setStats({
        totalProducts: products.length,
        totalOrders: 0, // À implémenter
        totalRevenue: 0, // À implémenter
        rating: 4.8,
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      await api.post('/products', {
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
      });

      alert('✅ Produit ajouté avec succès!');
      setShowAddModal(false);
      setNewProduct({
        name: '',
        description: '',
        price: '',
        category: 'Électronique',
        stock: '',
        image: '',
      });
      loadProducts();
      loadStats();
    } catch (error) {
      console.error('Erreur ajout produit:', error);
      alert("❌ Erreur lors de l'ajout du produit");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await api.delete(`/products/${productId}`);
      alert('✅ Produit supprimé!');
      loadProducts();
      loadStats();
    } catch (error) {
      console.error('Erreur suppression:', error);
      alert('❌ Erreur lors de la suppression');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const categories = [
    'Électronique',
    'Mode',
    'Maison',
    'Beauté',
    'Sports',
    'Électroménager',
  ];

  return (
    <div className="merchant-dashboard">
      {/* Navbar */}
      <nav className="dashboard-navbar">
        <div className="navbar-content">
          <h1>🏪 Merchant Dashboard</h1>
          <div className="navbar-right">
            <span className="welcome-text">
              Welcome, {user?.firstName || 'Merchant'}!
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        {/* Shop Info */}
        <div className="shop-info-card">
          <div className="shop-header">
            <div className="shop-icon">🏪</div>
            <div className="shop-details">
              <h2>{user?.shopName || 'My Shop'}</h2>
              <p className="shop-email">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{stats.totalProducts}</div>
            <div className="stat-label">Total Products</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div className="stat-value">{stats.totalOrders}</div>
            <div className="stat-label">Total Orders</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-value">{stats.totalRevenue} DT</div>
            <div className="stat-label">Total Revenue</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">{stats.rating}</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>

        {/* Products Section */}
        <div className="products-section">
          <div className="section-header">
            <h2>My Products</h2>
            <button
              className="add-product-btn"
              onClick={() => setShowAddModal(true)}
            >
              + Add New Product
            </button>
          </div>

          {products.length === 0 ? (
            <div className="no-products">
              <div className="no-products-icon">📦</div>
              <p>No products yet</p>
              <p className="no-products-hint">
                Add your first product to get started!
              </p>
            </div>
          ) : (
            <div className="products-table-container">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="product-cell">
                          <img
                            src={
                              product.image || 'https://via.placeholder.com/50'
                            }
                            alt={product.name}
                            className="product-thumbnail"
                          />
                          <div>
                            <div className="product-name">{product.name}</div>
                            <div className="product-desc">
                              {product.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="category-badge">
                          {product.category}
                        </span>
                      </td>
                      <td className="price-cell">{product.price} DT</td>
                      <td>
                        <span
                          className={`stock-badge ${
                            product.stock > 10 ? 'in-stock' : 'low-stock'
                          }`}
                        >
                          {product.stock} units
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-edit" title="Edit">
                            ✏️
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteProduct(product._id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn">
              <span>📊</span>
              View Analytics
            </button>
            <button className="action-btn">
              <span>📦</span>
              Manage Orders
            </button>
            <button className="action-btn">
              <span>⚙️</span>
              Shop Settings
            </button>
            <button className="action-btn">
              <span>💬</span>
              Customer Messages
            </button>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Product</h2>
              <button
                className="modal-close"
                onClick={() => setShowAddModal(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="product-form">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  placeholder="e.g., iPhone 15 Pro"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  placeholder="Product description..."
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (DT) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    placeholder="99.99"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, stock: e.target.value })
                    }
                    placeholder="100"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  value={newProduct.image}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image: e.target.value })
                  }
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MerchantDashboard;
