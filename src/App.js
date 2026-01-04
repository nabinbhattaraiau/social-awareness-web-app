import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import HomePage from './pages/HomePage';
import CampaignDetails from './pages/CampaignDetails';
import CampaignEdit from './pages/CampaignEdit';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/Common/ProtectedRoute';
import './App.css';

function AdminRoute({ component: Component }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user || user.role !== 'admin') return <Navigate to="/home" replace />;

  return <Component />;
}

function AppRoutes() {
  const { checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/home" element={<ProtectedRoute component={HomePage} />} />
      <Route path="/admin" element={<AdminRoute component={AdminDashboard} />} />
      <Route path="/campaign/:id" element={<ProtectedRoute component={CampaignDetails} />} />
      <Route path="/campaign/:id/edit" element={<ProtectedRoute component={CampaignEdit} />} />
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
