/**
 * CampaignList - Displays a grid of campaign cards with action buttons
 * 
 * Key features:
 * - Responsive grid layout
 * - Loading and error states
 * - Empty state message
 * - Admin-only delete functionality
 * - Navigation to detail and edit pages
 * 
 * @param {Object} props - Component props
 * @param {Array} props.campaigns - Array of campaign objects to display
 * @param {boolean} props.isLoading - Whether campaigns are being fetched
 * @param {string|null} props.error - Error message if fetch failed
 * @param {Function} props.onCreateClick - Callback to handle create campaign action
 * @param {Function} props.onCampaignDeleted - Callback after campaign is deleted (receives campaignId)
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deleteCampaign } from '../../services/campaignService';
import '../../styles/CampaignList.css';

function CampaignList({ campaigns = [], isLoading = false, error = null, onCreateClick = () => {}, onCampaignDeleted = () => {} }) {
  const navigate = useNavigate();
  const { user, authToken } = useAuth();
  const [deleting, setDeleting] = useState(null); // Track which campaign is being deleted
  const token = authToken || localStorage.getItem('authToken');

  /**
   * handleDelete - Deletes a campaign with user confirmation
   * Only admins can access this function (button hidden for non-admins)
   * 
   * @param {number} campaignId - ID of the campaign to delete
   */
  const handleDelete = async (campaignId) => {
    // Confirm deletion with user
    if (!window.confirm('Are you sure you want to delete this campaign?')) {
      return;
    }

    try {
      setDeleting(campaignId); // Show loading state on delete button
      await deleteCampaign(campaignId, token);
      onCampaignDeleted(campaignId); // Notify parent to update campaign list
    } catch (err) {
      console.error('Failed to delete campaign:', err);
      alert('Failed to delete campaign: ' + (err.message || 'Unknown error'));
    } finally {
      setDeleting(null); // Reset loading state
    }
  };
  
  // Conditional rendering based on state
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
              <button className="btn-view btn-with-icon" onClick={() => navigate(`/campaign/${campaign.id}`)}>
                <span className="btn-icon" aria-hidden="true">🔍</span>
                <span>View</span>
              </button>
              <button className="btn-edit btn-with-icon" onClick={() => navigate(`/campaign/${campaign.id}/edit`)}>
                <span className="btn-icon" aria-hidden="true">✏️</span>
                <span>Edit</span>
              </button>
              {user && user.role === 'admin' && (
                <button 
                  className="btn-delete btn-with-icon" 
                  onClick={() => handleDelete(campaign.id)}
                  disabled={deleting === campaign.id}
                >
                  {deleting === campaign.id ? (
                    <>
                      <span className="btn-icon" aria-hidden="true">⏳</span>
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <span className="btn-icon" aria-hidden="true">🗑️</span>
                      <span>Delete</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CampaignList;
