import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactPlayer from 'react-player';
import { useAuth } from '../../context/AuthContext';
import videoService from '../../services/videoService';
import './VideoFeed.css';

function VideoFeed() {
  const { isAuthenticated } = useAuth();
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likeState, setLikeState] = useState({});
  const observerRef = useRef(null);
  const itemRefs = useRef({});

  const hydrateLikes = useCallback((items) => {
    setLikeState((prev) => {
      const next = { ...prev };
      items.forEach((video) => {
        if (!next[video.id]) {
          next[video.id] = {
            likes: video.likeCount || 0,
            liked: Boolean(video.liked),
          };
        }
      });
      return next;
    });
  }, []);

  const loadVideos = useCallback(async (requestedPage = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await videoService.getAllVideos(requestedPage, 5, '', 'trending');
      const incoming = response.data || [];

      setVideos((prev) => (requestedPage === 1 ? incoming : [...prev, ...incoming]));
      hydrateLikes(incoming);

      const totalPages = response?.pagination?.pages || 1;
      setHasMore(requestedPage < totalPages);
      setPage(requestedPage + 1);
    } catch (err) {
      setError(err.message || 'Failed to load videos');
    } finally {
      setLoading(false);
    }
  }, [hydrateLikes]);

  useEffect(() => {
    loadVideos(1);
  }, [loadVideos]);

  useEffect(() => {
    const observer = observerRef.current || new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const nextIndex = Number(entry.target.dataset.index);
            if (!Number.isNaN(nextIndex)) {
              setActiveIndex(nextIndex);
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    observerRef.current = observer;
    observer.disconnect();

    videos.forEach((_, idx) => {
      const node = itemRefs.current[idx];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [videos]);

  useEffect(() => {
    if (hasMore && !loading && activeIndex >= videos.length - 2) {
      loadVideos(page);
    }
  }, [activeIndex, hasMore, loading, loadVideos, page, videos.length]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const targetIndex = Math.min(Math.max(activeIndex + direction, 0), videos.length - 1);
      const targetNode = itemRefs.current[targetIndex];
      if (targetNode) {
        targetNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, videos.length]);

  const handleLike = async (videoId) => {
    if (!isAuthenticated) {
      setError('Login to like videos');
      return;
    }

    try {
      const response = await videoService.toggleLike(videoId);
      setLikeState((prev) => ({
        ...prev,
        [videoId]: {
          likes: response.likes,
          liked: response.liked,
        },
      }));
    } catch (err) {
      setError(err.message || 'Unable to update like');
    }
  };

  const renderMeta = (video) => {
    const likes = likeState[video.id]?.likes ?? video.likeCount ?? 0;
    const liked = likeState[video.id]?.liked ?? false;

    return (
      <div className="feed-overlay">
        <div className="feed-meta">
          <div className="meta-row">
            <span className="badge">{video.category}</span>
            <span className="meta-views">{video.views} views</span>
          </div>
          <h2 className="feed-title">{video.title}</h2>
          <p className="feed-desc">{video.description}</p>
          <div className="creator">
            <span className="creator-handle">@{video.User?.name || 'creator'}</span>
            {video.campaignId && (
              <span className="linked">Campaign #{video.campaignId}</span>
            )}
          </div>
        </div>

        <div className="feed-actions">
          <button
            type="button"
            className={`action like ${liked ? 'active' : ''}`}
            onClick={() => handleLike(video.id)}
            aria-label={liked ? 'Unlike video' : 'Like video'}
          >
            <span className="action-icon">❤</span>
            <span className="action-count">{likes}</span>
          </button>
          <a className="action ghost" href={`/videos/${video.id}`}>
            <span className="action-icon">▶</span>
            <span className="action-label">Details</span>
          </a>
          <a className="action ghost" href={`/profile/${video.User?.id || ''}`}>
            <span className="action-icon">👤</span>
            <span className="action-label">Creator</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="video-feed-shell">
      <div className="video-feed-header">
        <div>
          <p className="eyebrow">Watch</p>
          <h1 className="headline">Vertical video stream</h1>
          <p className="subhead">Swipe or use arrows to move through trending drops.</p>
        </div>
        <div className="pill">TikTok-inspired</div>
      </div>

      {error && (
        <div className="feed-alert">
          {error}
        </div>
      )}

      <div className="video-feed" aria-live="polite">
        {videos.map((video, idx) => (
          <section
            key={video.id}
            ref={(el) => { itemRefs.current[idx] = el; }}
            className={`feed-card ${activeIndex === idx ? 'active' : ''}`}
            data-index={idx}
          >
            <div className="feed-player">
              <ReactPlayer
                url={video.videoUrl}
                width="100%"
                height="100%"
                playing={activeIndex === idx}
                muted
                loop
                playsinline
                controls={false}
                config={{
                  youtube: {
                    playerVars: { modestbranding: 1, rel: 0, controls: 0 },
                  },
                }}
              />
            </div>
            {renderMeta(video)}
          </section>
        ))}

        {!loading && videos.length === 0 && (
          <div className="feed-empty">No videos yet. Upload your first drop.</div>
        )}

        {loading && (
          <div className="feed-loading">Loading videos...</div>
        )}
      </div>

      {hasMore && (
        <div className="feed-load-more">
          <button
            type="button"
            onClick={() => loadVideos(page)}
            disabled={loading}
            className="load-more-btn"
          >
            {loading ? 'Loading…' : 'Load more videos'}
          </button>
        </div>
      )}
    </div>
  );
}

export default VideoFeed;
