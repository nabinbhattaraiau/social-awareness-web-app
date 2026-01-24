import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import CampaignList from '../components/Dashboard/CampaignList';
import CampaignForm from '../components/Dashboard/CampaignForm';
import { getCampaigns } from '../services/campaignService';
import '../styles/HomePage.css';

function HomePage() {
  const { user, authToken } = useAuth();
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

  return (
    <div className="page-container">
      <div className="home-page">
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
                <button className="create-campaign-btn btn-with-icon" onClick={() => setShowForm(s => !s)}>
                  <span className="btn-icon" aria-hidden="true">{showForm ? '✖️' : '➕'}</span>
                  <span>{showForm ? 'Cancel' : 'Create Campaign'}</span>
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
                onCampaignDeleted={(deletedId) => {
                  setCampaigns((prev) => prev.filter((c) => c.id !== deletedId));
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default HomePage;
