import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import CampaignList from '../components/Dashboard/CampaignList';
import CampaignForm from '../components/Dashboard/CampaignForm';
import { getCampaigns } from '../services/campaignService';
import '../styles/HomePage.css';

function HomePage() {
  const navigate = useNavigate();
  const { user, logout, authToken } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [showForm, setShowForm] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        setIsLoading(true);

        if (!authToken) {
          setCampaigns([]);
          setError('Not authenticated');
          return;
        }

        const resp = await getCampaigns(authToken);

        if (resp && resp.success) {
          setCampaigns(resp.data || []);
          setError(null);
        } else {
          setCampaigns([]);
          setError(resp && resp.message ? resp.message : 'Failed to load campaigns');
        }
      } catch (err) {
        console.error('Error loading campaigns:', err);
        setError(err.message || 'Failed to load campaigns');
      } finally {
        setIsLoading(false);
      }
    };

    loadCampaigns();
  }, [authToken]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <div className="home-page">
        <nav className="navbar">
          <div className="navbar-content">
            <div className="navbar-title">
              <img src="/logo.svg" alt="Social Awareness" className="app-logo" />
            </div>
            <div className="navbar-actions">
              {user && user.role === 'admin' && (
                <button onClick={() => navigate('/admin')} className="admin-button">
                  ⚙️ Admin Panel
                </button>
              )}
              <button onClick={toggleTheme} className="theme-toggle-button" title={isDark ? 'Light Mode' : 'Dark Mode'}>
                {isDark ? '☀️' : '🌙'}
              </button>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <div className="welcome-card">
            <h2>Welcome to Social Awareness Management</h2>

            {user ? (
              <div className="user-info">
                <p>
                  <strong>Logged in as:</strong> {user.name || user.email}
                </p>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
              </div>
            ) : (
              <p>Loading user information...</p>
            )}

            
            <div className="campaigns-section">
              <div className="campaigns-top">
                <button className="create-campaign-btn" onClick={() => setShowForm(s => !s)}>
                  {showForm ? 'Cancel' : 'Create Campaign'}
                </button>
              </div>

              {showForm && (
                <CampaignForm
                  onCreated={(created) => {
                    setCampaigns((prev) => [created, ...(prev || [])]);
                    setShowForm(false);
                  }}
                />
              )}

              <CampaignList
                campaigns={campaigns}
                isLoading={isLoading}
                error={error}
                onCreateClick={() => setShowForm(true)}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default HomePage;
