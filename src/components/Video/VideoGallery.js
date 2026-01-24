import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import videoService from '../../services/videoService';
import './VideoGallery.css';

function VideoGallery() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    loadVideos();
  }, [category, page]);

  const loadVideos = async () => {
    try {
      setLoading(true);
      const response = await videoService.getAllVideos(page, 10, category);
      setVideos(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to load videos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading videos...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="video-gallery-container">
      <div className="gallery-header">
        <h1>Video Library</h1>
        <Link to="/videos/upload" className="btn btn-primary">
          Upload Video
        </Link>
      </div>

      <div className="category-filter">
        <select value={category} onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}>
          <option value="">All Categories</option>
          <option value="tutorial">Tutorials</option>
          <option value="interview">Interviews</option>
          <option value="documentary">Documentary</option>
          <option value="announcement">Announcements</option>
          <option value="testimonial">Testimonials</option>
        </select>
      </div>

      <div className="videos-grid">
        {videos.length > 0 ? (
          videos.map(video => (
            <div key={video.id} className="video-card">
              <div className="video-thumbnail">
                {video.thumbnail && (
                  <img src={video.thumbnail} alt={video.title} />
                )}
                <Link to={`/videos/${video.id}`} className="play-button">
                  ▶
                </Link>
                {video.duration && (
                  <span className="duration">
                    {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
                  </span>
                )}
              </div>
              <div className="video-info">
                <span className="category-badge">{video.category}</span>
                <Link to={`/videos/${video.id}`}>
                  <h3>{video.title}</h3>
                </Link>
                <p className="description">{video.description.substring(0, 100)}...</p>
                <div className="video-meta">
                  <span className="uploader">{video.User?.name || 'Creator'}</span>
                  <span className="views">{video.views} views</span>
                  <span className="likes">{video.likeCount || 0} likes</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-videos">No videos found</p>
        )}
      </div>

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>Page {page} of {pagination.pages}</span>
          <button
            onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
            disabled={page === pagination.pages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default VideoGallery;
