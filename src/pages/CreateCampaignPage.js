import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderTabs from '../components/Common/HeaderTabs';
import { createCampaign } from '../services/campaignService';
import { useAuth } from '../context/AuthContext';
import '../styles/CardPatterns.css';

function CreateCampaignPage() {
  const navigate = useNavigate();
  const { authToken } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('environment');
  const [impact, setImpact] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');

  const tabs = [
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'businesses', label: 'Businesses' },
    { id: 'news', label: 'News' },
  ];

  const actions = [
    { label: 'Create campaign', onClick: () => {}, icon: '➕' },
    { label: 'Promote business', onClick: () => navigate('/business/create'), icon: '🏪' },
  ];

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess('');

    if (!title.trim()) {
      setError('Campaign title is required');
      return;
    }

    if (!authToken) {
      setError('You must be logged in to create a campaign');
      return;
    }

    const payload = {
      name: title.trim(),
      description: description.trim(),
      category,
      impactSummary: impact.trim(),
      imageUrl: imagePreview || undefined,
    };

    try {
      setIsSubmitting(true);
      const resp = await createCampaign(payload, authToken);
      if (resp && resp.success) {
        setSuccess('Campaign created successfully');
        const newId = resp.data?.id;
        if (newId) {
          navigate(`/campaign/${newId}`);
        } else {
          navigate('/home');
        }
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to create campaign');
      }
    } catch (err) {
      setError(err.message || 'Failed to create campaign');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <HeaderTabs
        tabs={tabs}
        activeTab="campaigns"
        onTabChange={(id) => {
          if (id === 'businesses') navigate('/business/create');
          if (id === 'news') navigate('/news');
        }}
        actions={actions}
      />

      <div className="form-card">
        <div>
          <h1>Create New Campaign</h1>
          <p className="helper-text">Share a short, compelling story and add a clear impact statement.</p>
        </div>

        {error && <div className="error-banner">{error}</div>}
        {success && <div className="success-banner">{success}</div>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Campaign Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Community Garden Initiative"
            />
          </div>

          <div className="form-field">
            <label>Short Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell people why this matters"
            />
          </div>

          <div className="form-grid two-col">
            <div className="form-field">
              <label>Category</label>
              <div className="radio-group">
                {['environment', 'health', 'education'].map((option) => (
                  <label key={option} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <input
                      type="radio"
                      name="category"
                      value={option}
                      checked={category === option}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                    <span style={{ textTransform: 'capitalize' }}>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label>Key Goal / Impact</label>
              <input
                value={impact}
                onChange={(e) => setImpact(e.target.value)}
                placeholder="Plant 1000 trees across the city"
              />
              <p className="helper-text">Give a measurable goal to build trust.</p>
            </div>
          </div>

          <div className="form-field">
            <label>Upload Image</label>
            <div className="image-upload">
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {imagePreview && <img className="image-upload__preview" src={imagePreview} alt="Campaign preview" />}
              {!imagePreview && <p className="helper-text">A strong visual helps people connect.</p>}
            </div>
          </div>

          <div className="form-actions-row">
            <button type="button" className="secondary-btn" onClick={() => navigate('/home')}>
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit campaign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCampaignPage;
