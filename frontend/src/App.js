import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

// PUBLIC
import Index from './pages/Index';

// CLIENT
import Login from './pages/client/Login';
import Register from './pages/client/Register';
import Home from './pages/client/Home';
import Orders from './pages/client/Orders.jsx';
import Profile from './pages/client/Profile.jsx';

// DELIVERY (LIVREUR)
import DeliveryDashboard from './pages/delivery/DeliveryDashboard';
import DeliveryProfile from './pages/delivery/DeliveryProfile';

// MERCHANT (COMMERÇANT)
import MerchantDashboard from './pages/merchant/MerchantDashboard';
import MerchantProfile from './pages/merchant/MerchantProfile';
import TrackOrders from './pages/TrackOrders/TrackOrders';

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* CLIENT */}
        <Route path="/home" element={<Home />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />

        {/* DELIVERY (LIVREUR) */}
        <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />
        <Route path="/delivery-profile" element={<DeliveryProfile />} />

        {/* MERCHANT (COMMERÇANT) */}
        <Route path="/merchant-dashboard" element={<MerchantDashboard />} />
        <Route path="/merchant-profile" element={<MerchantProfile />} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/orders" element={<TrackOrders />} />
      </Routes>
    </Router>
  );
}

export default App;
