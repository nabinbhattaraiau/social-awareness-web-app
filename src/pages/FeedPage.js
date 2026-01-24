/**
 * FeedPage - Main social feed showing posts from followed users
 * 
 * Features:
 * - Post composer at the top
 * - Infinite scroll / pagination of posts
 * - Post cards with reactions and comments
 * - Loading and error states
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchPosts } from '../services/postService';
import PostComposer from '../components/Social/PostComposer';
import PostCard from '../components/Social/PostCard';
import '../styles/Feed.css';

function FeedPage() {
  const { authToken } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showComposer, setShowComposer] = useState(false);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const POSTS_PER_PAGE = 10;

  const loadPosts = useCallback(async (startOffset) => {
    if (!authToken) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetchPosts(authToken, POSTS_PER_PAGE, startOffset);

      if (response.success) {
        if (startOffset === 0) {
          setPosts(response.data);
        } else {
          setPosts((prev) => [...prev, ...response.data]);
        }

        // Check if there are more posts
        setHasMore(startOffset + POSTS_PER_PAGE < response.total);
        setOffset(startOffset + POSTS_PER_PAGE);
      } else {
        setError(response.message || 'Failed to load posts');
      }
    } catch (err) {
      setError(err.message || 'Failed to load posts');
    } finally {
      setIsLoading(false);
    }
  }, [authToken]);

  // Load initial posts
  useEffect(() => {
    loadPosts(0);
  }, [loadPosts]);

  const handlePostCreated = (newPost) => {
    // Add new post to the top of feed
    setPosts((prev) => [newPost, ...prev]);
    setShowComposer(false);
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      loadPosts(offset);
    }
  };

  return (
    <div className="feed-page">
      <div className="feed-container">
        {/* Post Composer */}
        {!showComposer ? (
          <div className="composer-toggle">
            <button
              className="toggle-composer-btn btn-with-icon"
              onClick={() => setShowComposer(true)}
            >
              <span className="btn-icon">✍️</span>
              <span>Share your thoughts...</span>
            </button>
          </div>
        ) : (
          <PostComposer
            onPostCreated={handlePostCreated}
            onCancel={() => setShowComposer(false)}
          />
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="feed-error">
            <p>Error loading posts: {error}</p>
            <button className="retry-btn btn-with-icon" onClick={() => loadPosts(0)}>
              <span className="btn-icon">🔄</span>
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && posts.length === 0 && (
          <div className="feed-loading">
            <p>Loading posts...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && posts.length === 0 && !error && (
          <div className="feed-empty">
            <p>No posts yet. Follow some users to see their posts!</p>
          </div>
        )}

        {/* Posts List */}
        {posts.length > 0 && (
          <div className="posts-list">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onPostDeleted={handlePostDeleted}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && posts.length > 0 && (
          <div className="feed-load-more">
            <button
              className="load-more-btn btn-with-icon"
              onClick={handleLoadMore}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="btn-icon">⏳</span>
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span className="btn-icon">📥</span>
                  <span>Load More</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedPage;
