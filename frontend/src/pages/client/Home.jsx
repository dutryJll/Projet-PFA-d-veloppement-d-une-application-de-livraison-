import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import './Home.css';

function Home() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories] = useState([
    'Électronique',
    'Mode',
    'Maison',
    'Beauté',
    'Sports',
    'Électroménager',
  ]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();

  // Produits de démonstration avec vraies images
  const demoProducts = [
    {
      _id: '1',
      name: 'MacBook Pro 16"',
      description: 'M3 Max chip, 48GB RAM, 1TB SSD',
      price: 4599.99,
      category: 'Électronique',
      stock: 15,
      image:
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    },
    {
      _id: '2',
      name: 'iPhone 15 Pro Max',
      description: 'Titanium design, A17 Pro chip, 256GB',
      price: 2899.99,
      category: 'Électronique',
      stock: 25,
      image:
        'https://images.unsplash.com/photo-1592286927505-b9c5c0268d3e?w=500',
    },
    {
      _id: '3',
      name: 'AirPods Pro 2',
      description: 'Active Noise Cancellation, Spatial Audio',
      price: 549.99,
      category: 'Électronique',
      stock: 50,
      image:
        'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500',
    },
    {
      _id: '4',
      name: 'Samsung 65" QLED TV',
      description: '4K Ultra HD, Smart TV, HDR10+',
      price: 1899.99,
      category: 'Électronique',
      stock: 10,
      image:
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
    },
    {
      _id: '5',
      name: 'Sony WH-1000XM5',
      description: 'Premium Wireless Noise Cancelling Headphones',
      price: 699.99,
      category: 'Électronique',
      stock: 30,
      image:
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    },
    {
      _id: '6',
      name: 'Nike Air Max 2024',
      description: 'Running shoes with superior cushioning',
      price: 349.99,
      category: 'Sports',
      stock: 40,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    },
    {
      _id: '7',
      name: 'Adidas Training Set',
      description: 'Complete workout outfit, breathable fabric',
      price: 149.99,
      category: 'Sports',
      stock: 35,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500',
    },
    {
      _id: '8',
      name: 'Leather Jacket',
      description: 'Premium genuine leather, stylish design',
      price: 399.99,
      category: 'Mode',
      stock: 20,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    },
    {
      _id: '9',
      name: 'Designer Handbag',
      description: 'Elegant leather handbag with gold accents',
      price: 599.99,
      category: 'Mode',
      stock: 15,
      image:
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    },
    {
      _id: '10',
      name: 'Swiss Watch',
      description: 'Luxury automatic watch, stainless steel',
      price: 1299.99,
      category: 'Mode',
      stock: 8,
      image:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    },
    {
      _id: '11',
      name: 'Modern Sofa',
      description: '3-seater, premium fabric, ergonomic design',
      price: 1499.99,
      category: 'Maison',
      stock: 12,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
    },
    {
      _id: '12',
      name: 'Coffee Table Set',
      description: 'Solid wood, contemporary style',
      price: 449.99,
      category: 'Maison',
      stock: 18,
      image: 'https://images.unsplash.com/photo-1551298698-66b830a4f11c?w=500',
    },
    {
      _id: '13',
      name: 'Perfume Collection',
      description: 'Premium fragrance set, 5 bottles',
      price: 299.99,
      category: 'Beauté',
      stock: 25,
      image:
        'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
    },
    {
      _id: '14',
      name: 'Makeup Kit Pro',
      description: 'Complete professional makeup set',
      price: 199.99,
      category: 'Beauté',
      stock: 30,
      image:
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
    },
    {
      _id: '15',
      name: 'Smart Washing Machine',
      description: '9kg capacity, WiFi enabled, energy efficient',
      price: 899.99,
      category: 'Électroménager',
      stock: 10,
      image:
        'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500',
    },
    {
      _id: '16',
      name: 'Smart Refrigerator',
      description: 'French door, 28 cu ft, touch screen',
      price: 2499.99,
      category: 'Électroménager',
      stock: 7,
      image:
        'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500',
    },
  ];

  const loadProducts = useCallback(async () => {
    try {
      let url = '/products?';
      if (selectedCategory) url += `category=${selectedCategory}&`;
      if (searchTerm) url += `search=${searchTerm}`;

      const response = await api.get(url);
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Erreur chargement produits:', error);
      // Utiliser les produits de démonstration si l'API échoue
      let filtered = demoProducts;

      if (selectedCategory) {
        filtered = filtered.filter((p) => p.category === selectedCategory);
      }

      if (searchTerm) {
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setProducts(filtered);
    }
  }, [selectedCategory, searchTerm]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadProducts();
  }, [loadProducts]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item._id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item._id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const items = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
        price: item.price,
      }));

      const total = getTotalPrice();

      await api.post('/orders', {
        items,
        total,
        deliveryAddress: user?.address || 'Adresse par défaut',
      });

      alert('✅ Commande passée avec succès!');
      setCart([]);
      setShowCart(false);
    } catch (error) {
      console.error('Erreur commande:', error);
      alert('❌ Erreur lors de la commande');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getCategoryIcon = (cat) => {
    const icons = {
      Électronique: '📱',
      Mode: '👕',
      Maison: '🏠',
      Beauté: '💄',
      Sports: '⚽',
      Électroménager: '🔌',
    };
    return icons[cat] || '🛍️';
  };

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <h1 onClick={() => navigate('/home')}>🛍️ Smart Delivery</h1>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>🔍</button>
          </div>

          <div className="nav-actions">
            <button className="nav-btn" onClick={() => navigate('/orders')}>
              📦 Orders
            </button>
            <button className="nav-btn" onClick={() => navigate('/contact')}>
              📧 Contact
            </button>
            <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
              🛒 Cart ({cart.length})
            </button>
            <div className="user-menu">
              <span>Hi, {user?.firstName || 'Guest'}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Categories */}
      <div className="categories-section">
        <div className="categories-container">
          <button
            className={`category-btn ${
              selectedCategory === '' ? 'active' : ''
            }`}
            onClick={() => setSelectedCategory('')}
          >
            🌟 All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${
                selectedCategory === cat ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {getCategoryIcon(cat)} {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="main-content">
        <h2>
          {selectedCategory
            ? `${getCategoryIcon(selectedCategory)} ${selectedCategory}`
            : '🌟 All Products'}
          <span className="product-count">({products.length} items)</span>
        </h2>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-badge">
                {getCategoryIcon(product.category)}
              </div>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src =
                      'https://via.placeholder.com/300x200?text=Product';
                  }}
                />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <div className="product-footer">
                  <div className="price-section">
                    <span className="price">{product.price.toFixed(2)} DT</span>
                    <span className="stock">Stock: {product.stock}</span>
                  </div>
                  <button
                    className="add-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="no-products">
            <p>😔 No products found</p>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                  <span>🛍️</span>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item._id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">
                        {item.price.toFixed(2)} DT
                      </p>
                    </div>
                    <div className="cart-item-actions">
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item._id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="total-price">
                    {getTotalPrice().toFixed(2)} DT
                  </span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
