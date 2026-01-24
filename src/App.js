/**
 * Main Application Component - Entry point for the SPA Campaign App
 * 
 * This component sets up the routing structure and authentication context
 * for the entire application. It uses React Router for client-side navigation
 * and Context API for global authentication state management.
 */
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import HomePage from './pages/HomePage';
import FeedPage from './pages/FeedPage';
import ProfilePage from './pages/ProfilePage';
import BusinessPage from './pages/BusinessPage';
import CampaignDetails from './pages/CampaignDetails';
import CampaignEdit from './pages/CampaignEdit';
import CreateCampaignPage from './pages/CreateCampaignPage';
import CreateBusinessPage from './pages/CreateBusinessPage';
import BusinessDetailPage from './pages/BusinessDetailPage';
import AdminDashboard from './pages/AdminDashboard';
import NewsPage from './pages/NewsPage';
import VideoPage from './pages/VideoPage';
import NewsDetail from './components/News/NewsDetail';
import NewsForm from './components/News/NewsForm';
import VideoPlayer from './components/Video/VideoPlayer';
import VideoForm from './components/Video/VideoForm';
import ProtectedRoute from './components/Common/ProtectedRoute';
import AppLayout from './components/Common/AppLayout';
import './App.css';

/**
 * AdminRoute - Protected route wrapper for admin-only pages
 * 
 * This component checks if the current user has admin privileges before
 * allowing access to admin-specific pages. Non-admin users are redirected
 * to the home page.
 * 
 * @param {Object} props - Component props
 * @param {React.Component} props.component - The admin page component to render
 * @returns {JSX.Element} The admin component or redirect
 */
function AdminRoute({ component: Component }) {
  const { user, isLoading } = useAuth();

  // Show loading state while authentication status is being verified
  if (isLoading) return <div>Loading...</div>;
  
  // Redirect non-admin users to home page
  if (!user || user.role !== 'admin') return <Navigate to="/home" replace />;

  return <Component />;
}

/**
 * AppRoutes - Defines all application routes and their protection rules
 * 
 * This component manages the application's routing structure:
 * - Public routes: /login, /register
 * - Protected routes: /home, /campaign/:id, /campaign/:id/edit
 * - Admin-only routes: /admin
 * 
 * On mount, it verifies the user's authentication status using stored tokens.
 */
function AppRoutes() {
  const { checkAuth } = useAuth();

  const withLayout = (Component) => () => (
    <AppLayout>
      <Component />
    </AppLayout>
  );

  // Verify authentication on app load using stored token
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      {/* Public authentication routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      
      {/* Protected user routes - require authentication */}
      <Route path="/home" element={<ProtectedRoute component={withLayout(HomePage)} />} />
      <Route path="/feed" element={<ProtectedRoute component={withLayout(FeedPage)} />} />
      <Route path="/businesses" element={<ProtectedRoute component={withLayout(BusinessPage)} />} />
      <Route path="/profile/:userId" element={<ProtectedRoute component={withLayout(ProfilePage)} />} />
      <Route path="/campaign/create" element={<ProtectedRoute component={withLayout(CreateCampaignPage)} />} />
      <Route path="/business/create" element={<ProtectedRoute component={withLayout(CreateBusinessPage)} />} />
      <Route path="/business/:id" element={<ProtectedRoute component={withLayout(BusinessDetailPage)} />} />
      <Route path="/campaign/:id" element={<ProtectedRoute component={withLayout(CampaignDetails)} />} />
      <Route path="/campaign/:id/edit" element={<ProtectedRoute component={withLayout(CampaignEdit)} />} />
      
      {/* News routes */}
      <Route path="/news" element={<AppLayout><NewsPage /></AppLayout>} />
      <Route path="/news/:id" element={<AppLayout><NewsDetail /></AppLayout>} />
      <Route path="/news/create" element={<ProtectedRoute component={withLayout(NewsForm)} />} />
      <Route path="/news/:id/edit" element={<ProtectedRoute component={withLayout(NewsForm)} />} />
      
      {/* Video routes */}
      <Route path="/videos" element={<AppLayout><VideoPage /></AppLayout>} />
      <Route path="/videos/:id" element={<AppLayout><VideoPlayer /></AppLayout>} />
      <Route path="/videos/upload" element={<ProtectedRoute component={withLayout(VideoForm)} />} />
      <Route path="/videos/:id/edit" element={<ProtectedRoute component={withLayout(VideoForm)} />} />
      
      {/* Admin-only routes - require admin role */}
      <Route path="/admin" element={<AdminRoute component={withLayout(AdminDashboard)} />} />
      
      {/* Default routes */}
      <Route path="/" element={<Navigate to="/feed" replace />} />



































































































































































































































































































      
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

/**
 * App - Root component that wraps the entire application
 * 
 * Provides:
 * - React Router for navigation
 * - AuthContext for global authentication state
 * - Route definitions via AppRoutes
 */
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
