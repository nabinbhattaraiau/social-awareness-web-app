import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/CampaignList.css';

function CampaignList({ campaigns = [], isLoading = false, error = null, onCreateClick = () => {} }) {
  const navigate = useNavigate();
  if (isLoading) {
    return (
      <div className="campaigns-loading">
        <p>Loading campaigns...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="campaigns-error">
        <p>Error loading campaigns: {error}</p>
      </div>
    );
  }

  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="campaigns-empty">
        <p>No campaigns yet. Create your first campaign to get started!</p>
      </div>
    );
  }

  return (
    <div className="campaigns-container">
      <div className="campaigns-header">
        <h3>Your Campaigns</h3>
      </div>
      <div className="campaigns-grid">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="campaign-card">
            <div className="campaign-header">
              <h4>{campaign.name}</h4>
              <span className={`status-badge status-${campaign.status}`}>
                {campaign.status || 'draft'}
              </span>
            </div>
            <p className="campaign-description">
              {campaign.description || 'No description provided'}
            </p>
            <div className="campaign-meta">
              <p>
                <strong>Created:</strong> {new Date(campaign.createdAt).toLocaleDateString()}
              </p>
              {campaign.startDate && (
                <p>
                  <strong>Start Date:</strong> {new Date(campaign.startDate).toLocaleDateString()}
                </p>
              )}
            </div>
            <div className="campaign-actions">
              <button className="btn-view" onClick={() => navigate(`/campaign/${campaign.id}`)}>
                View
              </button>
              <button className="btn-edit" onClick={() => navigate(`/campaign/${campaign.id}/edit`)}>
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CampaignList;
