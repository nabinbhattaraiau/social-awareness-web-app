/**
 * PostCard - Displays a single post with reactions and comments
 * 
 * Shows:
 * - User info (avatar, name)
 * - Post content and image
 * - Reaction counts and user reactions
 * - Comment section
 * - Delete button (if owner/admin)
 */

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { deletePost } from '../../services/postService';
import '../../styles/PostCard.css';

function PostCard({ post, onPostDeleted = () => {} }) {
  const { user, authToken } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);

  const isOwner = user && post.User && post.User.id === user.id;
  const isAdmin = user && user.role === 'admin';
  const canDelete = isOwner || isAdmin;

  // Normalize hashtags so UI can safely iterate
  let normalizedHashtags = [];
  if (Array.isArray(post.hashtags)) {
    normalizedHashtags = post.hashtags;
  } else if (typeof post.hashtags === 'string') {
    try {
      normalizedHashtags = JSON.parse(post.hashtags || '[]');
    } catch (e) {
      normalizedHashtags = [];
    }
  }

  // Count reactions by type
  const reactionCounts = (post.Reactions || []).reduce((acc, reaction) => {
    acc[reaction.reactionType] = (acc[reaction.reactionType] || 0) + 1;
    return acc;
  }, {});

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;

    try {
      setIsDeleting(true);
      await deletePost(post.id, authToken);
      onPostDeleted(post.id);
    } catch (err) {
      setError(err.message || 'Failed to delete post');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <div className="post-user-info">
          <div className="post-user-avatar">
            {post.User?.name?.charAt(0) || '?'}
          </div>
          <div className="post-user-details">
            <h4>{post.User?.name || 'Unknown User'}</h4>
            <p className="post-timestamp">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        {canDelete && (
          <button
            className="post-delete-btn btn-with-icon"
            onClick={handleDelete}
            disabled={isDeleting}
            title="Delete post"
          >
            <span className="btn-icon">🗑️</span>
          </button>
        )}
      </div>

      {/* Post Content */}
      <div className="post-content">
        <p>{post.content}</p>
        {post.imageUrl && (
          <img src={post.imageUrl} alt="Post media" className="post-image" />
        )}
      </div>

      {/* Hashtags */}
      {normalizedHashtags && normalizedHashtags.length > 0 && (
        <div className="post-hashtags">
          {normalizedHashtags.map((tag) => (
            <span key={tag} className="hashtag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Reactions Summary */}
      {Object.keys(reactionCounts).length > 0 && (
        <div className="post-reactions-summary">
          {Object.entries(reactionCounts).map(([type, count]) => (
            <span key={type} className="reaction-summary-item" title={`${count} ${type}(s)`}>
              👍 {count}
            </span>
          ))}
        </div>
      )}

      {/* Comments Count */}
      {post.Comments && post.Comments.length > 0 && (
        <div className="post-comments-count">
          💬 {post.Comments.length} {post.Comments.length === 1 ? 'comment' : 'comments'}
        </div>
      )}

      {/* Error Message */}
      {error && <div className="post-error">{error}</div>}

      {/* Action Buttons */}
      <div className="post-actions">
        <button className="post-action-btn btn-with-icon">
          <span className="btn-icon">👍</span>
          <span>Like</span>
        </button>
        <button className="post-action-btn btn-with-icon">
          <span className="btn-icon">💬</span>
          <span>Comment</span>
        </button>
        <button className="post-action-btn btn-with-icon">
          <span className="btn-icon">📤</span>
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}

export default PostCard;
