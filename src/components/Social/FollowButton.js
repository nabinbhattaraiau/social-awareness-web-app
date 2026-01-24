/**
 * FollowButton - Reusable component to follow/unfollow users
 * 
 * Props:
 * - userId: User ID to follow
 * - isFollowing: Current follow status
 * - onFollowChange: Callback when follow status changes
 * - disabled: Disable button
 */

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { followUser, unfollowUser } from '../../services/followService';
import '../../styles/FollowButton.css';

function FollowButton({
  userId,
  isFollowing = false,
  onFollowChange = () => {},
  disabled = false,
}) {
  const { authToken } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [followState, setFollowState] = useState(isFollowing);

  const handleToggleFollow = async () => {
    try {
      setIsLoading(true);

      if (followState) {
        await unfollowUser(userId, authToken);
      } else {
        await followUser(userId, authToken);
      }

      setFollowState(!followState);
      onFollowChange(!followState);
    } catch (err) {
      console.error('Toggle follow error:', err);
      alert('Failed to update follow status');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className={`follow-btn-component btn-with-icon ${followState ? 'following' : 'not-following'}`}
      onClick={handleToggleFollow}
      disabled={disabled || isLoading}
      title={followState ? 'Unfollow' : 'Follow'}
    >
      <span className="btn-icon">{followState ? '✓' : '➕'}</span>
      <span>{followState ? 'Following' : 'Follow'}</span>
    </button>
  );
}

export default FollowButton;
