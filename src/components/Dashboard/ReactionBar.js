/**
 * ReactionBar Component
 * Displays reactions/likes for a campaign with Instagram-like emoji reactions
 */

import React, { useState, useEffect } from 'react';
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
};

function ReactionBar({ campaignId, onReactionChange }) {
  const { auth } = useAuth();
  const [reactionSummary, setReactionSummary] = useState({
    like: 0,
    love: 0,
    wow: 0,
    sad: 0,
    angry: 0,
    total: 0,
  });
  const [userReaction, setUserReaction] = useState(null);
  const [showReactionMenu, setShowReactionMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load reaction summary when component mounts
  useEffect(() => {
    loadReactionSummary();
  }, [campaignId]);

  const loadReactionSummary = async () => {
    try {
      setIsLoading(true);
      const response = await fetchReactionSummary(campaignId);
      setReactionSummary(response.data);
    } catch (err) {
      console.error('Failed to load reaction summary:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReaction = async (reactionType) => {
    if (!auth?.token) {
      setError('Please login to react');
      return;
    }

    try {
      setError(null);

      // If clicking the same reaction, remove it
      if (userReaction === reactionType) {
        await removeReaction(campaignId, auth.token);
        setUserReaction(null);
        setReactionSummary((prev) => ({
          ...prev,
          [reactionType]: Math.max(0, prev[reactionType] - 1),
          total: Math.max(0, prev.total - 1),
        }));
      } else {
        // Add or change reaction
        const oldReaction = userReaction;
        await addReaction(campaignId, reactionType, auth.token);

        setReactionSummary((prev) => ({
          ...prev,
          [reactionType]: prev[reactionType] + 1,
          ...(oldReaction && { [oldReaction]: Math.max(0, prev[oldReaction] - 1) }),
          total:
            oldReaction === reactionType
              ? prev.total
              : oldReaction
              ? prev.total
              : prev.total + 1,
        }));

        setUserReaction(reactionType);
      }

      setShowReactionMenu(false);
      if (onReactionChange) {
        onReactionChange();
      }
    } catch (err) {
      setError(err.message || 'Failed to update reaction');
    }
  };

  return (
    <div className="reaction-bar">
      <div className="reaction-summary">
        {reactionSummary.total > 0 && (
          <div className="reaction-counts">
            {Object.entries(REACTION_TYPES).map(([type, emoji]) =>
              reactionSummary[type] > 0 ? (
                <span key={type} className="reaction-badge" title={type}>
                  {emoji} {reactionSummary[type]}
                </span>
              ) : null
            )}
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

          {showReactionMenu && auth?.token && (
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

        {!auth?.token && (
          <p className="login-prompt">Login to react to this campaign</p>
        )}

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}

export default ReactionBar;
