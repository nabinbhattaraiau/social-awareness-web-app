/**
 * ProfilePage - User profile view with posts, follower info, and follow button
 * 
 * Features:
 * - User info (name, email)
 * - Follower/following counts
 * - Follow/unfollow button
 * - User's posts
 * - Stats
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  followUser,
  unfollowUser,
  getUserStats,
  checkFollowStatus,
} from '../services/followService';
import { fetchPosts } from '../services/postService';
import PostCard from '../components/Social/PostCard';
import '../styles/ProfilePage.css';

function ProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, authToken } = useAuth();
  const [userProfile, setUserProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [userPosts, setUserPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowLoading, setIsFollowLoading] = useState(false);
  const [error, setError] = useState(null);

  const isOwnProfile = currentUser && parseInt(userId) === currentUser.id;

  const loadProfileData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // TODO: Implement getUserProfile endpoint
      // For now, use current user as fallback
      if (parseInt(userId) === currentUser?.id) {
        setUserProfile(currentUser);
      }

      // Load stats
      const statsResponse = await getUserStats(userId, authToken);
      if (statsResponse.success) {
        setStats(statsResponse.data);
      }

      // Check follow status
      if (!isOwnProfile) {
        const followResponse = await checkFollowStatus(userId, authToken);
        if (followResponse.success) {
          setIsFollowing(followResponse.isFollowing);
        }
      }

      // Load user's posts
      // TODO: Implement endpoint to get posts by userId
      // For now, fetch all posts and filter
      const postsResponse = await fetchPosts(authToken, 50, 0);
      if (postsResponse.success) {
        const filteredPosts = postsResponse.data.filter(p => p.userId === parseInt(userId));
        setUserPosts(filteredPosts);
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile');
      console.error('Profile load error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId, authToken, currentUser, isOwnProfile]);

  // Load profile data on mount
  useEffect(() => {
    loadProfileData();
  }, [loadProfileData]);

  const handleFollow = async () => {
    try {
      setIsFollowLoading(true);

      if (isFollowing) {
        await unfollowUser(userId, authToken);
      } else {
        await followUser(userId, authToken);
      }

      setIsFollowing(!isFollowing);
      // Reload stats
      const statsResponse = await getUserStats(userId, authToken);
      if (statsResponse.success) {
        setStats(statsResponse.data);
      }
    } catch (err) {
      console.error('Follow action error:', err);
      alert('Failed to update follow status');
    } finally {
      setIsFollowLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-page">
        <div className="profile-error">
          <p>Error: {error}</p>
          <button onClick={() => navigate('/feed')}>Back to Feed</button>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="profile-page">
        <div className="profile-error">
          <p>User not found</p>
          <button onClick={() => navigate('/feed')}>Back to Feed</button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header-bg" />

      <div className="profile-container">
        {/* Back Button */}
        <button className="back-btn btn-with-icon" onClick={() => navigate('/feed')}>
          <span className="btn-icon">⬅️</span>
          <span>Back</span>
        </button>

        {/* Profile Card */}
        <div className="profile-card">
          {/* Avatar */}
          <div className="profile-avatar">
            {userProfile.name?.charAt(0) || '?'}
          </div>

          {/* Profile Info */}
          <div className="profile-info">
            <h1>{userProfile.name || 'Unknown User'}</h1>
            <p className="profile-email">{userProfile.email}</p>

            {/* Stats */}
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-value">{userPosts.length}</span>
                <span className="stat-label">Posts</span>
              </div>
              <div className="stat">
                <span className="stat-value">{stats?.followers || 0}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat">
                <span className="stat-value">{stats?.following || 0}</span>
                <span className="stat-label">Following</span>
              </div>
            </div>

            {/* Follow Button (only show if not own profile) */}
            {!isOwnProfile && (
              <button
                className={`follow-btn btn-with-icon ${isFollowing ? 'unfollow' : 'follow'}`}
                onClick={handleFollow}
                disabled={isFollowLoading}
              >
                <span className="btn-icon">{isFollowing ? '✓' : '➕'}</span>
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            )}

            {isOwnProfile && (
              <button className="edit-profile-btn btn-with-icon" disabled>
                <span className="btn-icon">✏️</span>
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Posts Section */}
        <div className="profile-posts-section">
          <h2>Posts</h2>

          {userPosts.length === 0 ? (
            <div className="profile-no-posts">
              <p>{isOwnProfile ? 'You have' : userProfile.name + ' has'} no posts yet</p>
            </div>
          ) : (
            <div className="profile-posts-list">
              {userPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
