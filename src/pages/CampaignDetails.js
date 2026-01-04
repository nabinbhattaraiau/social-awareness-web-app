import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCampaignById, deleteCampaign, approveCampaign } from '../services/campaignService';
import ReactionBar from '../components/Dashboard/ReactionBar';
import CommentSection from '../components/Dashboard/CommentSection';
import '../styles/CampaignDetails.css';

function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authToken, user } = useAuth();
  const [campaign, setCampaign] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  useEffect(() => {
    const loadCampaign = async () => {
      try {
        setIsLoading(true);
        if (!authToken) {
          setError('Not authenticated');
          return;
        }

        const resp = await getCampaignById(id, authToken);
        if (resp && resp.success) {
          setCampaign(resp.data);
          setError(null);
        } else {
          setError(resp && resp.message ? resp.message : 'Failed to load campaign');
        }
      } catch (err) {
        console.error('Error loading campaign:', err);
        setError(err.message || 'Failed to load campaign');
      } finally {
        setIsLoading(false);
      }
    };

    loadCampaign();
  }, [id, authToken]);

  const handleEdit = () => {
    navigate(`/campaign/${id}/edit`);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) {
      return;
    }

    try {
      setIsDeleting(true);
      const resp = await deleteCampaign(id, authToken);
      if (resp && resp.success) {
        navigate('/');
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to delete campaign');
      }
    } catch (err) {
      console.error('Error deleting campaign:', err);
      setError(err.message || 'Failed to delete campaign');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleApprove = async () => {
    if (!window.confirm('Approve this campaign?')) return;

    try {
      setIsApproving(true);
      const resp = await approveCampaign(id, authToken);
      if (resp && resp.success) {
        setCampaign((prev) => ({ ...prev, isApproved: true, status: 'active' }));
        window.alert('Campaign approved');
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to approve campaign');
      }
    } catch (err) {
      console.error('Error approving campaign:', err);
      setError(err.message || 'Failed to approve campaign');
    } finally {
      setIsApproving(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="campaign-details-container">
        <p>Loading campaign...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="campaign-details-container">
        <div className="error-message">{error}</div>
        <button onClick={handleBack} className="btn btn-secondary">
          Back to Home
        </button>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="campaign-details-container">
        <p>Campaign not found.</p>
        <button onClick={handleBack} className="btn btn-secondary">
          Back to Home
        </button>
      </div>
    );
  }

  const isOwner = user && campaign.userId === user.id;

  return (
    <div className="campaign-details-container">
      <div className="details-header">
        <button onClick={handleBack} className="btn btn-secondary">
          ← Back
        </button>
        <h1>{campaign.name}</h1>
        {(isOwner || (user && user.role === 'admin')) && (
          <div className="details-actions">
            {isOwner && (
              <>
                <button onClick={handleEdit} className="btn btn-primary">
                  Edit
                </button>
                <button onClick={handleDelete} disabled={isDeleting} className="btn btn-danger">
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </>
            )}

            {user && user.role === 'admin' && !campaign.isApproved && (
              <button onClick={handleApprove} disabled={isApproving} className="btn btn-success">
                {isApproving ? 'Approving...' : 'Approve'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="details-content">
        <div className="detail-group">
          <label>Description</label>
          <p>{campaign.description || 'No description provided'}</p>
        </div>

        <div className="detail-row">
          <div className="detail-group">
            <label>Status</label>
            <span className={`status-badge status-${campaign.status}`}>
              {campaign.status || 'draft'}
            </span>
          </div>

          <div className="detail-group">
            <label>Created Date</label>
            <p>{new Date(campaign.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {campaign.startDate && (
          <div className="detail-group">
            <label>Start Date</label>
            <p>{new Date(campaign.startDate).toLocaleDateString()}</p>
          </div>
        )}

        {campaign.endDate && (
          <div className="detail-group">
            <label>End Date</label>
            <p>{new Date(campaign.endDate).toLocaleDateString()}</p>
          </div>
        )}

        {campaign.budget && (
          <div className="detail-group">
            <label>Budget</label>
            <p>${parseFloat(campaign.budget).toFixed(2)}</p>
          </div>
        )}

        {campaign.User && (
          <div className="detail-group">
            <label>Created By</label>
            <p>{campaign.User.name || campaign.User.email}</p>
          </div>
        )}
      </div>

      {/* Engagement Section */}
      <div className="engagement-section">
        <h2>Engagement</h2>
        <ReactionBar campaignId={campaign.id} />
        <CommentSection campaignId={campaign.id} />
      </div>
    </div>
  );
}

export default CampaignDetails;
