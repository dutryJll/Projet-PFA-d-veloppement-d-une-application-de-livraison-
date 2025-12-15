import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Index.css';

function Index() {
  const navigate = useNavigate();

  return (
    <div className="index-page">
      {/* Hero Section avec nouveau logo */}
      <section className="hero">
        <div className="logo-card">
          <div className="logo-new">
            <span className="logo-smart-new">Smart</span>
            <div className="logo-delivery-new">
              <span className="delivery-line">━━━━</span>
              <span className="delivery-circle">⊙</span>
              <span className="delivery-text">Delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">Your Ultimate Shopping Experience</h1>
          <p className="hero-subtitle">Fast, Reliable, and Always On Time</p>

          <div className="hero-buttons">
            <button className="btn-signin" onClick={() => navigate('/login')}>
              Sign In
            </button>
            <button
              className="btn-signup"
              onClick={() => navigate('/register')}
            >
              Create Account
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose Smart Delivery?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Get your orders in under 30 minutes</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Real-Time GPS</h3>
            <p>Track your delivery driver live</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>100% secure transactions</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Top Quality</h3>
            <p>Verified products only</p>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card" onClick={() => navigate('/login')}>
            <div className="category-icon">📱</div>
            <h3>Electronics</h3>
            <p>100+ products</p>
          </div>

          <div className="category-card" onClick={() => navigate('/login')}>
            <div className="category-icon">👕</div>
            <h3>Fashion</h3>
            <p>200+ products</p>
          </div>

          <div className="category-card" onClick={() => navigate('/login')}>
            <div className="category-icon">🏠</div>
            <h3>Home & Living</h3>
            <p>150+ products</p>
          </div>

          <div className="category-card" onClick={() => navigate('/login')}>
            <div className="category-icon">💄</div>
            <h3>Beauty</h3>
            <p>80+ products</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Shopping?</h2>
        <p>Join thousands of happy customers today!</p>
        <button className="cta-button" onClick={() => navigate('/register')}>
          Get Started Now
        </button>
      </section>
    </div>
  );
}

export default Index;
