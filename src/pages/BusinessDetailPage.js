import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getBusinessById } from '../services/businessService';
import '../styles/CardPatterns.css';

function BusinessDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { authToken } = useAuth();

  const [business, setBusiness] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!authToken) {
        setError('Please log in to view this business');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const resp = await getBusinessById(id, authToken);
        if (!resp) {
          setError('No response from server');
          return;
        }

        if (resp.success !== undefined) {
          if (resp.success) {
            setBusiness(resp.data);
            setError('');
          } else {
            setError(resp.message || 'Failed to load business');
          }
          return;
        }

        // Handle APIs that return the object directly
        setBusiness(resp);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load business');
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [id, authToken]);

  const businessName = business?.name || 'Business';
  const businessCategory = business?.category;
  const businessDesc = business?.description;
  const businessOffer = business?.offer;
  const businessContact = business?.contact || business?.email;
  const businessAddress = business?.address || business?.location;
  const imageUrl = business?.imageUrl;

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="form-card"><p>Loading business...</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="form-card">
          <div className="error-banner">{error}</div>
          <div className="form-actions-row" style={{ justifyContent: 'flex-start' }}>
            <button className="secondary-btn" onClick={() => navigate('/businesses')}>Back to businesses</button>
          </div>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="page-container">
        <div className="form-card">
          <p>Business not found.</p>
          <div className="form-actions-row" style={{ justifyContent: 'flex-start' }}>
            <button className="secondary-btn" onClick={() => navigate('/businesses')}>Back to businesses</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="card-shell" style={{ overflow: 'hidden' }}>
        {imageUrl && <img className="card-shell__image" src={imageUrl} alt={businessName} />}
        <div className="card-shell__body" style={{ gap: '0.75rem' }}>
          <div className="card-shell__meta">
            {businessCategory && <span className="pill">{businessCategory}</span>}
            {businessOffer && <span className="pill">{businessOffer}</span>}
          </div>
          <h1 className="card-shell__title" style={{ fontSize: '1.4rem' }}>{businessName}</h1>
          {businessDesc && <p className="card-shell__desc">{businessDesc}</p>}

          <div className="card-shell__footer-meta" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            {businessAddress && <div><strong>Location: </strong>{businessAddress}</div>}
            {businessContact && <div><strong>Contact: </strong>{businessContact}</div>}
          </div>

          <div className="card-shell__actions">
            <button type="button" className="card-shell__btn card-shell__btn--ghost" onClick={() => navigate('/businesses')}>
              Back to list
            </button>
            {businessContact && (
              <button
                type="button"
                className="card-shell__btn"
                onClick={() => {
                  if (businessContact.startsWith('http')) {
                    window.open(businessContact, '_blank');
                  } else {
                    window.location.href = `mailto:${businessContact}`;
                  }
                }}
              >
                Contact
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessDetailPage;
