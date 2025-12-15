import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api'; // ← Vérifiez ce chemin !
import './Register.css';

function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    role: 'client',
    shopName: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      console.log("📤 Envoi de la requête d'inscription...");

      const response = await api.post('/auth/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        address: formData.address,
        role: formData.role,
        shopName: formData.shopName,
      });

      console.log('✅ Réponse reçue:', response.data);

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      const userRole = response.data.user.role;

      if (userRole === 'commercant') {
        navigate('/merchant-dashboard');
      } else if (userRole === 'livreur') {
        navigate('/delivery-dashboard');
      } else {
        navigate('/home');
      }
    } catch (err) {
      console.error('❌ Erreur inscription:', err);
      setError(err.response?.data?.error || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <div className="image-overlay">
          <h1>🚀 Join Smart Delivery</h1>
          <p>Start Your Shopping Journey Today</p>
          <div className="benefits">
            <div className="benefit">🎁 Exclusive Deals</div>
            <div className="benefit">🚚 Free Shipping</div>
            <div className="benefit">💯 Quality Guaranteed</div>
            <div className="benefit">⚡ Lightning Fast</div>
          </div>
        </div>
      </div>

      <div className="register-right">
        <div className="register-form-container">
          <h2>Create Account</h2>
          <p className="subtitle">Join thousands of happy shoppers</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+216 20 123 456"
              />
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street, Tunis"
              />
            </div>

            <div className="form-group">
              <label>Select Your Role</label>
              <div className="role-selector">
                <label
                  className={`role-option ${
                    formData.role === 'client' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="client"
                    checked={formData.role === 'client'}
                    onChange={handleChange}
                  />
                  <div>🛒 Client</div>
                </label>

                <label
                  className={`role-option ${
                    formData.role === 'commercant' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="commercant"
                    checked={formData.role === 'commercant'}
                    onChange={handleChange}
                  />
                  <div>🏪 Merchant</div>
                </label>

                <label
                  className={`role-option ${
                    formData.role === 'livreur' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="livreur"
                    checked={formData.role === 'livreur'}
                    onChange={handleChange}
                  />
                  <div>🚚 Delivery</div>
                </label>
              </div>
            </div>

            {formData.role === 'commercant' && (
              <div className="form-group">
                <label>Shop Name</label>
                <input
                  type="text"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  placeholder="Your Shop Name"
                  required
                />
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="login-link">
            Already have an account? <a href="/login">Sign In</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
