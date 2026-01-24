import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderTabs from '../components/Common/HeaderTabs';
import BusinessCard from '../components/Business/BusinessCard';
import { listBusinesses } from '../services/businessService';
import { useAuth } from '../context/AuthContext';
import '../styles/CardPatterns.css';

function BusinessPage() {
  const navigate = useNavigate();
  const { authToken } = useAuth();
  const [businesses, setBusinesses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const tabs = [
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'businesses', label: 'Businesses' },
    { id: 'news', label: 'News' },
  ];

  const actions = [
    { label: 'Create campaign', onClick: () => navigate('/campaign/create'), icon: '➕' },
    { label: 'Promote business', onClick: () => navigate('/business/create'), icon: '🏪' },
  ];

  useEffect(() => {
    const load = async () => {
      if (!authToken) {
        setError('Please log in to view businesses');
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        const resp = await listBusinesses(authToken);
        if (Array.isArray(resp)) {
          setBusinesses(resp);
          setError('');
          return;
        }

        if (resp && resp.success) {
          setBusinesses(resp.data || []);
          setError('');
        } else {
          setError(resp && resp.message ? resp.message : 'Failed to load businesses');
        }
      } catch (err) {
        setError(err.message || 'Failed to load businesses');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [authToken]);

  const renderBody = () => {
    if (isLoading) return <p>Loading businesses...</p>;
    if (error) return <div className="error-banner">{error}</div>;
    if (!businesses.length) return <p>No businesses yet. Promote yours to get featured.</p>;

    return (
      <div className="card-grid">
        {businesses.map((b) => (
          <BusinessCard
            key={b.id}
            name={b.name}
            description={b.description}
            category={b.category}
            address={b.address || b.location}
            imageUrl={b.imageUrl}
            offer={b.offer}
            onView={() => {
              const businessId = b.id || b._id;
              if (businessId) {
                navigate(`/business/${businessId}`);
              }
            }}
            onPromote={() => navigate('/business/create')}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="page-container">
      <HeaderTabs
        tabs={tabs}
        activeTab="businesses"
        onTabChange={(id) => {
          if (id === 'campaigns') navigate('/home');
          if (id === 'news') navigate('/news');
        }}
        actions={actions}
      />

      <div className="form-card">
        <div>
          <h1>Featured Small Businesses</h1>
          <p className="helper-text">Discover local eco-friendly offerings and services.</p>
        </div>
        {renderBody()}
      </div>
    </div>
  );
}

export default BusinessPage;
