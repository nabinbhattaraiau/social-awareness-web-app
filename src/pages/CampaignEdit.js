import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCampaignById, updateCampaign } from '../services/campaignService';
import '../styles/CampaignDetails.css';

function CampaignEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authToken } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('draft');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('');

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
          const campaign = resp.data;
          setName(campaign.name);
          setDescription(campaign.description || '');
          setStatus(campaign.status || 'draft');
          setStartDate(campaign.startDate ? campaign.startDate.split('T')[0] : '');
          setEndDate(campaign.endDate ? campaign.endDate.split('T')[0] : '');
          setBudget(campaign.budget || '');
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Campaign name is required');
      return;
    }

    if (!authToken) {
      setError('Not authenticated');
      return;
    }

    const payload = {
      name: name.trim(),
      description: description.trim() || undefined,
      status,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      budget: budget ? String(budget) : undefined,
    };

    try {
      setIsSaving(true);
      setError(null);

      const resp = await updateCampaign(id, payload, authToken);

      if (resp && resp.success) {
        navigate(`/campaign/${id}`);
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to update campaign');
      }
    } catch (err) {
      console.error('Update campaign error:', err);
      setError(err.message || 'Failed to update campaign');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    navigate(`/campaign/${id}`);
  };

  if (isLoading) {
    return <div className="campaign-details-container"><p>Loading campaign...</p></div>;
  }

  return (
    <div className="campaign-details-container">
      <div className="edit-form">
        <h1>Edit Campaign</h1>
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-row">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div className="form-row">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="form-row">
            <label>Start Date</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>

          <div className="form-row">
            <label>End Date</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>

          <div className="form-row">
            <label>Budget</label>
            <input type="number" step="0.01" value={budget} onChange={(e) => setBudget(e.target.value)} />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={isSaving} className="btn btn-primary">
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CampaignEdit;
