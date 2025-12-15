const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['client', 'commercant', 'livreur'],
    default: 'client',
  },
  phone: String,
  address: String,
  disponibilite: { type: Boolean, default: true },
  shopName: String,
  shopDescription: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
