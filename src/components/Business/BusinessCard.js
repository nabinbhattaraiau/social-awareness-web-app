import React from 'react';
import '../../styles/CardPatterns.css';

function BusinessCard({
  name,
  description,
  category,
  address,
  imageUrl,
  offer,
  onView,
  onPromote,
}) {
  return (
    <article className="card-shell" aria-label={name}>
      {imageUrl && <img className="card-shell__image" src={imageUrl} alt={name} />}
      <div className="card-shell__body">
        <div className="card-shell__meta">
          {category && <span className="pill">{category}</span>}
          {offer && <span className="pill">{offer}</span>}
        </div>
        <h3 className="card-shell__title">{name}</h3>
        {description && <p className="card-shell__desc">{description}</p>}
        {address && <div className="card-shell__footer-meta">{address}</div>}
        <div className="card-shell__actions">
          {onView && (
            <button type="button" className="card-shell__btn card-shell__btn--ghost" onClick={onView}>
              View details
            </button>
          )}
          {onPromote && (
            <button type="button" className="card-shell__btn" onClick={onPromote}>
              Promote business
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default BusinessCard;
