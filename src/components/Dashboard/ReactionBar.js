import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  fetchReactionSummary,
  addReaction,
  removeReaction,
} from '../../services/reactionService';
import '../../styles/ReactionBar.css';

const REACTION_TYPES = {
  like: '👍',
  love: '❤️',
  wow: '😮',
  sad: '😢',
  angry: '😠',
  dislike: '👎',
};

function ReactionBar({ campaignId, onReactionChange }) {
  const { authToken, user } = useAuth();
  const [reactionSummary, setReactionSummary] = useState({
    like: 0,
    love: 0,
    wow: 0,
    sad: 0,
    angry: 0,
    dislike: 0,
    total: 0,
  });
  const [reactions, setReactions] = useState([]); // Store full reaction list with users
  const [userReaction, setUserReaction] = useState(null);
  const [showReactionMenu, setShowReactionMenu] = useState(false);
  const [showReactionDetails, setShowReactionDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadReactionSummary = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchReactionSummary(campaignId);
      setReactionSummary(response.data.summary || response.data);
      setReactions(response.data.reactions || []);
      
      if (user && response.data.reactions) {
        const userReact = response.data.reactions.find(r => r.userId === user.id);
        if (userReact) {
          setUserReaction(userReact.reactionType);
        } else {
          setUserReaction(null);
        }
      }
    } catch (err) {
      console.error('Failed to load reaction summary:', err);
    } finally {
      setIsLoading(false);
    }
  }, [campaignId, user]);

  useEffect(() => {
    loadReactionSummary();
  }, [loadReactionSummary]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showReactionDetails && !event.target.closest('.reaction-summary')) {
        setShowReactionDetails(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showReactionDetails]);

  const handleReaction = async (reactionType) => {
    if (!authToken) {
      setError('Please login to react');
      return;
    }

    try {
      setError(null);
      const oldReaction = userReaction;
      const oldSummary = { ...reactionSummary };

      // Optimistic update
      if (userReaction === reactionType) {
        // Removing reaction
        setUserReaction(null);
        setReactionSummary((prev) => ({
          ...prev,
          [reactionType]: Math.max(0, prev[reactionType] - 1),
          total: Math.max(0, prev.total - 1),
        }));
        
        try {
          await removeReaction(campaignId, authToken);
        } catch (err) {
          // Revert on error
          setUserReaction(oldReaction);
          setReactionSummary(oldSummary);
          throw err;
        }
      } else {
        // Adding or changing reaction
        setUserReaction(reactionType);
        setReactionSummary((prev) => ({
          ...prev,
          [reactionType]: prev[reactionType] + 1,
          ...(oldReaction && { [oldReaction]: Math.max(0, prev[oldReaction] - 1) }),
          total: oldReaction ? prev.total : prev.total + 1,
        }));
        
        try {
          await addReaction(campaignId, reactionType, authToken);
        } catch (err) {
          // Revert on error
          setUserReaction(oldReaction);
          setReactionSummary(oldSummary);
          throw err;
        }
      }

      setShowReactionMenu(false);
      if (onReactionChange) {
        onReactionChange();
      }
    } catch (err) {
      setError(err.message || 'Failed to update reaction');
      console.error('Reaction update error:', err);
    }
  };

  return (
    <div className="reaction-bar">
      <div className="reaction-summary">
        {reactionSummary.total > 0 && (
          <div className="reaction-counts">
            {Object.entries(REACTION_TYPES).map(([type, emoji]) =>
              reactionSummary[type] > 0 ? (
                <span 
                  key={type} 
                  className="reaction-badge" 
                  title={`${reactionSummary[type]} ${type} reaction(s)`}
                  onClick={() => setShowReactionDetails(!showReactionDetails)}
                  style={{ cursor: 'pointer' }}
                >
                  {emoji} {reactionSummary[type]}
                </span>
              ) : null
            )}
          </div>
        )}
        
        {showReactionDetails && reactions.length > 0 && (
          <div className="reaction-details-modal">
            <div className="reaction-details-header">
              <h4>Reactions</h4>
              <button 
                className="close-button"
                onClick={() => setShowReactionDetails(false)}
              >
                ×
              </button>
            </div>
            <div className="reaction-details-list">
              {reactions.map((reaction) => (
                <div key={reaction.id} className="reaction-detail-item">
                  <span className="reaction-emoji">{REACTION_TYPES[reaction.reactionType]}</span>
                  <span className="reaction-user-name">{reaction.User?.name || 'Anonymous'}</span>
                  <span className="reaction-type-label">{reaction.reactionType}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="reaction-actions">
        <div className="reaction-button-wrapper">
          <button
            className={`reaction-button ${userReaction ? 'active' : ''}`}
            onClick={() => setShowReactionMenu(!showReactionMenu)}
            title={userReaction ? `You reacted with ${userReaction}` : 'React to this campaign'}
            disabled={isLoading}
          >
            {userReaction ? REACTION_TYPES[userReaction] : '👍'} React
          </button>

          {showReactionMenu && authToken && (
            <div className="reaction-menu">
              {Object.entries(REACTION_TYPES).map(([type, emoji]) => (
                <button
                  key={type}
                  className={`reaction-option ${userReaction === type ? 'selected' : ''}`}
                  onClick={() => handleReaction(type)}
                  title={type}
                  aria-label={`React with ${type}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {!authToken && (
          <p className="login-prompt">Login to react to this campaign</p>
        )}

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}

export default ReactionBar;
