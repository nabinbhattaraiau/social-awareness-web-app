import React from 'react';
import '../../styles/CardPatterns.css';

function CampaignCard({
  title,
  description,
  category,
  location,
  imageUrl,
  impact,
  onView,
  onSupport,
}) {
  return (
    <article className="card-shell" aria-label={title}>
      {imageUrl && <img className="card-shell__image" src={imageUrl} alt={title} />}
      <div className="card-shell__body">
        <div className="card-shell__meta">
          {category && <span className="pill">{category}</span>}
          {location && <span className="pill">{location}</span>}
        </div>
        <h3 className="card-shell__title">{title}</h3>
        {description && <p className="card-shell__desc">{description}</p>}
        {impact && <div className="card-shell__footer-meta">Impact: {impact}</div>}
        <div className="card-shell__actions">
          {onView && (
            <button type="button" className="card-shell__btn card-shell__btn--ghost" onClick={onView}>
              View details
            </button>
          )}
          {onSupport && (
            <button type="button" className="card-shell__btn" onClick={onSupport}>
              Support / join
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default CampaignCard;
