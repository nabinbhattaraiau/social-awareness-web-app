import React, { useState } from 'react';
import '../../styles/CampaignList.css';
import { createCampaign } from '../../services/campaignService';
import { useAuth } from '../../context/AuthContext';

function CampaignForm({ onCreated }) {
  const { authToken } = useAuth();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('draft');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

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
      setIsSubmitting(true);
      setError(null);

      const resp = await createCampaign(payload, authToken);

      if (resp && resp.success) {
        const created = resp.data;
        if (onCreated) onCreated(created);
        setName('');
        setDescription('');
        setStatus('draft');
        setStartDate('');
        setEndDate('');
        setBudget('');
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to create campaign');
      }
    } catch (err) {
      console.error('Create campaign error:', err);
      setError(err.message || 'Failed to create campaign');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="campaign-form" onSubmit={handleSubmit}>
      <h4>Create Campaign</h4>
      {error && <div className="form-error">{error}</div>}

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
        <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-with-icon">
          {isSubmitting ? (
            <>
              <span className="btn-icon" aria-hidden="true">⏳</span>
              <span>Creating...</span>
            </>
          ) : (
            <>
              <span className="btn-icon" aria-hidden="true">🚀</span>
              <span>Create Campaign</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default CampaignForm;
