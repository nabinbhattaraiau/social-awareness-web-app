import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderTabs from '../components/Common/HeaderTabs';
import { createBusiness } from '../services/businessService';
import { useAuth } from '../context/AuthContext';
import '../styles/CardPatterns.css';

function CreateBusinessPage() {
  const navigate = useNavigate();
  const { authToken } = useAuth();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('sustainable');
  const [offer, setOffer] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tabs = [
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'businesses', label: 'Businesses' },
    { id: 'news', label: 'News' },
  ];

  const actions = [
    { label: 'Create campaign', onClick: () => navigate('/campaign/create'), icon: '➕' },
    { label: 'Promote business', onClick: () => {}, icon: '🏪' },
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
    setError('');
    setMessage('');

    if (!name.trim()) {
      setError('Business name is required');
      return;
    }

    if (!authToken) {
      setError('Please log in to submit your business');
      return;
    }

    const payload = {
      name: name.trim(),
      description: description.trim(),
      category,
      offer: offer.trim(),
      contact: contact.trim(),
      address: address.trim(),
      imageUrl: imagePreview || undefined,
    };

    try {
      setIsSubmitting(true);
      const resp = await createBusiness(payload, authToken);
      if (!resp) {
        setError('No response from server');
        return;
      }

      const isSuccess = resp.success !== undefined ? resp.success : true;

      if (isSuccess) {
        setMessage('Business submitted successfully');
        const newId = resp.data?.id || resp.data?._id || resp.id || resp._id;
        if (newId) {
          navigate(`/business/${newId}`);
        } else {
          navigate('/businesses');
        }
      } else {
        setError(resp && resp.message ? resp.message : 'Failed to submit business');
      }
    } catch (err) {
      setError(err.message || 'Failed to submit business');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <HeaderTabs
        tabs={tabs}
        activeTab="businesses"
        onTabChange={(id) => {
          if (id === 'campaigns') navigate('/campaign/create');
          if (id === 'news') navigate('/news');
        }}
        actions={actions}
      />

      <div className="form-card">
        <div>
          <h1>Promote Your Business</h1>
          <p className="helper-text">Share eco-friendly products or services with the community.</p>
        </div>

        {message && <div className="success-banner">{message}</div>}
        {error && <div className="error-banner">{error}</div>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-grid two-col">
            <div className="form-field">
              <label>Business Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Eco Essentials" />
            </div>
            <div className="form-field">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="sustainable">Sustainable Living</option>
                <option value="wellness">Wellness</option>
                <option value="education">Education</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label>Short Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you offer"
            />
          </div>

          <div className="form-grid two-col">
            <div className="form-field">
              <label>Special Offer or Discount</label>
              <input
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
                placeholder="10% off for volunteers"
              />
            </div>
            <div className="form-field">
              <label>Contact Information</label>
              <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="hello@ecoessentials.com" />
            </div>
          </div>

          <div className="form-field">
            <label>Location / Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="City, neighborhood" />
          </div>

          <div className="form-field">
            <label>Upload Business Image</label>
            <div className="image-upload">
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {imagePreview && <img className="image-upload__preview" src={imagePreview} alt="Business preview" />}
              {!imagePreview && <p className="helper-text">Add a clear product or location photo.</p>}
            </div>
          </div>

          <div className="form-actions-row">
            <button type="button" className="secondary-btn" onClick={() => navigate('/home')}>
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit business'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateBusinessPage;
