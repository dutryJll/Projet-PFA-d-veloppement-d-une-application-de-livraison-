const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();

// ==================== MIDDLEWARE ====================
app.use(express.json());
app.use(cors());

// IMPORTANT: Servir les fichiers statiques du frontend
app.use(express.static(path.join(__dirname, '../frontend/public')));
app.use(
  '/client',
  express.static(path.join(__dirname, '../frontend/public/client'))
);

// Configuration
const JWT_SECRET = 'votre_secret_jwt_2024';
const MONGODB_URI = 'mongodb://localhost:27017/smart_delivery';
const PORT = 5001;

// ... (tout votre code existant: schemas, routes, etc.)

// ==================== ROUTES STATIQUES ====================

// Route pour index.html (page d'accueil)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// Route pour orders.html
app.get('/orders', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/client/orders.html'));
});

// Route pour profile.html
app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/client/profile.html'));
});

// Route pour home.html
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/client/home.html'));
});

// ==================== API ROUTES ====================
// (Vos routes API existantes: /api/auth/*, /api/products/*, etc.)

// ==================== DÉMARRAGE SERVEUR ====================
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connecté');
    //seedData();

    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur le port ${PORT}`);
      console.log(`📍 API: http://localhost:${PORT}/api`);
      console.log(`🏠 Page d'accueil: http://localhost:${PORT}`);
      console.log(`📦 Orders: http://localhost:${PORT}/orders`);
      console.log(`👤 Profile: http://localhost:${PORT}/profile`);
    });
  })
  .catch((err) => {
    console.error('❌ Erreur MongoDB:', err);
    process.exit(1);
  });

// Gestion des erreurs de port
process.on('uncaughtException', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Le port ${PORT} est déjà utilisé!`);
    console.log('💡 Solutions:');
    console.log('   1. Tuer le processus: netstat -ano | findstr :5000');
    console.log('   2. Changer le port dans server.js');
    process.exit(1);
  }
});
