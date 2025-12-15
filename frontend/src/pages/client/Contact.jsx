import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await api.post('/contact', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Erreur envoi message:', error);
      alert('❌ Error sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Left Side - Info */}
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p>
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <strong>Address</strong>
                <p>123 Delivery Street, Tunis</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <strong>Phone</strong>
                <p>+216 12 345 678</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <strong>Email</strong>
                <p>support@smartdelivery.tn</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div>
                <strong>Hours</strong>
                <p>Mon-Sun: 8:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="contact-right">
          <h2 className="form-title">Send Message</h2>

          {success && (
            <div className="success-message">
              ✅ Message sent successfully! We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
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

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what you need..."
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn-contact"
              disabled={loading}
            >
              {loading ? 'Sending...' : '📧 Send Message'}
            </button>
          </form>

          <div className="back-link">
            <button onClick={() => navigate('/home')}>← Back to Home</button>
            <button
              onClick={() => navigate('/orders')}
              style={{ marginLeft: '10px' }}
            >
              📦 Track Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
