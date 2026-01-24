import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  fetchCommentsByCampaign,
  createComment,
  updateComment,
  deleteComment,
} from '../../services/commentService';
import '../../styles/CommentSection.css';

function CommentSection({ campaignId }) {
  const { authToken, user } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadComments = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetchCommentsByCampaign(campaignId);
      setComments(response.data || []);
    } catch (err) {
      setError('Failed to load comments');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [campaignId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!newComment.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    if (!authToken) {
      setError('Please login to comment');
      return;
    }

    try {
      setError(null);
      const response = await createComment(campaignId, newComment, authToken);
      setComments([response.data, ...comments]);
      setNewComment('');
    } catch (err) {
      setError(err.message || 'Failed to post comment');
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editingText.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    try {
      setError(null);
      const response = await updateComment(commentId, editingText, authToken);
      setComments(
        comments.map((c) => (c.id === commentId ? response.data : c))
      );
      setEditingId(null);
      setEditingText('');
    } catch (err) {
      setError(err.message || 'Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      setError(null);
      await deleteComment(commentId, authToken);
      setComments(comments.filter((c) => c.id !== commentId));
    } catch (err) {
      setError(err.message || 'Failed to delete comment');
    }
  };

  const canDeleteComment = (comment) => {
    return user?.id === comment.userId || user?.role === 'admin';
  };

  return (
    <div className="comment-section">
      <h3>Comments ({comments.length})</h3>

      {error && <div className="error-message">{error}</div>}

      {authToken ? (
        <form onSubmit={handleAddComment} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts on this campaign..."
            rows="3"
            maxLength="5000"
          />
          <div className="form-actions">
            <button type="submit" disabled={isLoading || !newComment.trim()}>
              {isLoading ? 'Posting...' : 'Post Comment'}
            </button>
            <span className="char-count">
              {newComment.length} / 5000
            </span>
          </div>
        </form>
      ) : (
        <p className="login-prompt">
          Please login to comment on this campaign
        </p>
      )}

      <div className="comments-list">
        {isLoading && <p>Loading comments...</p>}
        {!isLoading && comments.length === 0 && (
          <p className="no-comments">
            No comments yet. Be the first to comment!
          </p>
        )}

        {comments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <div className="comment-header">
              <strong>{comment.User?.name}</strong>
              <span className="comment-date">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>

            {editingId === comment.id ? (
              <div className="comment-edit">
                <textarea
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  maxLength="5000"
                  rows="3"
                />
                <div className="edit-actions">
                  <button
                    onClick={() => handleUpdateComment(comment.id)}
                    className="btn-save"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null);
                      setEditingText('');
                    }}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="comment-text">{comment.text}</p>
                <div className="comment-actions">
                  {canDeleteComment(comment) && (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(comment.id);
                          setEditingText(comment.text);
                        }}
                        className="btn-small"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="btn-small btn-danger"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommentSection;
