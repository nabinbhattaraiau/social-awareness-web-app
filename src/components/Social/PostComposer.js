/**
 * PostComposer - Component for creating new posts
 * 
 * Features:
 * - Text input for post content
 * - Image URL input
 * - Hashtag and mention support
 * - Character counter
 * - Post/Cancel buttons
 */

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { createPost } from '../../services/postService';
import '../../styles/PostComposer.css';

function PostComposer({ onPostCreated = () => {}, onCancel = () => {} }) {
  const { authToken } = useAuth();
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const MAX_CONTENT_LENGTH = 5000;
  const charCount = content.length;
  const isNearLimit = charCount > MAX_CONTENT_LENGTH * 0.8;

  const parseHashtags = (text) => {
    const matches = text.match(/#\w+/g) || [];
    return matches.map(tag => tag.substring(1)); // Remove #
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      setError('Post content is required');
      return;
    }

    if (charCount > MAX_CONTENT_LENGTH) {
      setError(`Content exceeds ${MAX_CONTENT_LENGTH} characters`);
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      // Parse hashtags from content and input field
      const contentTags = parseHashtags(content);
      const inputTags = hashtags.split(',').map(tag => tag.trim()).filter(Boolean);
      const allTags = [...new Set([...contentTags, ...inputTags])];

      const postData = {
        content: content.trim(),
        imageUrl: imageUrl.trim() || undefined,
        hashtags: allTags,
        mentions: [], // Can be implemented later with @ mentions
      };

      const response = await createPost(postData, authToken);

      if (response.success) {
        onPostCreated(response.data);
        setContent('');
        setImageUrl('');
        setHashtags('');
      } else {
        setError(response.message || 'Failed to create post');
      }
    } catch (err) {
      setError(err.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-composer">
      <div className="composer-header">
        <h3>What's on your mind?</h3>
      </div>

      <form onSubmit={handleSubmit} className="composer-form">
        {error && <div className="composer-error">{error}</div>}

        {/* Content Input */}
        <div className="form-group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts, updates, or news..."
            maxLength={MAX_CONTENT_LENGTH}
            disabled={isSubmitting}
            className="composer-textarea"
            rows="4"
          />
          <div className="composer-char-count">
            <span className={isNearLimit ? 'near-limit' : ''}>
              {charCount} / {MAX_CONTENT_LENGTH}
            </span>
          </div>
        </div>

        {/* Image URL Input */}
        <div className="form-group">
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Image URL (optional)"
            disabled={isSubmitting}
            className="composer-input"
          />
        </div>

        {/* Preview Image */}
        {imageUrl && (
          <div className="image-preview">
            <img src={imageUrl} alt="Preview" onError={(e) => e.target.style.display = 'none'} />
          </div>
        )}

        {/* Hashtags Input */}
        <div className="form-group">
          <input
            type="text"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="Add hashtags (comma-separated, or use #tags in content)"
            disabled={isSubmitting}
            className="composer-input"
          />
        </div>

        {/* Action Buttons */}
        <div className="composer-actions">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="btn-cancel btn-with-icon"
          >
            <span className="btn-icon">✖️</span>
            <span>Cancel</span>
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="btn-post btn-with-icon"
          >
            {isSubmitting ? (
              <>
                <span className="btn-icon">⏳</span>
                <span>Posting...</span>
              </>
            ) : (
              <>
                <span className="btn-icon">🚀</span>
                <span>Post</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostComposer;
