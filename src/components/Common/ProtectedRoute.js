/**
 * ProtectedRoute Component
 * Wraps routes that require authentication
 * Redirects unauthenticated users to login page
 * 
 * Usage: <ProtectedRoute component={Dashboard} />
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function ProtectedRoute({ component: Component }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div style={{ padding: '20px', textAlign: 'center' }}><p>Loading...</p></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Component />;
}

export default ProtectedRoute;
