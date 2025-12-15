import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Comptes de test valides
  const validTestAccounts = {
    'client@test.com': { password: 'password123', role: 'client' },
    'commercant@test.com': { password: 'password123', role: 'commercant' },
    'livreur@test.com': { password: 'password123', role: 'livreur' },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('📤 Envoi de la requête de connexion...');

      // Vérifier d'abord si c'est un compte de test
      const testAccount = validTestAccounts[email];

      if (testAccount && testAccount.password === password) {
        // Connexion avec compte de test (mode démo)
        console.log('✅ Connexion réussie avec compte de test!');

        localStorage.setItem('token', 'demo-token-' + Date.now());
        localStorage.setItem(
          'user',
          JSON.stringify({
            email: email,
            role: testAccount.role,
          })
        );

        // Redirection selon le rôle
        if (testAccount.role === 'commercant') {
          navigate('/merchant-dashboard');
        } else if (testAccount.role === 'livreur') {
          navigate('/delivery-dashboard');
        } else {
          navigate('/home');
        }
      } else {
        // Tentative de connexion avec l'API réelle
        const response = await api.post('/auth/login', {
          email,
          password,
        });

        console.log('✅ Réponse API reçue:', response.data);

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
      }
    } catch (err) {
      console.error('❌ Erreur connexion:', err);
      setError(
        err.response?.data?.error ||
          'Email ou mot de passe incorrect. Utilisez un des comptes de test.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fillTestAccount = (testEmail, testPassword) => {
    setEmail(testEmail);
    setPassword(testPassword);
    setError('');
  };

  return (
    <div className="login-page">
      {/* GAUCHE - Image avec overlay */}
      <div className="login-left">
        <div className="image-overlay">
          <div className="logo-container">
            <h1>🛍️ Smart Delivery</h1>
          </div>
          <p className="tagline">Your Ultimate Shopping Experience</p>
          {/* SUPPRIMÉ: Les features blanches */}
        </div>
      </div>

      {/* DROITE - Formulaire */}
      <div className="login-right">
        <div className="login-form-container">
          <h2>Welcome Back!</h2>
          <p className="subtitle">Sign in to continue shopping</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <p className="signup-link">
            Don't have an account? <a href="/register">Sign Up</a>
          </p>

          <div className="demo-accounts">
            <p className="demo-title">🧪 Test Accounts:</p>
            <div
              className="demo-item"
              onClick={() => fillTestAccount('client@test.com', 'password123')}
            >
              <strong>Client:</strong> client@test.com / password123
            </div>
            <div
              className="demo-item"
              onClick={() =>
                fillTestAccount('commercant@test.com', 'password123')
              }
            >
              <strong>Merchant:</strong> commercant@test.com / password123
            </div>
            <div
              className="demo-item"
              onClick={() => fillTestAccount('livreur@test.com', 'password123')}
            >
              <strong>Delivery:</strong> livreur@test.com / password123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
